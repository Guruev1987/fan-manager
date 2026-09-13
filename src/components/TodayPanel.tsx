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
    showToast(ok ? 'Скопировано' : 'Не удалось скопировать');
  }

  function handleGenerate() {
    const posts = generateTodayPosts(mode, theme.trim() || undefined, platform || undefined);
    setVariants(posts);
    
    // Save to history
    const platformLabel = platform ? ` · ${platform}` : '';
    posts.forEach(post => {
      addToHistory('today', post, `${mode === 'work' ? 'Рабочий день' : 'День отдыха'}${platformLabel}${theme ? ` · ${theme}` : ''}`);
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

        {/* Platform selector */}
        <label style={{ display: 'block', fontSize: '13px', color: 'var(--color-fg-muted)', marginBottom: '6px' }}>
          Площадка (для рабочего дня)
        </label>
        <div style={{ display: 'flex', gap: '8px', marginBottom: '16px', flexWrap: 'wrap' }}>
          <button
            onClick={() => setPlatform('')}
            style={{
              padding: '8px 14px',
              borderRadius: '6px',
              fontSize: '13px',
              cursor: 'pointer',
              border: platform === '' ? '1px solid var(--color-accent)' : '1px solid var(--color-border)',
              color: platform === '' ? 'var(--color-fg)' : 'var(--color-fg-muted)',
              background: platform === '' ? 'rgba(199,87,123,0.14)' : 'var(--color-surface2)',
            }}
          >
            Любая
          </button>
          <button
            onClick={() => setPlatform('stripchat')}
            style={{
              padding: '8px 14px',
              borderRadius: '6px',
              fontSize: '13px',
              cursor: 'pointer',
              border: platform === 'stripchat' ? '1px solid var(--color-accent)' : '1px solid var(--color-border)',
              color: platform === 'stripchat' ? 'var(--color-fg)' : 'var(--color-fg-muted)',
              background: platform === 'stripchat' ? 'rgba(199,87,123,0.14)' : 'var(--color-surface2)',
            }}
          >
            Stripchat
          </button>
          <button
            onClick={() => setPlatform('mfc')}
            style={{
              padding: '8px 14px',
              borderRadius: '6px',
              fontSize: '13px',
              cursor: 'pointer',
              border: platform === 'mfc' ? '1px solid var(--color-accent)' : '1px solid var(--color-border)',
              color: platform === 'mfc' ? 'var(--color-fg)' : 'var(--color-fg-muted)',
              background: platform === 'mfc' ? 'rgba(199,87,123,0.14)' : 'var(--color-surface2)',
            }}
          >
            MyFreeCams
          </button>
          <button
            onClick={() => setPlatform('chaturbate')}
            style={{
              padding: '8px 14px',
              borderRadius: '6px',
              fontSize: '13px',
              cursor: 'pointer',
              border: platform === 'chaturbate' ? '1px solid var(--color-accent)' : '1px solid var(--color-border)',
              color: platform === 'chaturbate' ? 'var(--color-fg)' : 'var(--color-fg-muted)',
              background: platform === 'chaturbate' ? 'rgba(199,87,123,0.14)' : 'var(--color-surface2)',
            }}
          >
            Chaturbate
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
