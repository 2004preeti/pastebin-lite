import { useState } from 'react';

export default function Home() {
  const [content, setContent] = useState('');
  const [ttl, setTtl] = useState('');
  const [views, setViews] = useState('');
  const [url, setUrl] = useState('');
  const [error, setError] = useState('');

  async function submit() {
    setError('');
    setUrl('');

    if (!content.trim()) {
      setError('Paste content cannot be empty');
      return;
    }

    const res = await fetch('/api/pastes', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        content,
        ttl_seconds: ttl ? Number(ttl) : undefined,
        max_views: views ? Number(views) : undefined,
      }),
    });

    const data = await res.json();

    if (!res.ok) {
      setError(data.error || 'Something went wrong');
      return;
    }

    setUrl(data.url);
  }

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h1 style={styles.title}>Pastebin Lite</h1>
        <p style={styles.subtitle}>Create a paste and share it instantly</p>

        <textarea
          style={styles.textarea}
          placeholder="Enter your text here..."
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />

        <div style={styles.row}>
          <input
            style={styles.input}
            type="number"
            placeholder="TTL (seconds)"
            value={ttl}
            onChange={(e) => setTtl(e.target.value)}
          />
          <input
            style={styles.input}
            type="number"
            placeholder="Max views"
            value={views}
            onChange={(e) => setViews(e.target.value)}
          />
        </div>

        <button style={styles.button} onClick={submit}>
          Create Paste
        </button>

        {error && <p style={styles.error}>{error}</p>}

        {url && (
          <div style={styles.result}>
            <p>Shareable link:</p>
            <a href={url} style={styles.link}>
              {url}
            </a>
          </div>
        )}
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: '100vh',
    background: '#f4f6f8',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    fontFamily: 'Arial, sans-serif',
  },
  card: {
    background: '#ffffff',
    padding: '30px',
    width: '420px',
    borderRadius: '8px',
    boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
  },
  title: {
    margin: 0,
    textAlign: 'center',
  },
  subtitle: {
    textAlign: 'center',
    color: '#666',
    marginBottom: '20px',
  },
  textarea: {
    width: '100%',
    height: '140px',
    padding: '10px',
    fontSize: '14px',
    borderRadius: '4px',
    border: '1px solid #ccc',
    resize: 'vertical',
  },
  row: {
    display: 'flex',
    gap: '10px',
    marginTop: '10px',
  },
  input: {
    flex: 1,
    padding: '8px',
    borderRadius: '4px',
    border: '1px solid #ccc',
  },
  button: {
    marginTop: '15px',
    width: '100%',
    padding: '10px',
    background: '#2563eb',
    color: '#fff',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '15px',
  },
  result: {
    marginTop: '15px',
    background: '#f1f5f9',
    padding: '10px',
    borderRadius: '4px',
    wordBreak: 'break-all',
  },
  link: {
    color: '#2563eb',
    textDecoration: 'none',
  },
  error: {
    marginTop: '10px',
    color: 'red',
    textAlign: 'center',
  },
};
