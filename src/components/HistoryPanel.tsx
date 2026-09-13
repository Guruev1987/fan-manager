import { useState, useEffect } from 'react';
import { copyToClipboard } from '../utils/clipboard';

interface HistoryItem {
  id: string;
  timestamp: number;
  type: 'today' | 'fan' | 'break';
  content: string;
  context?: string;
  favorite: boolean;
}

export default function HistoryPanel() {
  const [history, setHistory] = useState<HistoryItem[]>(() => {
    try {
      const data = localStorage.getItem('generationHistory');
      return data ? JSON.parse(data) : [];
    } catch {
      return [];
    }
  });

  const [filter, setFilter] = useState<'all' | 'favorites' | 'today' | 'fan' | 'break'>('all');
  const [toast, setToast] = useState('');

  useEffect(() => {
    localStorage.setItem('generationHistory', JSON.stringify(history));
  }, [history]);

  function showToast(msg: string) {
    setToast(msg);
    setTimeout(() => setToast(''), 1800);
  }

  async function copyText(text: string) {
    const ok = await copyToClipboard(text);
    showToast(ok ? '✓ Скопировано' : 'Не удалось скопировать');
  }

  function toggleFavorite(id: string) {
    setHistory(prev => prev.map(item => 
      item.id === id ? { ...item, favorite: !item.favorite } : item
    ));
  }

  function deleteItem(id: string) {
    setHistory(prev => prev.filter(item => item.id !== id));
    showToast('✓ Удалено');
  }

  function clearHistory() {
    if (confirm('Удалить всю историю?')) {
      setHistory([]);
      showToast('✓ История очищена');
    }
  }

  function getTypeLabel(type: string): string {
    switch (type) {
      case 'today': return '✨ Пост';
      case 'fan': return '💜 Фанат';
      case 'break': return '🌙 Перерыв';
      default: return type;
    }
  }

  function getTypeColor(type: string): string {
    switch (type) {
      case 'today': return 'var(--color-accent)';
      case 'fan': return 'var(--color-gold)';
      case 'break': return 'var(--color-fg-muted)';
      default: return 'var(--color-fg-muted)';
    }
  }

  function formatDate(timestamp: number): string {
    const date = new Date(timestamp);
    return date.toLocaleString('ru-RU', {
      day: 'numeric',
      month: 'short',
      hour: '2-digit',
      minute: '2-digit',
    });
  }

  const filteredHistory = history.filter(item => {
    if (filter === 'all') return true;
    if (filter === 'favorites') return item.favorite;
    return item.type === filter;
  });

  const favoriteCount = history.filter(item => item.favorite).length;

  return (
    <div className="relative">
      <div className="card-hover" style={{ background: 'var(--color-surface)', border: '1px solid var(--color-border)', borderRadius: '12px', padding: '24px', marginBottom: '20px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <h2 className="font-display" style={{ fontStyle: 'italic', fontWeight: 500, fontSize: '20px', margin: 0 }}>
            📚 История генераций
          </h2>
          {history.length > 0 && (
            <button
              onClick={clearHistory}
              style={{
                background: 'transparent',
                border: '1px solid var(--color-border)',
                color: 'var(--color-fg-muted)',
                padding: '8px 16px',
                borderRadius: '8px',
                fontSize: '13px',
                cursor: 'pointer',
              }}
            >
              🗑️ Очистить
            </button>
          )}
        </div>

        <div style={{ display: 'flex', gap: '8px', marginBottom: '20px', flexWrap: 'wrap' }}>
          {[
            { id: 'all', label: `Все (${history.length})` },
            { id: 'favorites', label: `⭐ Избранное (${favoriteCount})` },
            { id: 'today', label: '✨ Посты' },
            { id: 'fan', label: '💜 Фанаты' },
            { id: 'break', label: '🌙 Перерыв' },
          ].map(f => (
            <button
              key={f.id}
              onClick={() => setFilter(f.id as any)}
              className="tag"
              style={{
                padding: '8px 16px',
                borderRadius: '20px',
                fontSize: '13px',
                cursor: 'pointer',
                border: filter === f.id ? '2px solid var(--color-accent)' : '1px solid var(--color-border)',
                color: filter === f.id ? 'var(--color-fg)' : 'var(--color-fg-muted)',
                background: filter === f.id ? 'rgba(199,87,123,0.12)' : 'var(--color-surface2)',
                fontWeight: filter === f.id ? 600 : 400,
              }}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {filteredHistory.length === 0 ? (
        <div className="card-hover" style={{ background: 'var(--color-surface)', border: '1px solid var(--color-border)', borderRadius: '12px', padding: '24px' }}>
          <div style={{ textAlign: 'center', padding: '48px 24px', color: 'var(--color-fg-muted)', fontSize: '14px' }}>
            <div style={{ fontSize: '48px', marginBottom: '16px' }}>📚</div>
            <strong className="font-display" style={{ display: 'block', color: 'var(--color-fg)', fontSize: '20px', fontWeight: 500, marginBottom: '8px' }}>
              {filter === 'favorites' ? 'Нет избранных' : 'История пуста'}
            </strong>
            {filter === 'favorites' 
              ? 'Добавь посты в избранное, чтобы они появились здесь'
              : 'Начни генерировать посты, и они появятся здесь'}
          </div>
        </div>
      ) : (
        <div>
          {filteredHistory.map((item, i) => (
            <div key={item.id} className="card-hover fade-in" style={{
              background: 'var(--color-surface)',
              border: '1px solid var(--color-border)',
              borderLeft: `4px solid ${getTypeColor(item.type)}`,
              borderRadius: '12px',
              padding: '18px 20px',
              marginBottom: '12px',
              animationDelay: `${i * 0.05}s`,
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '12px', marginBottom: '10px' }}>
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', gap: '10px', alignItems: 'center', marginBottom: '8px' }}>
                    <span style={{
                      fontSize: '11px',
                      padding: '3px 10px',
                      borderRadius: '20px',
                      background: getTypeColor(item.type),
                      color: '#fff',
                      fontWeight: 600,
                    }}>
                      {getTypeLabel(item.type)}
                    </span>
                    <span style={{ fontSize: '12px', color: 'var(--color-fg-muted)' }}>
                      {formatDate(item.timestamp)}
                    </span>
                  </div>
                  {item.context && (
                    <div style={{ fontSize: '12px', color: 'var(--color-fg-muted)', marginBottom: '8px' }}>
                      {item.context}
                    </div>
                  )}
                  <div style={{ fontSize: '14px', lineHeight: 1.6, whiteSpace: 'pre-line' }}>
                    {item.content}
                  </div>
                </div>
              </div>
              <div style={{ display: 'flex', gap: '8px', justifyContent: 'flex-end' }}>
                <button
                  onClick={() => toggleFavorite(item.id)}
                  style={{
                    background: item.favorite ? 'var(--color-gold)' : 'transparent',
                    border: '1px solid var(--color-border)',
                    color: item.favorite ? '#fff' : 'var(--color-fg)',
                    padding: '6px 14px',
                    borderRadius: '8px',
                    fontSize: '12px',
                    cursor: 'pointer',
                    fontWeight: 500,
                  }}
                >
                  {item.favorite ? '⭐ В избранном' : '☆ В избранное'}
                </button>
                <button
                  onClick={() => copyText(item.content)}
                  style={{
                    background: 'transparent',
                    border: '1px solid var(--color-border)',
                    color: 'var(--color-fg)',
                    padding: '6px 14px',
                    borderRadius: '8px',
                    fontSize: '12px',
                    cursor: 'pointer',
                    fontWeight: 500,
                  }}
                >
                  📋 Копировать
                </button>
                <button
                  onClick={() => deleteItem(item.id)}
                  style={{
                    background: 'transparent',
                    border: '1px solid var(--color-border)',
                    color: 'var(--color-fg-muted)',
                    padding: '6px 14px',
                    borderRadius: '8px',
                    fontSize: '12px',
                    cursor: 'pointer',
                  }}
                >
                  🗑️ Удалить
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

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
