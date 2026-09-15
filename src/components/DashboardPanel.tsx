import { useState, useEffect } from 'react';

interface Fan {
  id: string;
  name: string;
  platform: string;
  lastAmount: number;
  lastDate: string;
  total: number;
  note: string;
  tags?: string[];
}

interface HistoryItem {
  id: string;
  timestamp: number;
  type: 'today' | 'fan' | 'break';
  content: string;
  context?: string;
  favorite: boolean;
}

export default function DashboardPanel() {
  const [fans, setFans] = useState<Fan[]>([]);
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [scheduledPosts, setScheduledPosts] = useState<any[]>([]);

  useEffect(() => {
    try {
      const fansData = localStorage.getItem('fans');
      setFans(fansData ? JSON.parse(fansData) : []);
      
      const historyData = localStorage.getItem('generationHistory');
      setHistory(historyData ? JSON.parse(historyData) : []);
      
      const calendarData = localStorage.getItem('scheduledPosts');
      setScheduledPosts(calendarData ? JSON.parse(calendarData) : []);
    } catch (e) {
      console.error('Failed to load ', e);
    }
  }, []);

  const totalFans = fans.length;
  const activeFans = fans.filter(f => {
    if (!f.lastDate) return false;
    const days = Math.floor((Date.now() - new Date(f.lastDate).getTime()) / 86400000);
    return days < 7;
  }).length;
  const inactiveFans = totalFans - activeFans;
  
  const totalRevenue = fans.reduce((sum, f) => sum + (f.total || 0), 0);
  const avgRevenue = totalFans > 0 ? totalRevenue / totalFans : 0;
  
  const topFan = fans.length > 0 ? fans.reduce((max, f) => f.total > max.total ? f : max, fans[0]) : null;
  
  const priorityFans = fans.filter(f => {
    if (!f.lastDate) return false;
    const days = Math.floor((Date.now() - new Date(f.lastDate).getTime()) / 86400000);
    const medianTotal = fans.length > 0 ? [...fans].sort((a, b) => a.total - b.total)[Math.floor(fans.length / 2)].total : 0;
    return days >= 7 && f.total >= medianTotal;
  }).length;

  const todayPosts = history.filter(h => h.type === 'today').length;
  const fanMessages = history.filter(h => h.type === 'fan').length;
  const breakPosts = history.filter(h => h.type === 'break').length;
  const favorites = history.filter(h => h.favorite).length;

  const today = new Date();
  const upcomingPosts = scheduledPosts.filter(p => {
    const postDate = new Date(p.date);
    return postDate >= today;
  }).length;

  const recentActivity = history.slice(0, 5);

  const stats = [
    { label: 'Всего фанатов', value: totalFans, sub: `${activeFans} активных · ${inactiveFans} неактивных`, color: 'var(--color-accent)', icon: '👥' },
    { label: 'Общий доход', value: `$${totalRevenue.toFixed(0)}`, sub: `Средний: $${avgRevenue.toFixed(0)}`, color: 'var(--color-gold)', icon: '💰' },
    { label: 'Требуют внимания', value: priorityFans, sub: priorityFans > 0 ? 'Нужно написать' : 'Все в порядке', color: priorityFans > 0 ? 'var(--color-accent)' : 'var(--color-fg-muted)', icon: '⚠️' },
    { label: 'Запланировано', value: upcomingPosts, sub: 'постов в календаре', color: 'var(--color-fg)', icon: '📅' },
  ];

  return (
    <div>
      {/* Stats Grid */}
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', 
        gap: '16px', 
        marginBottom: '28px' 
      }}>
        {stats.map((stat, i) => (
          <div key={i} className="card-hover stat-card" style={{ 
            background: 'var(--color-surface)', 
            border: '1px solid var(--color-border)', 
            borderRadius: '12px', 
            padding: '22px',
            position: 'relative',
            overflow: 'hidden',
          }}>
            <div style={{ 
              position: 'absolute', 
              top: '-10px', 
              right: '-10px', 
              fontSize: '60px', 
              opacity: 0.08,
              pointerEvents: 'none',
            }}>
              {stat.icon}
            </div>
            <div style={{ fontSize: '12px', color: 'var(--color-fg-muted)', marginBottom: '10px', textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: 500 }}>
              {stat.label}
            </div>
            <div className="count-up" style={{ fontSize: '36px', fontWeight: 700, color: stat.color, marginBottom: '6px', fontFamily: 'Fraunces, serif' }}>
              {stat.value}
            </div>
            <div style={{ fontSize: '12px', color: 'var(--color-fg-muted)' }}>
              {stat.sub}
            </div>
          </div>
        ))}
      </div>

      {/* Activity Stats */}
      <div className="card-hover" style={{ 
        background: 'var(--color-surface)', 
        border: '1px solid var(--color-border)', 
        borderRadius: '12px', 
        padding: '24px',
        marginBottom: '28px'
      }}>
        <h2 className="font-display" style={{ fontStyle: 'italic', fontWeight: 500, fontSize: '20px', margin: '0 0 20px' }}>
          ✨ Активность
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: '20px' }}>
          {[
            { value: todayPosts, label: 'Постов', color: 'var(--color-accent)' },
            { value: fanMessages, label: 'Сообщений', color: 'var(--color-gold)' },
            { value: breakPosts, label: 'О перерыве', color: 'var(--color-fg)' },
            { value: favorites, label: 'В избранном', color: 'var(--color-accent)' },
          ].map((item, i) => (
            <div key={i} style={{ textAlign: 'center' }}>
              <div className="count-up" style={{ fontSize: '28px', fontWeight: 700, color: item.color, marginBottom: '4px', fontFamily: 'Fraunces, serif' }}>
                {item.value}
              </div>
              <div style={{ fontSize: '12px', color: 'var(--color-fg-muted)' }}>{item.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Top Fan */}
      {topFan && topFan.total > 0 && (
        <div className="card-hover priority-glow" style={{ 
          background: 'var(--color-surface)', 
          border: '1px solid var(--color-border)', 
          borderLeft: '4px solid var(--color-gold)',
          borderRadius: '12px', 
          padding: '24px',
          marginBottom: '28px'
        }}>
          <h2 className="font-display" style={{ fontStyle: 'italic', fontWeight: 500, fontSize: '20px', margin: '0 0 16px' }}>
            🏆 Топ-фанат
          </h2>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <div style={{ fontSize: '20px', fontWeight: 600, marginBottom: '6px' }}>{topFan.name}</div>
              <div style={{ fontSize: '13px', color: 'var(--color-fg-muted)' }}>
                {topFan.platform} · Потрачено: ${topFan.total}
              </div>
            </div>
            <div className="count-up" style={{ fontSize: '36px', fontWeight: 700, color: 'var(--color-gold)', fontFamily: 'Fraunces, serif' }}>
              ${topFan.total}
            </div>
          </div>
        </div>
      )}

      {/* Recent Activity */}
      {recentActivity.length > 0 && (
        <div className="card-hover" style={{ 
          background: 'var(--color-surface)', 
          border: '1px solid var(--color-border)', 
          borderRadius: '12px', 
          padding: '24px'
        }}>
          <h2 className="font-display" style={{ fontStyle: 'italic', fontWeight: 500, fontSize: '20px', margin: '0 0 20px' }}>
            🕐 Последние действия
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {recentActivity.map((item, i) => (
              <div key={item.id} className="slide-in" style={{ 
                padding: '14px 16px', 
                background: 'var(--color-surface2)', 
                borderRadius: '10px',
                borderLeft: `3px solid ${
                  item.type === 'today' ? 'var(--color-accent)' : 
                  item.type === 'fan' ? 'var(--color-gold)' : 
                  'var(--color-fg-muted)'
                }`,
                animationDelay: `${i * 0.05}s`,
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                  <span style={{ 
                    fontSize: '11px', 
                    padding: '3px 10px', 
                    borderRadius: '20px',
                    background: item.type === 'today' ? 'var(--color-accent)' : 
                               item.type === 'fan' ? 'var(--color-gold)' : 
                               'var(--color-fg-muted)',
                    color: '#fff',
                    fontWeight: 600,
                    textTransform: 'uppercase',
                    letterSpacing: '0.05em',
                  }}>
                    {item.type === 'today' ? 'Пост' : item.type === 'fan' ? 'Фанат' : 'Перерыв'}
                  </span>
                  <span style={{ fontSize: '12px', color: 'var(--color-fg-muted)' }}>
                    {new Date(item.timestamp).toLocaleString('ru-RU', { 
                      day: 'numeric', 
                      month: 'short', 
                      hour: '2-digit', 
                      minute: '2-digit' 
                    })}
                  </span>
                </div>
                <div style={{ fontSize: '13px', lineHeight: 1.5, color: 'var(--color-fg)' }}>
                  {item.content.slice(0, 100)}{item.content.length > 100 ? '...' : ''}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {totalFans === 0 && history.length === 0 && (
        <div className="card-hover" style={{ 
          background: 'var(--color-surface)', 
          border: '1px solid var(--color-border)', 
          borderRadius: '12px', 
          padding: '48px 24px',
          textAlign: 'center'
        }}>
          <div style={{ fontSize: '48px', marginBottom: '16px' }}>✨</div>
          <div className="font-display" style={{ fontSize: '22px', fontWeight: 500, marginBottom: '12px' }}>
            Добро пожаловать!
          </div>
          <div style={{ fontSize: '14px', color: 'var(--color-fg-muted)', lineHeight: 1.7 }}>
            Начни с добавления фанатов или генерации постов.<br/>
            Статистика появится здесь автоматически.
          </div>
        </div>
      )}
    </div>
  );
}
