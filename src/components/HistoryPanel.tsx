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
    showToast(ok ? 'Скопировано' : 'Не удалось скопировать');
  }

  function toggleFavorite(id: string) {
    setHistory(prev => prev.map(item => 
      item.id === id ? { ...item, favorite: !item.favorite } : item
    ));
  }

  function deleteItem(id: string) {
    setHistory(prev => prev.filter(item => item.id !== id));
    showToast('Удалено');
  }

  function clearHistory() {
    if (confirm('Удалить всю историю?')) {
      setHistory([]);
      showToast('История очищена');
    }
  }

  function getTypeLabel(type: string): string {
    switch (type) {
      case 'today': return 'Пост';
      case 'fan': return 'Фанат';
      case 'break': return 'Перерыв';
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
      <div style={{ background: 'var(--color-surface)', border: '1px solid var(--color-border)', borderRadius: '10px', padding: '20px', marginBottom: '16px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
          <h2 style={{ fontFamily: 'Fraunces, serif', fontStyle: 'italic', fontWeight: 500, fontSize: '19px', margin: 0 }}>
            История генераций
          </h2>
          {history.length > 0 && (
            <button
              onClick={clearHistory}
              style={{
                background: 'transparent',
                border: '1px solid var(--color-border)',
                color: 'var(--color-fg-muted)',
                padding: '6px 12px',
                borderRadius: '6px',
                fontSize: '12px',
                cursor: 'pointer',
              }}
            >
              Очистить
            </button>
          )}
        </div>

        <div style={{ display: 'flex', gap: '8px', marginBottom: '16px', flexWrap: 'wrap' }}>
          <button
            onClick={() => setFilter('all')}
            style={{
              padding: '8px 14px',
              borderRadius: '6px',
              fontSize: '13px',
              cursor: 'pointer',
              border: filter === 'all' ? '1px solid var(--color-accent)' : '1px solid var(--color-border)',
              color: filter === 'all' ? 'var(--color-fg)' : 'var(--color-fg-muted)',
              background: filter === 'all' ? 'rgba(199,87,123,0.14)' : 'var(--color-surface2)',
            }}
          >
            Все ({history.length})
          </button>
          <button
            onClick={() => setFilter('favorites')}
            style={{
              padding: '8px 14px',
              borderRadius: '6px',
              fontSize: '13px',
              cursor: 'pointer',
              border: filter === 'favorites' ? '1px solid var(--color-accent)' : '1px solid var(--color-border)',
              color: filter === 'favorites' ? 'var(--color-fg)' : 'var(--color-fg-muted)',
              background: filter === 'favorites' ? 'rgba(199,87,123,0.14)' : 'var(--color-surface2)',
            }}
          >
            Избранное ({favoriteCount})
          </button>
          <button
            onClick={() => setFilter('today')}
            style={{
              padding: '8px 14px',
              borderRadius: '6px',
              fontSize: '13px',
              cursor: 'pointer',
              border: filter === 'today' ? '1px solid var(--color-accent)' : '1px solid var(--color-border)',
              color: filter === 'today' ? 'var(--color-fg)' : 'var(--color-fg-muted)',
              background: filter === 'today' ? 'rgba(199,87,123,0.14)' : 'var(--color-surface2)',
            }}
          >
            Посты
          </button>
          <button
            onClick={() => setFilter('fan')}
            style={{
              padding: '8px 14px',
              borderRadius: '6px',
              fontSize: '13px',
              cursor: 'pointer',
              border: filter === 'fan' ? '1px solid var(--color-accent)' : '1px solid var(--color-border)',
              color: filter === 'fan' ? 'var(--color-fg)' : 'var(--color-fg-muted)',
              background: filter === 'fan' ? 'rgba(199,87,123,0.14)' : 'var(--color-surface2)',
            }}
          >
            Фанаты
          </button>
          <button
            onClick={() => setFilter('break')}
            style={{
              padding: '8px 14px',
              borderRadius: '6px',
              fontSize: '13px',
              cursor: 'pointer',
              border: filter === 'break' ? '1px solid var(--color-accent)' : '1px solid var(--color-border)',
              color: filter === 'break' ? 'var(--color-fg)' : 'var(--color-fg-muted)',
              background: filter === 'break' ? 'rgba(199,87,123,0.14)' : 'var(--color-surface2)',
            }}
          >
            Перерыв
          </button>
        </div>
      </div>

      {filteredHistory.length === 0 ? (
        <div style={{ background: 'var(--color-surface)', border: '1px solid var(--color-border)', borderRadius: '10px', padding: '20px' }}>
          <div style={{ textAlign: 'center', padding: '40px 20px', color: 'var(--color-fg-muted)', fontSize: '14px' }}>
            <strong style={{ display: 'block', color: 'var(--color-fg)', fontFamily: 'Fraunces, serif', fontSize: '18px', fontWeight: 500, marginBottom: '6px' }}>
              {filter === 'favorites' ? 'Нет избранных' : 'История пуста'}
            </strong>
            {filter === 'favorites' 
              ? 'Добавь посты в избранное, чтобы они появились здесь'
              : 'Начни генерировать посты, и они появятся здесь'}
          </div>
        </div>
      ) : (
        <div>
          {filteredHistory.map(item => (
            <div key={item.id} style={{
              background: 'var(--color-surface)',
              border: '1px solid var(--color-border)',
              borderLeft: `3px solid ${getTypeColor(item.type)}`,
              borderRadius: '8px',
              padding: '14px 16px',
              marginBottom: '10px',
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '12px', marginBottom: '8px' }}>
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', gap: '8px', alignItems: 'center', marginBottom: '6px' }}>
                    <span style={{
                      fontSize: '11px',
                      padding: '2px 8px',
                      borderRadius: '4px',
                      background: getTypeColor(item.type),
                      color: '#fff',
                      fontWeight: 500,
                    }}>
                      {getTypeLabel(item.type)}
                    </span>
                    <span style={{ fontSize: '12px', color: 'var(--color-fg-muted)' }}>
                      {formatDate(item.timestamp)}
                    </span>
                  </div>
                  {item.context && (
                    <div style={{ fontSize: '12px', color: 'var(--color-fg-muted)', marginBottom: '6px' }}>
                      {item.context}
                    </div>
                  )}
                  <div style={{ fontSize: '14px', lineHeight: 1.5, whiteSpace: 'pre-line' }}>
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
                    padding: '6px 10px',
                    borderRadius: '6px',
                    fontSize: '12px',
                    cursor: 'pointer',
                  }}
                >
                  {item.favorite ? '★ В избранном' : '☆ В избранное'}
                </button>
                <button
                  onClick={() => copyText(item.content)}
                  style={{
                    background: 'transparent',
                    border: '1px solid var(--color-border)',
                    color: 'var(--color-fg)',
                    padding: '6px 10px',
                    borderRadius: '6px',
                    fontSize: '12px',
                    cursor: 'pointer',
                  }}
                >
                  Копировать
                </button>
                <button
                  onClick={() => deleteItem(item.id)}
                  style={{
                    background: 'transparent',
                    border: '1px solid var(--color-border)',
                    color: 'var(--color-fg-muted)',
                    padding: '6px 10px',
                    borderRadius: '6px',
                    fontSize: '12px',
                    cursor: 'pointer',
                  }}
                >
                  Удалить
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
