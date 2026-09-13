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
      console.error('Failed to load data:', e);
    }
  }, []);

  // Calculate stats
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

  // Recent activity
  const recentActivity = history.slice(0, 5);

  return (
    <div>
      {/* Stats Grid */}
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', 
        gap: '16px', 
        marginBottom: '24px' 
      }}>
        <div style={{ 
          background: 'var(--color-surface)', 
          border: '1px solid var(--color-border)', 
          borderRadius: '10px', 
          padding: '20px' 
        }}>
          <div style={{ fontSize: '13px', color: 'var(--color-fg-muted)', marginBottom: '8px' }}>
            Всего фанатов
          </div>
          <div style={{ fontSize: '32px', fontWeight: 600, color: 'var(--color-accent)' }}>
            {totalFans}
          </div>
          <div style={{ fontSize: '12px', color: 'var(--color-fg-muted)', marginTop: '4px' }}>
            {activeFans} активных · {inactiveFans} неактивных
          </div>
        </div>

        <div style={{ 
          background: 'var(--color-surface)', 
          border: '1px solid var(--color-border)', 
          borderRadius: '10px', 
          padding: '20px' 
        }}>
          <div style={{ fontSize: '13px', color: 'var(--color-fg-muted)', marginBottom: '8px' }}>
            Общий доход
          </div>
          <div style={{ fontSize: '32px', fontWeight: 600, color: 'var(--color-gold)' }}>
            ${totalRevenue.toFixed(0)}
          </div>
          <div style={{ fontSize: '12px', color: 'var(--color-fg-muted)', marginTop: '4px' }}>
            Средний: ${avgRevenue.toFixed(0)} на фаната
          </div>
        </div>

        <div style={{ 
          background: 'var(--color-surface)', 
          border: '1px solid var(--color-border)', 
          borderRadius: '10px', 
          padding: '20px' 
        }}>
          <div style={{ fontSize: '13px', color: 'var(--color-fg-muted)', marginBottom: '8px' }}>
            Требуют внимания
          </div>
          <div style={{ fontSize: '32px', fontWeight: 600, color: priorityFans > 0 ? 'var(--color-accent)' : 'var(--color-fg-muted)' }}>
            {priorityFans}
          </div>
          <div style={{ fontSize: '12px', color: 'var(--color-fg-muted)', marginTop: '4px' }}>
            {priorityFans > 0 ? 'Нужно написать' : 'Все в порядке'}
          </div>
        </div>

        <div style={{ 
          background: 'var(--color-surface)', 
          border: '1px solid var(--color-border)', 
          borderRadius: '10px', 
          padding: '20px' 
        }}>
          <div style={{ fontSize: '13px', color: 'var(--color-fg-muted)', marginBottom: '8px' }}>
            Запланировано
          </div>
          <div style={{ fontSize: '32px', fontWeight: 600, color: 'var(--color-fg)' }}>
            {upcomingPosts}
          </div>
          <div style={{ fontSize: '12px', color: 'var(--color-fg-muted)', marginTop: '4px' }}>
            постов в календаре
          </div>
        </div>
      </div>

      {/* Activity Stats */}
      <div style={{ 
        background: 'var(--color-surface)', 
        border: '1px solid var(--color-border)', 
        borderRadius: '10px', 
        padding: '20px',
        marginBottom: '24px'
      }}>
        <h2 style={{ fontFamily: 'Fraunces, serif', fontStyle: 'italic', fontWeight: 500, fontSize: '19px', margin: '0 0 16px' }}>
          Активность
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '16px' }}>
          <div>
            <div style={{ fontSize: '24px', fontWeight: 600, color: 'var(--color-accent)' }}>{todayPosts}</div>
            <div style={{ fontSize: '13px', color: 'var(--color-fg-muted)' }}>Постов сгенерировано</div>
          </div>
          <div>
            <div style={{ fontSize: '24px', fontWeight: 600, color: 'var(--color-gold)' }}>{fanMessages}</div>
            <div style={{ fontSize: '13px', color: 'var(--color-fg-muted)' }}>Сообщений фанатам</div>
          </div>
          <div>
            <div style={{ fontSize: '24px', fontWeight: 600, color: 'var(--color-fg)' }}>{breakPosts}</div>
            <div style={{ fontSize: '13px', color: 'var(--color-fg-muted)' }}>Постов о перерыве</div>
          </div>
          <div>
            <div style={{ fontSize: '24px', fontWeight: 600, color: 'var(--color-accent)' }}>{favorites}</div>
            <div style={{ fontSize: '13px', color: 'var(--color-fg-muted)' }}>В избранном</div>
          </div>
        </div>
      </div>

      {/* Top Fan */}
      {topFan && topFan.total > 0 && (
        <div style={{ 
          background: 'var(--color-surface)', 
          border: '1px solid var(--color-border)', 
          borderLeft: '3px solid var(--color-gold)',
          borderRadius: '10px', 
          padding: '20px',
          marginBottom: '24px'
        }}>
          <h2 style={{ fontFamily: 'Fraunces, serif', fontStyle: 'italic', fontWeight: 500, fontSize: '19px', margin: '0 0 12px' }}>
            Топ-фанат
          </h2>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <div style={{ fontSize: '18px', fontWeight: 600, marginBottom: '4px' }}>{topFan.name}</div>
              <div style={{ fontSize: '13px', color: 'var(--color-fg-muted)' }}>
                {topFan.platform} · Потрачено: ${topFan.total}
              </div>
            </div>
            <div style={{ fontSize: '32px', fontWeight: 600, color: 'var(--color-gold)' }}>
              ${topFan.total}
            </div>
          </div>
        </div>
      )}

      {/* Recent Activity */}
      {recentActivity.length > 0 && (
        <div style={{ 
          background: 'var(--color-surface)', 
          border: '1px solid var(--color-border)', 
          borderRadius: '10px', 
          padding: '20px'
        }}>
          <h2 style={{ fontFamily: 'Fraunces, serif', fontStyle: 'italic', fontWeight: 500, fontSize: '19px', margin: '0 0 16px' }}>
            Последние действия
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {recentActivity.map(item => (
              <div key={item.id} style={{ 
                padding: '12px', 
                background: 'var(--color-surface2)', 
                borderRadius: '8px',
                borderLeft: `3px solid ${
                  item.type === 'today' ? 'var(--color-accent)' : 
                  item.type === 'fan' ? 'var(--color-gold)' : 
                  'var(--color-fg-muted)'
                }`
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                  <span style={{ 
                    fontSize: '11px', 
                    padding: '2px 8px', 
                    borderRadius: '4px',
                    background: item.type === 'today' ? 'var(--color-accent)' : 
                               item.type === 'fan' ? 'var(--color-gold)' : 
                               'var(--color-fg-muted)',
                    color: '#fff',
                    fontWeight: 500,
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
                <div style={{ fontSize: '13px', lineHeight: 1.4, color: 'var(--color-fg)' }}>
                  {item.content.slice(0, 100)}{item.content.length > 100 ? '...' : ''}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {totalFans === 0 && history.length === 0 && (
        <div style={{ 
          background: 'var(--color-surface)', 
          border: '1px solid var(--color-border)', 
          borderRadius: '10px', 
          padding: '40px 20px',
          textAlign: 'center'
        }}>
          <div style={{ fontSize: '18px', fontWeight: 500, fontFamily: 'Fraunces, serif', marginBottom: '8px' }}>
            Добро пожаловать!
          </div>
          <div style={{ fontSize: '14px', color: 'var(--color-fg-muted)', lineHeight: 1.6 }}>
            Начни с добавления фанатов или генерации постов.<br/>
            Статистика появится здесь автоматически.
          </div>
        </div>
      )}
    </div>
  );
}
