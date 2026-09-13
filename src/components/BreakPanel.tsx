import { useState } from 'react';
import { generateBreakPosts, generateBreakReturnPost } from '../utils/generator';
import { copyToClipboard } from '../utils/clipboard';
import { addToHistory } from '../utils/history';

export default function BreakPanel() {
  const [duration, setDuration] = useState('');
  const [reason, setReason] = useState('');
  const [posts, setPosts] = useState<string[]>([]);
  const [returnPost, setReturnPost] = useState('');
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
    const generated = generateBreakPosts(duration.trim(), reason.trim() || undefined);
    setPosts(generated);
    
    generated.forEach(post => {
      addToHistory('break', post, `Перерыв${duration ? ` · ${duration}` : ''}${reason ? ` · ${reason}` : ''}`);
    });
  }

  function handleGenerateReturn() {
    const post = generateBreakReturnPost();
    setReturnPost(post);
    
    addToHistory('break', post, 'Возвращение после перерыва');
  }

  return (
    <div className="relative">
      <div className="card-hover" style={{ background: 'var(--color-surface)', border: '1px solid var(--color-border)', borderRadius: '12px', padding: '24px', marginBottom: '20px' }}>
        <h2 className="font-display" style={{ fontStyle: 'italic', fontWeight: 500, fontSize: '20px', margin: '0 0 18px' }}>
          🌙 Объявление о перерыве
        </h2>

        <label style={{ display: 'block', fontSize: '13px', color: 'var(--color-fg-muted)', marginBottom: '8px', fontWeight: 500 }}>
          Длительность перерыва (необязательно)
        </label>
        <input
          type="text"
          value={duration}
          onChange={e => setDuration(e.target.value)}
          placeholder="например: неделю, пару дней, несколько дней"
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

        <label style={{ display: 'block', fontSize: '13px', color: 'var(--color-fg-muted)', marginBottom: '8px', fontWeight: 500 }}>
          Причина (необязательно)
        </label>
        <input
          type="text"
          value={reason}
          onChange={e => setReason(e.target.value)}
          placeholder="например: нужно отдохнуть, планирую контент, перезагрузка"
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

        <div style={{ marginTop: '20px' }}>
          {posts.map((p, i) => (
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
                <span style={{ flex: 1 }}>{p}</span>
                <button
                  onClick={() => copyText(p)}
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

      <div className="card-hover" style={{ background: 'var(--color-surface)', border: '1px solid var(--color-border)', borderRadius: '12px', padding: '24px' }}>
        <h2 className="font-display" style={{ fontStyle: 'italic', fontWeight: 500, fontSize: '20px', margin: '0 0 18px' }}>
          ✨ Возвращение после перерыва
        </h2>

        <button
          onClick={handleGenerateReturn}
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
          🎲 Сгенерировать пост о возвращении
        </button>

        {returnPost && (
          <div className="card-hover fade-in" style={{
            marginTop: '20px',
            background: 'var(--color-surface2)',
            border: '1px solid var(--color-border)',
            borderRadius: '10px',
            padding: '16px 18px',
            fontSize: '14px',
            lineHeight: 1.6,
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '12px' }}>
              <span style={{ flex: 1 }}>{returnPost}</span>
              <button
                onClick={() => copyText(returnPost)}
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
        )}
      </div>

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
