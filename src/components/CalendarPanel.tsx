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
    showToast(ok ? 'Скопировано' : 'Не удалось скопировать');
  }

  function handleGenerateWeek() {
    const posts: ScheduledPost[] = [];
    const today = new Date();
    
    for (let i = 0; i < 7; i++) {
      const date = new Date(today);
      date.setDate(today.getDate() + i);
      const dateStr = date.toISOString().split('T')[0];
      
      // Alternate between work and rest days
      const dayMode = i % 5 === 6 || i % 5 === 5 ? 'rest' : 'work';
      const generated = generateTodayPosts(dayMode, theme.trim() || undefined, platform || undefined);
      
      // Schedule at different times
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
    
    // Save to history
    const platformLabel = platform ? ` · ${platform}` : '';
    posts.forEach(post => {
      addToHistory('today', post.content, `Календарь · ${post.date} ${post.time} · ${post.mode === 'work' ? 'Рабочий день' : 'День отдыха'}${platformLabel}`);
    });
    
    showToast('Сгенерировано на неделю');
  }

  function handleAddPost() {
    if (!selectedDate) {
      showToast('Выбери дату');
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
    
    // Save to history
    const platformLabel = platform ? ` · ${platform}` : '';
    addToHistory('today', post.content, `Календарь · ${post.date} ${post.time} · ${post.mode === 'work' ? 'Рабочий день' : 'День отдыха'}${platformLabel}`);
    
    showToast('Добавлено в календарь');
  }

  function handleDeletePost(id: string) {
    setScheduledPosts(prev => prev.filter(p => p.id !== id));
    showToast('Удалено');
  }

  // Sort posts by date and time
  const sortedPosts = [...scheduledPosts].sort((a, b) => {
    const dateA = new Date(`${a.date}T${a.time}`);
    const dateB = new Date(`${b.date}T${b.time}`);
    return dateA.getTime() - dateB.getTime();
  });

  // Group by date
  const groupedByDate = sortedPosts.reduce((acc, post) => {
    if (!acc[post.date]) {
      acc[post.date] = [];
    }
    acc[post.date].push(post);
    return acc;
  }, {} as Record<string, ScheduledPost[]>);

  return (
    <div className="relative">
      <div style={{ background: 'var(--color-surface)', border: '1px solid var(--color-border)', borderRadius: '10px', padding: '20px', marginBottom: '16px' }}>
        <h2 style={{ fontFamily: 'Fraunces, serif', fontStyle: 'italic', fontWeight: 500, fontSize: '19px', margin: '0 0 14px' }}>
          Календарь публикаций
        </h2>

        <button
          onClick={handleGenerateWeek}
          style={{
            background: 'var(--color-accent)',
            color: '#fff',
            border: 'none',
            padding: '11px 20px',
            borderRadius: '8px',
            fontSize: '14px',
            fontWeight: 500,
            cursor: 'pointer',
            marginBottom: '20px',
          }}
        >
          Сгенерировать на неделю
        </button>

        <div style={{ marginBottom: '20px' }}>
          <h3 style={{ fontSize: '15px', fontWeight: 600, marginBottom: '12px' }}>Добавить вручную</h3>
          
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '12px' }}>
            <div>
              <label style={{ display: 'block', fontSize: '13px', color: 'var(--color-fg-muted)', marginBottom: '6px' }}>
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
                  padding: '10px 12px',
                  borderRadius: '8px',
                  fontSize: '14px',
                }}
              />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '13px', color: 'var(--color-fg-muted)', marginBottom: '6px' }}>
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
                  padding: '10px 12px',
                  borderRadius: '8px',
                  fontSize: '14px',
                }}
              />
            </div>
          </div>

          <div style={{ display: 'flex', gap: '10px', marginBottom: '12px' }}>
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

          <label style={{ display: 'block', fontSize: '13px', color: 'var(--color-fg-muted)', marginBottom: '6px' }}>
            Площадка (для рабочего дня)
          </label>
          <div style={{ display: 'flex', gap: '8px', marginBottom: '12px', flexWrap: 'wrap' }}>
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

          <label style={{ display: 'block', fontSize: '13px', color: 'var(--color-fg-muted)', marginBottom: '6px' }}>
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
              padding: '10px 12px',
              borderRadius: '8px',
              fontSize: '14px',
              marginBottom: '12px',
            }}
          />

          <button
            onClick={handleAddPost}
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
            Добавить пост
          </button>
        </div>
      </div>

      {Object.keys(groupedByDate).length === 0 ? (
        <div style={{ background: 'var(--color-surface)', border: '1px solid var(--color-border)', borderRadius: '10px', padding: '20px' }}>
          <div style={{ textAlign: 'center', padding: '40px 20px', color: 'var(--color-fg-muted)', fontSize: '14px' }}>
            <strong style={{ display: 'block', color: 'var(--color-fg)', fontFamily: 'Fraunces, serif', fontSize: '18px', fontWeight: 500, marginBottom: '6px' }}>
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
              <div key={date} style={{ marginBottom: '16px' }}>
                <h3 style={{ 
                  fontSize: '14px', 
                  fontWeight: 600, 
                  marginBottom: '10px',
                  color: 'var(--color-fg-muted)',
                  textTransform: 'capitalize',
                }}>
                  {formattedDate}
                </h3>
                {posts.map(post => (
                  <div key={post.id} style={{
                    background: 'var(--color-surface)',
                    border: '1px solid var(--color-border)',
                    borderLeft: `3px solid ${post.mode === 'work' ? 'var(--color-accent)' : 'var(--color-gold)'}`,
                    borderRadius: '8px',
                    padding: '12px 16px',
                    marginBottom: '8px',
                  }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '12px' }}>
                      <div style={{ flex: 1 }}>
                        <div style={{ fontSize: '12px', color: 'var(--color-fg-muted)', marginBottom: '4px' }}>
                          {post.time} · {post.mode === 'work' ? 'Рабочий день' : 'День отдыха'}{post.platform ? ` · ${post.platform.charAt(0).toUpperCase() + post.platform.slice(1)}` : ''}
                        </div>
                        <div style={{ fontSize: '14px', lineHeight: 1.5 }}>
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
                            padding: '6px 10px',
                            borderRadius: '6px',
                            fontSize: '12px',
                            cursor: 'pointer',
                          }}
                        >
                          Копировать
                        </button>
                        <button
                          onClick={() => handleDeletePost(post.id)}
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
