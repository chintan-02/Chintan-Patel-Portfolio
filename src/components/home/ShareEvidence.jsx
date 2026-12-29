import { useState } from 'react';
import { Check, Link2 } from 'lucide-react';

export function ShareEvidence({ url }) {
  const [result, setResult] = useState('idle');
  const copied = result === 'copied';
  const Icon = copied ? Check : Link2;

  async function copy() {
    if (result === 'pending') return;
    setResult('pending');
    try {
      await navigator.clipboard.writeText(url);
      setResult('copied');
    } catch {
      setResult('manual');
    }
  }

  return (
    <div className="role-share">
      <div className="role-explorer-caption">
        <p>FOLLOW A SKILL</p>
        <button type="button" onClick={copy} aria-disabled={result === 'pending'}
          aria-label={copied ? 'Copied. Copy link to selected evidence' : 'Copy link to selected evidence'}>
          <Icon size={15} aria-hidden="true" />
          {copied ? 'Copied' : 'Copy link'}
        </button>
      </div>
      <p role="status" className={result === 'manual' ? 'role-share-message' : 'sr-only'}>
        {copied && 'Link copied to clipboard.'}
        {result === 'manual' && 'Couldn’t copy automatically. Select and copy the link below.'}
      </p>
      {result === 'manual' && (
        <input type="text" readOnly value={url} aria-label="Public evidence link"
          onFocus={event => event.target.select()} />
      )}
    </div>
  );
}
