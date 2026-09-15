import { useState, useEffect } from 'react';
import { generateTodayPosts } from '../utils/generator';
import { copyToClipboard } from '../utils/clipboard';
import { addToHistory } from '../utils/history';

interface ScheduledPost {
  id: string;
  date: string;
  time: string;
  content: string;
  mode: 'work' | 'rest';
  theme?: string;
  platform?: string;
}

export default function CalendarPanel() {
  const [scheduledPosts, setScheduledPosts] = useState<ScheduledPost[]>(() => {
    try {
      const data = localStorage.getItem('scheduledPosts');
      return data ? JSON.parse(data) : [];
    } catch {
      return [];
    }
  });

  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('12:00');
  const [mode, setMode] = useState<'work' | 'rest'>('work');
  const [platform, setPlatform] = useState<string>('');
  const [theme, setTheme] = useState('');
  const [toast, setToast] = useState('');

  useEffect(() => {
    localStorage.setItem('scheduledPosts', JSON.stringify(scheduledPosts));
  }, [scheduledPosts]);

  function showToast(msg: string) {
    setToast(msg);
    setTimeout(() => setToast(''), 1800);
  }

  async function copyText(text: string) {
    const ok = await copyToClipboard(text);
    showToast(ok ? '✓ Скопировано' : 'Не удалось скопировать');
  }

  function handleGenerateWeek() {
    const posts: ScheduledPost[] = [];
    const today = new Date();
    
    for (let i = 0; i < 7; i++) {
      const date = new Date(today);
      date.setDate(today.getDate() + i);
      const dateStr = date.toISOString().split('T')[0];
      
      const dayMode = i % 5 === 6 || i % 5 === 5 ? 'rest' : 'work';
      const generated = generateTodayPosts(dayMode, theme.trim() || undefined, platform || undefined);
      
      const hours = [10, 14, 18, 20, 22];
      const time = `${hours[i % hours.length].toString().padStart(2, '0')}:00`;
      
      posts.push({
        id: Date.now().toString() + i,
        date: dateStr,
        time,
        content: generated[0],
        mode: dayMode,
        theme: theme.trim() || undefined,
        platform: platform || undefined,
      });
    }
    
    setScheduledPosts(prev => [...prev, ...posts]);
    
    const platformLabel = platform ? ` · ${platform}` : '';
    posts.forEach(post => {
      addToHistory('today', post.content, `Календарь · ${post.date} ${post.time} · ${post.mode === 'work' ? 'Рабочий день' : 'День отдыха'}${platformLabel}`);
    });
    
    showToast('✓ Сгенерировано на неделю');
  }

  function handleAddPost() {
    if (!selectedDate) {
      showToast('⚠️ Выбери дату');
      return;
    }

    const generated = generateTodayPosts(mode, theme.trim() || undefined, platform || undefined);
    
    const post: ScheduledPost = {
      id: Date.now().toString(),
      date: selectedDate,
      time: selectedTime,
      content: generated[0],
      mode,
      theme: theme.trim() || undefined,
      platform: platform || undefined,
    };

    setScheduledPosts(prev => [...prev, post]);
    
    const platformLabel = platform ? ` · ${platform}` : '';
    addToHistory('today', post.content, `Календарь · ${post.date} ${post.time} · ${post.mode === 'work' ? 'Рабочий день' : 'День отдыха'}${platformLabel}`);
    
    showToast('✓ Добавлено в календарь');
  }

  function handleDeletePost(id: string) {
    setScheduledPosts(prev => prev.filter(p => p.id !== id));
    showToast('✓ Удалено');
  }

  const sortedPosts = [...scheduledPosts].sort((a, b) => {
    const dateA = new Date(`${a.date}T${a.time}`);
    const dateB = new Date(`${b.date}T${b.time}`);
    return dateA.getTime() - dateB.getTime();
  });

  const groupedByDate = sortedPosts.reduce((acc, post) => {
    if (!acc[post.date]) {
      acc[post.date] = [];
    }
    acc[post.date].push(post);
    return acc;
  }, {} as Record<string, ScheduledPost[]>);

  return (
    <div className="relative">
      <div className="card-hover" style={{ background: 'var(--color-surface)', border: '1px solid var(--color-border)', borderRadius: '12px', padding: '24px', marginBottom: '20px' }}>
        <h2 className="font-display" style={{ fontStyle: 'italic', fontWeight: 500, fontSize: '20px', margin: '0 0 20px' }}>
          📅 Календарь публикаций
        </h2>

        <button
          onClick={handleGenerateWeek}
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
            marginBottom: '24px',
          }}
        >
          🎲 Сгенерировать на неделю
        </button>

        <div style={{ marginBottom: '24px' }}>
          <h3 style={{ fontSize: '16px', fontWeight: 600, marginBottom: '16px' }}>Добавить вручную</h3>
          
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '16px' }}>
            <div>
              <label style={{ display: 'block', fontSize: '13px', color: 'var(--color-fg-muted)', marginBottom: '8px', fontWeight: 500 }}>
                Дата
              </label>
              <input
                type="date"
                value={selectedDate}
                onChange={e => setSelectedDate(e.target.value)}
                style={{
                  width: '100%',
                  background: 'var(--color-surface2)',
                  border: '1px solid var(--color-border)',
                  color: 'var(--color-fg)',
                  padding: '12px 14px',
                  borderRadius: '10px',
                  fontSize: '14px',
                }}
              />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '13px', color: 'var(--color-fg-muted)', marginBottom: '8px', fontWeight: 500 }}>
                Время
              </label>
              <input
                type="time"
                value={selectedTime}
                onChange={e => setSelectedTime(e.target.value)}
                style={{
                  width: '100%',
                  background: 'var(--color-surface2)',
                  border: '1px solid var(--color-border)',
                  color: 'var(--color-fg)',
                  padding: '12px 14px',
                  borderRadius: '10px',
                  fontSize: '14px',
                }}
              />
            </div>
          </div>

          <div style={{ display: 'flex', gap: '10px', marginBottom: '16px' }}>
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

          <label style={{ display: 'block', fontSize: '13px', color: 'var(--color-fg-muted)', marginBottom: '8px', fontWeight: 500 }}>
            Площадка (для рабочего дня)
          </label>
          <div style={{ display: 'flex', gap: '8px', marginBottom: '16px', flexWrap: 'wrap' }}>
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

          <label style={{ display: 'block', fontSize: '13px', color: 'var(--color-fg-muted)', marginBottom: '8px', fontWeight: 500 }}>
            Тема (необязательно)
          </label>
          <input
            type="text"
            value={theme}
            onChange={e => setTheme(e.target.value)}
            placeholder="например: цель 500 токенов"
            style={{
              width: '100%',
              background: 'var(--color-surface2)',
              border: '1px solid var(--color-border)',
              color: 'var(--color-fg)',
              padding: '12px 14px',
              borderRadius: '10px',
              fontSize: '14px',
              marginBottom: '16px',
            }}
          />

          <button
            onClick={handleAddPost}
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
            ✓ Добавить пост
          </button>
        </div>
      </div>

      {Object.keys(groupedByDate).length === 0 ? (
        <div className="card-hover" style={{ background: 'var(--color-surface)', border: '1px solid var(--color-border)', borderRadius: '12px', padding: '24px' }}>
          <div style={{ textAlign: 'center', padding: '48px 24px', color: 'var(--color-fg-muted)', fontSize: '14px' }}>
            <div style={{ fontSize: '48px', marginBottom: '16px' }}>📅</div>
            <strong className="font-display" style={{ display: 'block', color: 'var(--color-fg)', fontSize: '20px', fontWeight: 500, marginBottom: '8px' }}>
              Календарь пуст
            </strong>
            Сгенерируй посты на неделю или добавь вручную
          </div>
        </div>
      ) : (
        <div>
          {Object.entries(groupedByDate).map(([date, posts]) => {
            const dateObj = new Date(date);
            const formattedDate = dateObj.toLocaleDateString('ru-RU', { 
              weekday: 'long', 
              year: 'numeric', 
              month: 'long', 
              day: 'numeric' 
            });
            
            return (
              <div key={date} style={{ marginBottom: '20px' }}>
                <h3 style={{ 
                  fontSize: '14px', 
                  fontWeight: 600, 
                  marginBottom: '12px',
                  color: 'var(--color-fg-muted)',
                  textTransform: 'capitalize',
                }}>
                  {formattedDate}
                </h3>
                {posts.map((post, i) => (
                  <div key={post.id} className="card-hover fade-in" style={{
                    background: 'var(--color-surface)',
                    border: '1px solid var(--color-border)',
                    borderLeft: `4px solid ${post.mode === 'work' ? 'var(--color-accent)' : 'var(--color-gold)'}`,
                    borderRadius: '12px',
                    padding: '16px 18px',
                    marginBottom: '10px',
                    animationDelay: `${i * 0.05}s`,
                  }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '12px' }}>
                      <div style={{ flex: 1 }}>
                        <div style={{ fontSize: '12px', color: 'var(--color-fg-muted)', marginBottom: '6px' }}>
                          {post.time} · {post.mode === 'work' ? '💼 Рабочий день' : '🌙 День отдыха'}{post.platform ? ` · ${post.platform.charAt(0).toUpperCase() + post.platform.slice(1)}` : ''}
                        </div>
                        <div style={{ fontSize: '14px', lineHeight: 1.6 }}>
                          {post.content}
                        </div>
                      </div>
                      <div style={{ display: 'flex', gap: '8px', flexShrink: 0 }}>
                        <button
                          onClick={() => copyText(post.content)}
                          style={{
                            background: 'transparent',
                            border: '1px solid var(--color-border)',
                            color: 'var(--color-fg)',
                            padding: '6px 12px',
                            borderRadius: '8px',
                            fontSize: '12px',
                            cursor: 'pointer',
                            fontWeight: 500,
                          }}
                        >
                          📋 Копировать
                        </button>
                        <button
                          onClick={() => handleDeletePost(post.id)}
                          style={{
                            background: 'transparent',
                            border: '1px solid var(--color-border)',
                            color: 'var(--color-fg-muted)',
                            padding: '6px 12px',
                            borderRadius: '8px',
                            fontSize: '12px',
                            cursor: 'pointer',
                          }}
                        >
                          🗑️
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            );
          })}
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
