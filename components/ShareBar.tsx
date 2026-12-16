'use client';

import { useEffect, useState } from 'react';

export function ShareBar({ title }: { title: string }) {
  const [url, setUrl] = useState('');
  const [copied, setCopied] = useState(false);
  const [canShare, setCanShare] = useState(false);

  useEffect(() => {
    setUrl(window.location.href);
    setCanShare(typeof navigator !== 'undefined' && typeof navigator.share === 'function');
  }, []);

  async function share() {
    try {
      await navigator.share({ title, url });
    } catch {
      /* the parent cancelled, nothing to do */
    }
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard blocked */
    }
  }

  return (
    <div className="chip-row no-print" style={{ marginTop: '1rem' }}>
      <button className="btn ghost" type="button" onClick={() => window.print()}>
        Print or save as PDF
      </button>
      {canShare ? (
        <button className="btn ghost" type="button" onClick={share}>
          Share
        </button>
      ) : null}
      <a
        className="btn ghost"
        href={`https://wa.me/?text=${encodeURIComponent(`${title} ${url}`)}`}
        target="_blank"
        rel="noreferrer noopener"
      >
        Send on WhatsApp
      </a>
      <button className="btn ghost" type="button" onClick={copy}>
        {copied ? 'Link copied' : 'Copy link'}
      </button>
    </div>
  );
}
