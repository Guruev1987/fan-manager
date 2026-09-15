import { useState } from 'react';
import { Message } from '../types';
import { generateId } from '../utils/storage';

interface Props {
  messages: Message[];
  onUpdate: (messages: Message[]) => void;
  onClose: () => void;
}

export default function TemplatesPanel({ messages, onUpdate, onClose }: Props) {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editText, setEditText] = useState('');

  const handleToggleFavorite = (id: string) => {
    const updated = messages.map(m => 
      m.id === id ? { ...m, favorite: !m.favorite } : m
    );
    onUpdate(updated);
  };

  const handleToggleEnabled = (id: string) => {
    const updated = messages.map(m => 
      m.id === id ? { ...m, enabled: !m.enabled } : m
    );
    onUpdate(updated);
  };

  const handleDelete = (id: string) => {
    if (confirm('Delete this template?')) {
      onUpdate(messages.filter(m => m.id !== id));
    }
  };

  const handleStartEdit = (msg: Message) => {
    setEditingId(msg.id);
    setEditText(msg.text);
  };

  const handleSaveEdit = () => {
    if (editingId) {
      const updated = messages.map(m => 
        m.id === editingId ? { ...m, text: editText, updatedAt: Date.now() } : m
      );
      onUpdate(updated);
      setEditingId(null);
      setEditText('');
    }
  };

  const handleAdd = () => {
    const newMsg: Message = {
      id: generateId(),
      category: 'greeting',
      platform: 'all',
      mode: 'all',
      text: 'New template',
      tags: [],
      favorite: false,
      enabled: true,
      createdAt: Date.now(),
      updatedAt: Date.now(),
    };
    onUpdate([...messages, newMsg]);
    handleStartEdit(newMsg);
  };

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      background: 'rgba(0,0,0,0.8)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 1000,
      padding: '20px',
    }}>
      <div style={{
        background: 'var(--color-surface)',
        border: '1px solid var(--color-border)',
        borderRadius: '12px',
        padding: '24px',
        maxWidth: '700px',
        width: '100%',
        maxHeight: '80vh',
        overflow: 'auto',
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <h2 style={{ margin: 0, fontSize: '20px' }}>📝 Templates</h2>
          <button
            onClick={onClose}
            style={{
              background: 'transparent',
              border: 'none',
              color: 'var(--color-fg-muted)',
              fontSize: '24px',
              cursor: 'pointer',
            }}
          >
            ×
          </button>
        </div>

        <button
          onClick={handleAdd}
          style={{
            width: '100%',
            background: 'var(--color-accent)',
            color: '#fff',
            border: 'none',
            padding: '12px',
            borderRadius: '8px',
            fontSize: '14px',
            fontWeight: 600,
            cursor: 'pointer',
            marginBottom: '16px',
          }}
        >
          + Add Template
        </button>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {messages.map(msg => (
            <div
              key={msg.id}
              style={{
                background: 'var(--color-surface2)',
                border: '1px solid var(--color-border)',
                borderRadius: '8px',
                padding: '12px',
                opacity: msg.enabled ? 1 : 0.5,
              }}
            >
              {editingId === msg.id ? (
                <div>
                  <textarea
                    value={editText}
                    onChange={e => setEditText(e.target.value)}
                    style={{
                      width: '100%',
                      background: 'var(--color-bg)',
                      border: '1px solid var(--color-border)',
                      color: 'var(--color-fg)',
                      padding: '8px',
                      borderRadius: '6px',
                      fontSize: '14px',
                      minHeight: '60px',
                      marginBottom: '8px',
                    }}
                  />
                  <div style={{ display: 'flex', gap: '8px' }}>
                    <button
                      onClick={handleSaveEdit}
                      style={{
                        background: 'var(--color-accent)',
                        color: '#fff',
                        border: 'none',
                        padding: '6px 12px',
                        borderRadius: '6px',
                        fontSize: '12px',
                        cursor: 'pointer',
                      }}
                    >
                      Save
                    </button>
                    <button
                      onClick={() => setEditingId(null)}
                      style={{
                        background: 'transparent',
                        border: '1px solid var(--color-border)',
                        color: 'var(--color-fg)',
                        padding: '6px 12px',
                        borderRadius: '6px',
                        fontSize: '12px',
                        cursor: 'pointer',
                      }}
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              ) : (
                <div>
                  <div style={{ fontSize: '14px', marginBottom: '8px' }}>{msg.text}</div>
                  <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                    <button
                      onClick={() => handleToggleFavorite(msg.id)}
                      style={{
                        background: msg.favorite ? 'var(--color-gold)' : 'transparent',
                        border: '1px solid var(--color-border)',
                        color: msg.favorite ? '#fff' : 'var(--color-fg)',
                        padding: '4px 10px',
                        borderRadius: '6px',
                        fontSize: '11px',
                        cursor: 'pointer',
                      }}
                    >
                      {msg.favorite ? '⭐' : '☆'}
                    </button>
                    <button
                      onClick={() => handleToggleEnabled(msg.id)}
                      style={{
                        background: msg.enabled ? 'var(--color-accent)' : 'transparent',
                        border: '1px solid var(--color-border)',
                        color: msg.enabled ? '#fff' : 'var(--color-fg-muted)',
                        padding: '4px 10px',
                        borderRadius: '6px',
                        fontSize: '11px',
                        cursor: 'pointer',
                      }}
                    >
                      {msg.enabled ? '✓' : '○'}
                    </button>
                    <button
                      onClick={() => handleStartEdit(msg)}
                      style={{
                        background: 'transparent',
                        border: '1px solid var(--color-border)',
                        color: 'var(--color-fg)',
                        padding: '4px 10px',
                        borderRadius: '6px',
                        fontSize: '11px',
                        cursor: 'pointer',
                      }}
                    >
                      ✏️ Edit
                    </button>
                    <button
                      onClick={() => handleDelete(msg.id)}
                      style={{
                        background: 'transparent',
                        border: '1px solid var(--color-border)',
                        color: 'var(--color-fg-muted)',
                        padding: '4px 10px',
                        borderRadius: '6px',
                        fontSize: '11px',
                        cursor: 'pointer',
                      }}
                    >
                      🗑️
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
