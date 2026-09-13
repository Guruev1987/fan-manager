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
    showToast(ok ? 'Скопировано' : 'Не удалось скопировать');
  }

  function handleGenerate() {
    const generated = generateBreakPosts(duration.trim(), reason.trim() || undefined);
    setPosts(generated);
    
    // Save to history
    generated.forEach(post => {
      addToHistory('break', post, `Перерыв${duration ? ` · ${duration}` : ''}${reason ? ` · ${reason}` : ''}`);
    });
  }

  function handleGenerateReturn() {
    const post = generateBreakReturnPost();
    setReturnPost(post);
    
    // Save to history
    addToHistory('break', post, 'Возвращение после перерыва');
  }

  return (
    <div className="relative">
      <div style={{ background: 'var(--color-surface)', border: '1px solid var(--color-border)', borderRadius: '10px', padding: '20px', marginBottom: '16px' }}>
        <h2 style={{ fontFamily: 'Fraunces, serif', fontStyle: 'italic', fontWeight: 500, fontSize: '19px', margin: '0 0 14px' }}>
          Объявление о перерыве
        </h2>

        <label style={{ display: 'block', fontSize: '13px', color: 'var(--color-fg-muted)', marginBottom: '6px' }}>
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
            padding: '10px 12px',
            borderRadius: '8px',
            fontSize: '14px',
            marginBottom: '14px',
          }}
        />

        <label style={{ display: 'block', fontSize: '13px', color: 'var(--color-fg-muted)', marginBottom: '6px' }}>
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
            padding: '10px 12px',
            borderRadius: '8px',
            fontSize: '14px',
            marginBottom: '14px',
          }}
        />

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

        <div style={{ marginTop: '16px' }}>
          {posts.map((p, i) => (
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
                <span>{p}</span>
                <button
                  onClick={() => copyText(p)}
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

      <div style={{ background: 'var(--color-surface)', border: '1px solid var(--color-border)', borderRadius: '10px', padding: '20px' }}>
        <h2 style={{ fontFamily: 'Fraunces, serif', fontStyle: 'italic', fontWeight: 500, fontSize: '19px', margin: '0 0 14px' }}>
          Возвращение после перерыва
        </h2>

        <button
          onClick={handleGenerateReturn}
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
          Сгенерировать пост о возвращении
        </button>

        {returnPost && (
          <div style={{
            marginTop: '16px',
            background: 'var(--color-surface2)',
            border: '1px solid var(--color-border)',
            borderRadius: '8px',
            padding: '14px 16px',
            fontSize: '14px',
            lineHeight: 1.5,
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '12px' }}>
              <span>{returnPost}</span>
              <button
                onClick={() => copyText(returnPost)}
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
        )}
      </div>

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
