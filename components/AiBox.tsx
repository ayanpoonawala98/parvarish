'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { retrieve, nearest, type Doc } from '../content/aiCorpus';
import { sourceById } from '../content/sources';

const KEY_STORE = 'parvarish.ai.v1';
const USAGE_STORE = 'parvarish.ai.usage.v1';
const SESSION_MAX = 6;
const DAILY_MAX = 25;

type Provider = 'gemini' | 'openai';

interface AiConfig {
  provider: Provider;
  model: string;
  baseUrl: string;
  key: string;
}

const DEFAULTS: AiConfig = {
  provider: 'gemini',
  model: 'gemini-2.0-flash',
  baseUrl: 'https://api.openai.com/v1',
  key: '',
};

const SYSTEM = `You help parents of children aged 0 to 10 in India.
Answer ONLY from the EXCERPTS given. Do not use outside knowledge, do not add facts, numbers, doses or milestones that are not in the excerpts.
If the excerpts do not answer the question, reply with exactly: NOT_COVERED
Otherwise answer in at most 110 words, plain language, no headings, no lists of more than three items.
End with one short sentence naming which source you used, in brackets, for example [WHO] or [NHS].`;

function today(): string {
  return new Date().toISOString().slice(0, 10);
}

function loadConfig(): AiConfig {
  try {
    const raw = localStorage.getItem(KEY_STORE);
    if (!raw) return DEFAULTS;
    const parsed = JSON.parse(raw) as Partial<AiConfig>;
    return { ...DEFAULTS, ...parsed };
  } catch {
    return DEFAULTS;
  }
}

function readUsage(): number {
  try {
    const raw = localStorage.getItem(USAGE_STORE);
    if (!raw) return 0;
    const parsed = JSON.parse(raw) as { date?: string; count?: number };
    return parsed.date === today() ? Number(parsed.count ?? 0) : 0;
  } catch {
    return 0;
  }
}

function bumpUsage(): number {
  const next = readUsage() + 1;
  try {
    localStorage.setItem(USAGE_STORE, JSON.stringify({ date: today(), count: next }));
  } catch {
    /* ignore */
  }
  return next;
}

