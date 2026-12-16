'use client';

import { useEffect, useState } from 'react';
import { backupCode, buildBackup, downloadFile, importBackup, ownKeys } from '../lib/store';

export function BackupRestore() {
  const [keys, setKeys] = useState<string[]>([]);
  const [code, setCode] = useState('');
  const [paste, setPaste] = useState('');
  const [message, setMessage] = useState('');

  useEffect(() => {
    setKeys(ownKeys());
  }, []);

  function makeCode() {
    setCode(backupCode());
    setMessage('');
  }

  function download() {
    const body = JSON.stringify(buildBackup(), null, 2);
    downloadFile(`parvarish-backup-${new Date().toISOString().slice(0, 10)}.json`, body);
    setMessage('Backup file downloaded. It contains your saved answers, ticks and logs.');
  }

  function restore(text: string) {
    const result = importBackup(text);
    setMessage(result.message);
    if (result.ok) {
      setKeys(ownKeys());
      setPaste('');
    }
  }

  async function onFile(file: File | null) {
    if (!file) return;
    const text = await file.text();
    restore(text);
  }

  return (
    <div className="stack">
      <div className="card">
        <div className="section-label">What is stored on this device</div>
        {keys.length ? (
          <ul className="clean small">
            {keys.map((k) => (
              <li key={k}>
                <code>{k.replace('parvarish.', '')}</code>
              </li>
            ))}
          </ul>
        ) : (
          <p className="small muted">Nothing yet. Saved answers, ticked milestones and log entries appear here.</p>
        )}
      </div>

      <div className="card">
        <div className="section-label">Back up</div>
        <p className="small">
          A backup holds your saved answers, ticked milestones, growth log, children and settings. Treat
          it like a diary page: <strong>it contains your child&apos;s details in plain text</strong>. Nothing
          is uploaded. You carry the file yourself.
        </p>
        <div className="chip-row">
          <button className="btn" type="button" onClick={download}>
            Download backup file
          </button>
          <button className="btn ghost" type="button" onClick={makeCode}>
            Show a copyable code
          </button>
        </div>
        {code ? (
          <>
            <label className="small" htmlFor="backup-code">
              Backup code. Copy it somewhere safe, or paste it on another device.
            </label>
            <textarea
              id="backup-code"
              className="search-input"
              rows={4}
              readOnly
              value={code}
              onFocus={(e) => e.currentTarget.select()}
              style={{ width: '100%' }}
            />
          </>
        ) : null}
      </div>

      <div className="card">
        <div className="section-label">Restore on this device</div>
        <p className="small muted">
          Paste a backup code, or choose a backup file. This replaces what is stored here for the same
          items.
        </p>
        <textarea
          className="search-input"
          rows={4}
          value={paste}
          onChange={(e) => setPaste(e.target.value)}
          placeholder="Paste the backup code or the contents of the .json file"
          style={{ width: '100%' }}
        />
        <div className="chip-row" style={{ marginTop: '0.6rem' }}>
          <button className="btn" type="button" onClick={() => restore(paste)} disabled={!paste.trim()}>
            Restore from code
          </button>
          <label className="btn ghost" style={{ cursor: 'pointer' }}>
            Choose a backup file
            <input
              type="file"
              accept="application/json,.json,.txt"
              onChange={(e) => onFile(e.target.files?.[0] ?? null)}
              style={{ display: 'none' }}
            />
          </label>
        </div>
        {message ? <p className="small">{message}</p> : null}
      </div>
    </div>
  );
}
