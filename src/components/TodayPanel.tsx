import { useState } from 'react';
import { generateTodayPosts } from '../utils/generator';
import { copyToClipboard } from '../utils/clipboard';
import { addToHistory } from '../utils/history';

export default function TodayPanel() {
  const [mode, setMode] = useState<'work' | 'rest'>('work');
  const [platform, setPlatform] = useState<string>('');
  const [theme, setTheme] = useState('');
  const [variants, setVariants] = useState<string[]>([]);
  const [toast, setToast] = useState('');

  function showToast(msg: string) {
    setToast(msg);
    setTimeout(() => setToast(''), 1800);
  }

  async function copyText(text: string) {
    const ok = await copyToClipboard(text);
    showToast(ok ? '✓ Скопировано' : 'Не удалось скопировать');
  }

  function handleGenerate() {
    const posts = generateTodayPosts(mode, theme.trim() || undefined, platform || undefined);
    setVariants(posts);
    
    const platformLabel = platform ? ` · ${platform}` : '';
    posts.forEach(post => {
      addToHistory('today', post, `${mode === 'work' ? 'Рабочий день' : 'День отдыха'}${platformLabel}${theme ? ` · ${theme}` : ''}`);
    });
    
    showToast('✓ Готово!');
  }

  return (
    <div className="relative">
      <div className="card-hover" style={{ background: 'var(--color-surface)', border: '1px solid var(--color-border)', borderRadius: '12px', padding: '24px' }}>
        <h2 className="font-display" style={{ fontStyle: 'italic', fontWeight: 500, fontSize: '20px', marginBottom: '18px' }}>
          ✨ Что сегодня
        </h2>

        {/* Mode toggle */}
        <div style={{ display: 'flex', gap: '10px', marginBottom: '18px' }}>
          <button
            onClick={() => setMode('work')}
            style={{
              flex: 1,
              padding: '14px',
              borderRadius: '10px',
              fontSize: '14px',
              cursor: 'pointer',
              border: mode === 'work' ? '2px solid var(--color-accent)' : '1px solid var(--color-border)',
              color: mode === 'work' ? 'var(--color-fg)' : 'var(--color-fg-muted)',
              background: mode === 'work' ? 'rgba(199,87,123,0.12)' : 'var(--color-surface2)',
              fontWeight: mode === 'work' ? 600 : 400,
            }}
          >
            💼 Рабочий день
          </button>
          <button
            onClick={() => setMode('rest')}
            style={{
              flex: 1,
              padding: '14px',
              borderRadius: '10px',
              fontSize: '14px',
              cursor: 'pointer',
              border: mode === 'rest' ? '2px solid var(--color-accent)' : '1px solid var(--color-border)',
              color: mode === 'rest' ? 'var(--color-fg)' : 'var(--color-fg-muted)',
              background: mode === 'rest' ? 'rgba(199,87,123,0.12)' : 'var(--color-surface2)',
              fontWeight: mode === 'rest' ? 600 : 400,
            }}
          >
            🌙 День отдыха
          </button>
        </div>

        {/* Platform selector */}
        <label style={{ display: 'block', fontSize: '13px', color: 'var(--color-fg-muted)', marginBottom: '8px', fontWeight: 500 }}>
          Площадка (для рабочего дня)
        </label>
        <div style={{ display: 'flex', gap: '8px', marginBottom: '18px', flexWrap: 'wrap' }}>
          {[
            { value: '', label: 'Любая' },
            { value: 'stripchat', label: 'Stripchat' },
            { value: 'mfc', label: 'MyFreeCams' },
            { value: 'chaturbate', label: 'Chaturbate' },
          ].map(p => (
            <button
              key={p.value}
              onClick={() => setPlatform(p.value)}
              className="tag"
              style={{
                padding: '8px 16px',
                borderRadius: '20px',
                fontSize: '13px',
                cursor: 'pointer',
                border: platform === p.value ? '2px solid var(--color-accent)' : '1px solid var(--color-border)',
                color: platform === p.value ? 'var(--color-fg)' : 'var(--color-fg-muted)',
                background: platform === p.value ? 'rgba(199,87,123,0.12)' : 'var(--color-surface2)',
                fontWeight: platform === p.value ? 600 : 400,
              }}
            >
              {p.label}
            </button>
          ))}
        </div>

        {/* Theme input */}
        <label style={{ display: 'block', fontSize: '13px', color: 'var(--color-fg-muted)', marginBottom: '8px', fontWeight: 500 }}>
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
            padding: '12px 14px',
            borderRadius: '10px',
            fontSize: '14px',
            marginBottom: '18px',
          }}
        />

        {/* Generate button */}
        <button
          onClick={handleGenerate}
          style={{
            background: 'linear-gradient(135deg, var(--color-accent) 0%, var(--color-accent-dim) 100%)',
            color: '#fff',
            border: 'none',
            padding: '14px 28px',
            borderRadius: '10px',
            fontSize: '15px',
            fontWeight: 600,
            cursor: 'pointer',
            boxShadow: '0 4px 12px rgba(199, 87, 123, 0.3)',
          }}
        >
          🎲 Сгенерировать варианты
        </button>

        {/* Results */}
        <div style={{ marginTop: '20px' }}>
          {variants.map((v, i) => (
            <div key={i} className="card-hover fade-in" style={{
              background: 'var(--color-surface2)',
              border: '1px solid var(--color-border)',
              borderRadius: '10px',
              padding: '16px 18px',
              marginBottom: '12px',
              fontSize: '14px',
              lineHeight: 1.6,
              animationDelay: `${i * 0.1}s`,
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '12px' }}>
                <span style={{ flex: 1 }}>{v}</span>
                <button
                  onClick={() => copyText(v)}
                  style={{
                    background: 'transparent',
                    border: '1px solid var(--color-border)',
                    color: 'var(--color-fg)',
                    padding: '8px 14px',
                    borderRadius: '8px',
                    fontSize: '13px',
                    cursor: 'pointer',
                    flexShrink: 0,
                    fontWeight: 500,
                  }}
                >
                  📋 Копировать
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
          border: '2px solid var(--color-accent)',
          color: 'var(--color-fg)',
          padding: '12px 24px',
          borderRadius: '10px',
          fontSize: '14px',
          fontWeight: 600,
          zIndex: 50,
          boxShadow: '0 8px 24px rgba(0, 0, 0, 0.3)',
          animation: 'toastIn 0.3s ease-out',
        }}>
          {toast}
        </div>
      )}
    </div>
  );
}
