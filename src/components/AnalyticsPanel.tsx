import { useState, useEffect } from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line } from 'recharts';

interface Fan {
  id: string;
  name: string;
  platform: string;
  lastAmount: number;
  lastDate: string;
  total: number;
  note: string;
}

interface HistoryItem {
  id: string;
  timestamp: number;
  type: 'today' | 'fan' | 'break';
  content: string;
  favorite: boolean;
}

export default function AnalyticsPanel() {
  const [fans, setFans] = useState<Fan[]>([]);
  const [history, setHistory] = useState<HistoryItem[]>([]);

  useEffect(() => {
    try {
      const fansData = localStorage.getItem('fans');
      setFans(fansData ? JSON.parse(fansData) : []);
      
      const historyData = localStorage.getItem('generationHistory');
      setHistory(historyData ? JSON.parse(historyData) : []);
    } catch (e) {
      console.error('Failed to load data:', e);
    }
  }, []);

  // Platform distribution
  const platformData = fans.reduce((acc, fan) => {
    const existing = acc.find(item => item.name === fan.platform);
    if (existing) {
      existing.value += 1;
    } else {
      acc.push({ name: fan.platform, value: 1 });
    }
    return acc;
  }, [] as { name: string; value: number }[]);

  const COLORS = ['#c7577b', '#c9a24b', '#7d3a52', '#a995a6', '#3c2c47'];

  // Fan spending tiers
  const spendingTiers = [
    { name: '$0-50', count: fans.filter(f => f.total >= 0 && f.total < 50).length },
    { name: '$50-200', count: fans.filter(f => f.total >= 50 && f.total < 200).length },
    { name: '$200-500', count: fans.filter(f => f.total >= 200 && f.total < 500).length },
    { name: '$500+', count: fans.filter(f => f.total >= 500).length },
  ];

  // Activity over last 7 days
  const last7Days = Array.from({ length: 7 }, (_, i) => {
    const date = new Date();
    date.setDate(date.getDate() - (6 - i));
    const dateStr = date.toISOString().split('T')[0];
    const dayName = date.toLocaleDateString('ru-RU', { weekday: 'short' });
    
    const count = history.filter(h => {
      const hDate = new Date(h.timestamp).toISOString().split('T')[0];
      return hDate === dateStr;
    }).length;

    return { name: dayName, posts: count };
  });

  // Fan activity (days since last tip)
  const fanActivity = fans.map(fan => {
    if (!fan.lastDate) return { name: fan.name.slice(0, 10), days: 999 };
    const days = Math.floor((Date.now() - new Date(fan.lastDate).getTime()) / 86400000);
    return { name: fan.name.slice(0, 10), days };
  }).sort((a, b) => b.days - a.days).slice(0, 10);

  // Revenue by platform
  const revenueByPlatform = fans.reduce((acc, fan) => {
    const existing = acc.find(item => item.platform === fan.platform);
    if (existing) {
      existing.revenue += fan.total;
    } else {
      acc.push({ platform: fan.platform, revenue: fan.total });
    }
    return acc;
  }, [] as { platform: string; revenue: number }[]);

  return (
    <div>
      {fans.length === 0 && history.length === 0 ? (
        <div style={{ 
          background: 'var(--color-surface)', 
          border: '1px solid var(--color-border)', 
          borderRadius: '10px', 
          padding: '40px 20px',
          textAlign: 'center'
        }}>
          <div style={{ fontSize: '18px', fontWeight: 500, fontFamily: 'Fraunces, serif', marginBottom: '8px' }}>
            Нет данных для аналитики
          </div>
          <div style={{ fontSize: '14px', color: 'var(--color-fg-muted)' }}>
            Добавь фанатов и начни генерировать контент
          </div>
        </div>
      ) : (
        <>
          {/* Activity Chart */}
          <div style={{ 
            background: 'var(--color-surface)', 
            border: '1px solid var(--color-border)', 
            borderRadius: '10px', 
            padding: '20px',
            marginBottom: '16px'
          }}>
            <h2 style={{ fontFamily: 'Fraunces, serif', fontStyle: 'italic', fontWeight: 500, fontSize: '19px', margin: '0 0 16px' }}>
              Активность за неделю
            </h2>
            <div style={{ height: '200px' }}>
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={last7Days}>
                  <XAxis dataKey="name" stroke="#a995a6" fontSize={12} />
                  <YAxis stroke="#a995a6" fontSize={12} />
                  <Tooltip 
                    contentStyle={{ 
                      background: '#2d2135', 
                      border: '1px solid #3c2c47', 
                      borderRadius: '8px',
                      color: '#f3e9ec'
                    }} 
                  />
                  <Line type="monotone" dataKey="posts" stroke="#c7577b" strokeWidth={2} dot={{ fill: '#c7577b' }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Platform Distribution */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '16px' }}>
            <div style={{ 
              background: 'var(--color-surface)', 
              border: '1px solid var(--color-border)', 
              borderRadius: '10px', 
              padding: '20px'
            }}>
              <h2 style={{ fontFamily: 'Fraunces, serif', fontStyle: 'italic', fontWeight: 500, fontSize: '19px', margin: '0 0 16px' }}>
                Площадки
              </h2>
              <div style={{ height: '200px' }}>
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={platformData}
                      cx="50%"
                      cy="50%"
                      innerRadius={40}
                      outerRadius={70}
                      paddingAngle={2}
                      dataKey="value"
                    >
                      {platformData.map((_, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip 
                      contentStyle={{ 
                        background: '#2d2135', 
                        border: '1px solid #3c2c47', 
                        borderRadius: '8px',
                        color: '#f3e9ec'
                      }} 
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginTop: '8px' }}>
                {platformData.map((item, i) => (
                  <div key={item.name} style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '12px' }}>
                    <div style={{ width: '10px', height: '10px', borderRadius: '2px', background: COLORS[i % COLORS.length] }} />
                    <span style={{ color: 'var(--color-fg-muted)' }}>{item.name}</span>
                  </div>
                ))}
              </div>
            </div>

            <div style={{ 
              background: 'var(--color-surface)', 
              border: '1px solid var(--color-border)', 
              borderRadius: '10px', 
              padding: '20px'
            }}>
              <h2 style={{ fontFamily: 'Fraunces, serif', fontStyle: 'italic', fontWeight: 500, fontSize: '19px', margin: '0 0 16px' }}>
                Уровни расходов
              </h2>
              <div style={{ height: '200px' }}>
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={spendingTiers}>
                    <XAxis dataKey="name" stroke="#a995a6" fontSize={12} />
                    <YAxis stroke="#a995a6" fontSize={12} />
                    <Tooltip 
                      contentStyle={{ 
                        background: '#2d2135', 
                        border: '1px solid #3c2c47', 
                        borderRadius: '8px',
                        color: '#f3e9ec'
                      }} 
                    />
                    <Bar dataKey="count" fill="#c9a24b" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          {/* Revenue by Platform */}
          {revenueByPlatform.length > 0 && (
            <div style={{ 
              background: 'var(--color-surface)', 
              border: '1px solid var(--color-border)', 
              borderRadius: '10px', 
              padding: '20px',
              marginBottom: '16px'
            }}>
              <h2 style={{ fontFamily: 'Fraunces, serif', fontStyle: 'italic', fontWeight: 500, fontSize: '19px', margin: '0 0 16px' }}>
                Доход по площадкам
              </h2>
              <div style={{ height: '200px' }}>
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={revenueByPlatform}>
                    <XAxis dataKey="platform" stroke="#a995a6" fontSize={12} />
                    <YAxis stroke="#a995a6" fontSize={12} />
                    <Tooltip 
                      contentStyle={{ 
                        background: '#2d2135', 
                        border: '1px solid #3c2c47', 
                        borderRadius: '8px',
                        color: '#f3e9ec'
                      }} 
                      formatter={(value: number) => [`$${value}`, 'Доход']}
                    />
                    <Bar dataKey="revenue" fill="#c7577b" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          )}

          {/* Fan Activity */}
          {fanActivity.length > 0 && (
            <div style={{ 
              background: 'var(--color-surface)', 
              border: '1px solid var(--color-border)', 
              borderRadius: '10px', 
              padding: '20px'
            }}>
              <h2 style={{ fontFamily: 'Fraunces, serif', fontStyle: 'italic', fontWeight: 500, fontSize: '19px', margin: '0 0 16px' }}>
                Активность фанатов (дни с последних чаевых)
              </h2>
              <div style={{ height: '200px' }}>
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={fanActivity}>
                    <XAxis dataKey="name" stroke="#a995a6" fontSize={11} />
                    <YAxis stroke="#a995a6" fontSize={12} />
                    <Tooltip 
                      contentStyle={{ 
                        background: '#2d2135', 
                        border: '1px solid #3c2c47', 
                        borderRadius: '8px',
                        color: '#f3e9ec'
                      }} 
                      formatter={(value: number) => [`${value} дней`, 'Неактивен']}
                    />
                    <Bar dataKey="days" fill="#7d3a52" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}
