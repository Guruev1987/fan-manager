import { useState } from 'react';
import { generateTodayPosts } from '../utils/generator';
import { copyToClipboard } from '../utils/clipboard';
import { addToHistory } from '../utils/history';

export default function TodayPanel() {
  const [mode, setMode] = useState<'work' | 'rest'>('work');
  const [theme, setTheme] = useState('');
  const [variants, setVariants] = useState<string[]>([]);
  const [toast, setToast] = useState('');

  function showToast(msg: string) {
    setToast(msg);
    setTimeout(() => setToast(''), 1800);
  }

  async function copyText(text: string) {
    const ok = await copyToClipboard(text);
    showToast(ok ? 'Скопировано' : 'Не удалось скопировать');
  }

  function handleGenerate() {
    const posts = generateTodayPosts(mode, theme.trim() || undefined);
    setVariants(posts);
    
    // Save to history
    posts.forEach(post => {
      addToHistory('today', post, `${mode === 'work' ? 'Рабочий день' : 'День отдыха'}${theme ? ` · ${theme}` : ''}`);
    });
    
    showToast('Готово!');
  }

  return (
    <div className="relative">
      <div style={{ background: 'var(--color-surface)', border: '1px solid var(--color-border)', borderRadius: '10px', padding: '20px' }}>
        <h2 className="font-display" style={{ fontStyle: 'italic', fontSize: '19px', marginBottom: '14px', fontWeight: 500 }}>
          Что сегодня
        </h2>

        {/* Mode toggle */}
        <div style={{ display: 'flex', gap: '10px', marginBottom: '16px' }}>
          <button
            onClick={() => setMode('work')}
            style={{
              flex: 1,
              padding: '12px',
              borderRadius: '8px',
              fontSize: '14px',
              cursor: 'pointer',
              border: mode === 'work' ? '1px solid var(--color-accent)' : '1px solid var(--color-border)',
              color: mode === 'work' ? 'var(--color-fg)' : 'var(--color-fg-muted)',
              background: mode === 'work' ? 'rgba(199,87,123,0.14)' : 'var(--color-surface2)',
            }}
          >
            Рабочий день
          </button>
          <button
            onClick={() => setMode('rest')}
            style={{
              flex: 1,
              padding: '12px',
              borderRadius: '8px',
              fontSize: '14px',
              cursor: 'pointer',
              border: mode === 'rest' ? '1px solid var(--color-accent)' : '1px solid var(--color-border)',
              color: mode === 'rest' ? 'var(--color-fg)' : 'var(--color-fg-muted)',
              background: mode === 'rest' ? 'rgba(199,87,123,0.14)' : 'var(--color-surface2)',
            }}
          >
            День отдыха
          </button>
        </div>

        {/* Theme input */}
        <label style={{ display: 'block', fontSize: '13px', color: 'var(--color-fg-muted)', marginBottom: '6px' }}>
          Тема или цель дня (необязательно)
        </label>
        <input
          type="text"
          value={theme}
          onChange={e => setTheme(e.target.value)}
          placeholder="например: цель 500 токенов, новая тема..."
          style={{
            width: '100%',
            background: 'var(--color-surface2)',
            border: '1px solid var(--color-border)',
            color: 'var(--color-fg)',
            padding: '10px 12px',
            borderRadius: '8px',
            fontSize: '14px',
            marginBottom: '14px',
          }}
        />

        {/* Generate button */}
        <button
          onClick={handleGenerate}
          style={{
            background: 'var(--color-accent)',
            color: '#fff',
            border: 'none',
            padding: '11px 20px',
            borderRadius: '8px',
            fontSize: '14px',
            fontWeight: 500,
            cursor: 'pointer',
          }}
        >
          Сгенерировать варианты
        </button>

        {/* Results */}
        <div style={{ marginTop: '16px' }}>
          {variants.map((v, i) => (
            <div key={i} style={{
              background: 'var(--color-surface2)',
              border: '1px solid var(--color-border)',
              borderRadius: '8px',
              padding: '14px 16px',
              marginBottom: '10px',
              fontSize: '14px',
              lineHeight: 1.5,
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '12px' }}>
                <span>{v}</span>
                <button
                  onClick={() => copyText(v)}
                  style={{
                    background: 'transparent',
                    border: '1px solid var(--color-border)',
                    color: 'var(--color-fg)',
                    padding: '7px 12px',
                    borderRadius: '8px',
                    fontSize: '13px',
                    cursor: 'pointer',
                    flexShrink: 0,
                  }}
                >
                  Копировать
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Toast */}
      {toast && (
        <div style={{
          position: 'fixed',
          bottom: '24px',
          left: '50%',
          transform: 'translateX(-50%)',
          background: 'var(--color-surface2)',
          border: '1px solid var(--color-accent)',
          color: 'var(--color-fg)',
          padding: '10px 18px',
          borderRadius: '8px',
          fontSize: '13px',
          zIndex: 50,
        }}>
          {toast}
        </div>
      )}
    </div>
  );
}