export function AiBox() {
  const [config, setConfig] = useState<AiConfig>(DEFAULTS);
  const [showSettings, setShowSettings] = useState(false);
  const [question, setQuestion] = useState('');
  const [answer, setAnswer] = useState('');
  const [used, setUsed] = useState<Doc[]>([]);
  const [fallback, setFallback] = useState<Doc[]>([]);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [sessionCount, setSessionCount] = useState(0);
  const [dayCount, setDayCount] = useState(0);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setConfig(loadConfig());
    setDayCount(readUsage());
    setReady(true);
  }, []);

  const configured = config.key.trim().length > 0;
  const capped = sessionCount >= SESSION_MAX || dayCount >= DAILY_MAX;

  function saveConfig(next: AiConfig) {
    setConfig(next);
    try {
      localStorage.setItem(KEY_STORE, JSON.stringify(next));
    } catch {
      /* ignore */
    }
  }

  function removeKey() {
    const next = { ...config, key: '' };
    saveConfig(next);
    setAnswer('');
    setError('');
  }

  const sourceList = useMemo(() => {
    const ids = new Set<string>();
    used.forEach((d) => d.sources.forEach((s) => ids.add(s)));
    return Array.from(ids)
      .map((id) => sourceById(id))
      .filter((s): s is NonNullable<ReturnType<typeof sourceById>> => Boolean(s));
  }, [used]);

  async function ask() {
    const q = question.trim();
    if (!q || busy) return;
    setError('');
    setAnswer('');
    setFallback([]);

    const hits = retrieve(q, 4);
    if (!hits.length) {
      setUsed([]);
      setFallback(nearest(q, 3));
      return;
    }
    if (!configured) {
      setError('Add your own API key below to use AI answers. The cited search works without one.');
      return;
    }
    if (capped) {
      setError(
        `That is the limit for now (${SESSION_MAX} AI answers per visit, ${DAILY_MAX} per day). The cited search below still works.`,
      );
      return;
    }

    setBusy(true);
    const docs = hits.map((h) => h.doc);
    setUsed(docs);
    const excerpts = docs
      .map((d, i) => `[${i + 1}] ${d.title}\n${d.text}`)
      .join('\n\n');
    const prompt = `QUESTION: ${q}\n\nEXCERPTS:\n${excerpts}`;

    try {
      let text = '';
      if (config.provider === 'gemini') {
        const res = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
            config.model,
          )}:generateContent?key=${encodeURIComponent(config.key)}`,
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              systemInstruction: { parts: [{ text: SYSTEM }] },
              contents: [{ role: 'user', parts: [{ text: prompt }] }],
              generationConfig: { maxOutputTokens: 300, temperature: 0.2 },
            }),
          },
        );
        if (!res.ok) throw new Error(`The provider refused that request (${res.status}). Check the key and the model name.`);
        const data = (await res.json()) as {
          candidates?: { content?: { parts?: { text?: string }[] } }[];
        };
        text = (data.candidates?.[0]?.content?.parts ?? []).map((p) => p.text ?? '').join('');
      } else {
        const res = await fetch(`${config.baseUrl.replace(/\/+$/, '')}/chat/completions`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${config.key}` },
          body: JSON.stringify({
            model: config.model,
            messages: [
              { role: 'system', content: SYSTEM },
              { role: 'user', content: prompt },
            ],
            max_tokens: 300,
            temperature: 0.2,
          }),
        });
        if (!res.ok) throw new Error(`The provider refused that request (${res.status}). Check the key, base URL and model name.`);
        const data = (await res.json()) as { choices?: { message?: { content?: string } }[] };
        text = data.choices?.[0]?.message?.content ?? '';
      }

      const clean = text.trim();
      const nextSession = sessionCount + 1;
      setSessionCount(nextSession);
      setDayCount(bumpUsage());

      if (!clean || /NOT_COVERED/i.test(clean)) {
        setUsed([]);
        setFallback(nearest(q, 3));
      } else {
        setAnswer(clean);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'That request failed.');
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="card">
      <div className="section-label">Ask in your own words</div>
      <p className="small muted" style={{ marginTop: 0 }}>
        Answers here are written from this site&apos;s own cited pages, with the source shown. Your
        question text goes to the AI provider you choose. No child&apos;s name, age history, growth log or
        saved item ever leaves this device.
      </p>

      <label className="small" htmlFor="ai-q">
        Your question
      </label>
      <textarea
        id="ai-q"
        className="search-input"
        rows={3}
        value={question}
        onChange={(e) => setQuestion(e.target.value)}
        placeholder="e.g. my 3 year old still wakes at night, is that normal?"
        style={{ width: '100%', resize: 'vertical' }}
      />
      <div className="chip-row" style={{ marginTop: '0.6rem' }}>
        <button className="btn" type="button" onClick={ask} disabled={busy || !question.trim()}>
          {busy ? 'Thinking…' : 'Ask'}
        </button>
        <button className="btn ghost" type="button" onClick={() => setShowSettings((s) => !s)}>
          {configured ? 'AI settings' : 'Add your key'}
        </button>
        {configured ? (
          <button className="btn ghost" type="button" onClick={removeKey}>
            Remove key
          </button>
        ) : null}
      </div>

      {!ready ? null : !configured ? (
        <p className="small" style={{ marginBottom: 0 }}>
          <strong>Not live until you add your own key.</strong> This site has no server and no key of its
          own, so there is nothing to hide and nothing to pay for. A free Google AI Studio key works:
          create one at{' '}
          <a href="https://aistudio.google.com/app/apikey" target="_blank" rel="noreferrer noopener">
            aistudio.google.com/app/apikey
          </a>
          . Until then, the cited search below answers from the site&apos;s own pages.
        </p>
      ) : (
        <p className="small muted">
          Using your key, stored in this browser only. {SESSION_MAX - sessionCount} answers left this
          visit, {Math.max(0, DAILY_MAX - dayCount)} today.
        </p>
      )}

      {showSettings ? (
        <div className="stack" style={{ marginTop: '0.8rem' }}>
          <label className="small" htmlFor="ai-key">
            Your API key (stored in this browser, never in the page or the repo)
          </label>
          <input
            id="ai-key"
            className="search-input"
            type="password"
            autoComplete="off"
            value={config.key}
            onChange={(e) => saveConfig({ ...config, key: e.target.value })}
            placeholder="paste your key"
          />
          <label className="small" htmlFor="ai-provider">
            Provider
          </label>
          <select
            id="ai-provider"
            className="search-select"
            value={config.provider}
            onChange={(e) => {
              const provider = e.target.value as Provider;
              saveConfig({
                ...config,
                provider,
                model: provider === 'gemini' ? 'gemini-2.0-flash' : 'gpt-4o-mini',
              });
            }}
          >
            <option value="gemini">Google Gemini (free tier)</option>
            <option value="openai">Any OpenAI-compatible API</option>
          </select>
          <label className="small" htmlFor="ai-model">
            Model
          </label>
          <input
            id="ai-model"
            className="search-input"
            value={config.model}
            onChange={(e) => saveConfig({ ...config, model: e.target.value })}
          />
          {config.provider === 'openai' ? (
            <>
              <label className="small" htmlFor="ai-base">
                Base URL
              </label>
              <input
                id="ai-base"
                className="search-input"
                value={config.baseUrl}
                onChange={(e) => saveConfig({ ...config, baseUrl: e.target.value })}
              />
              <p className="small muted mb0">
                Works with any OpenAI-compatible endpoint, such as Groq or OpenRouter. The site never
                proxies or stores your key.
              </p>
            </>
          ) : null}
        </div>
      ) : null}

      {error ? (
        <p className="small" style={{ marginTop: '0.8rem' }}>
          {error}
        </p>
      ) : null}

      {answer ? (
        <div className="short-answer" style={{ marginTop: '1rem' }}>
          <div className="section-label">Answer</div>
          <p className="mb0">{answer}</p>
          {sourceList.length ? (
            <p className="small muted" style={{ marginBottom: 0 }}>
              Sources:{' '}
              {sourceList.map((s, i) => (
                <span key={s.id}>
                  {i > 0 ? ', ' : ''}
                  <a href={s.url} target="_blank" rel="noreferrer noopener">
                    {s.org.split(',')[0]} ({s.year})
                  </a>
                </span>
              ))}
            </p>
          ) : null}
        </div>
      ) : null}

      {used.length ? (
        <div style={{ marginTop: '1rem' }}>
          <div className="section-label">Answered from these pages</div>
          <ul className="clean">
            {used.map((d) => (
              <li key={d.id}>
                <Link href={d.href}>{d.title}</Link>
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      {fallback.length ? (
        <div style={{ marginTop: '1rem' }}>
          <p className="small">
            <strong>This site does not cover that question yet.</strong> Rather than invent an answer,
            here are the closest pages that are written and cited.
          </p>
          <ul className="clean">
            {fallback.map((d) => (
              <li key={d.id}>
                <Link href={d.href}>{d.title}</Link>
              </li>
            ))}
          </ul>
          <p className="small muted mb0">
            For anything urgent, call your paediatrician. In an emergency, call 112.
          </p>
        </div>
      ) : null}
    </div>
  );
}
