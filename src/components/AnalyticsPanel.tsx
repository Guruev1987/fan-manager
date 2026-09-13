import { useState, useEffect } from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line, AreaChart, Area } from 'recharts';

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

interface ScheduledPost {
  id: string;
  date: string;
  time: string;
  content: string;
  mode: 'work' | 'rest';
}

export default function AnalyticsPanel() {
  const [fans, setFans] = useState<Fan[]>([]);
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [scheduledPosts, setScheduledPosts] = useState<ScheduledPost[]>([]);

  useEffect(() => {
    try {
      const fansData = localStorage.getItem('fans');
      setFans(fansData ? JSON.parse(fansData) : []);
      
      const historyData = localStorage.getItem('generationHistory');
      setHistory(historyData ? JSON.parse(historyData) : []);

      const scheduledData = localStorage.getItem('scheduledPosts');
      setScheduledPosts(scheduledData ? JSON.parse(scheduledData) : []);
    } catch (e) {
      console.error('Failed to load ', e);
    }
  }, []);

  // Прогноз доходов на основе трендов
  const calculateRevenueForecast = () => {
    const totalRevenue = fans.reduce((sum, fan) => sum + (fan.total || 0), 0);
    const avgRevenuePerFan = fans.length > 0 ? totalRevenue / fans.length : 0;
    
    // Простой линейный прогноз
    const growthRate = 1.1; // 10% рост
    const forecast30Days = avgRevenuePerFan * fans.length * growthRate;
    const forecast90Days = avgRevenuePerFan * fans.length * growthRate * growthRate;
    
    return {
      current: totalRevenue,
      forecast30Days: Math.round(forecast30Days),
      forecast90Days: Math.round(forecast90Days),
      avgPerFan: Math.round(avgRevenuePerFan)
    };
  };

  // Heatmap активности по дням недели
  const calculateActivityHeatmap = () => {
    const daysOfWeek = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'];
    const activity = Array(7).fill(0);
    
    fans.forEach(fan => {
      if (fan.lastDate) {
        const date = new Date(fan.lastDate);
        const dayIndex = (date.getDay() + 6) % 7; // Пн=0, Вс=6
        activity[dayIndex]++;
      }
    });
    
    return daysOfWeek.map((day, index) => ({
      day,
      activity: activity[index],
      percentage: fans.length > 0 ? (activity[index] / fans.length) * 100 : 0
    }));
  };

  // Сравнение типов постов
  const calculatePostTypeStats = () => {
    const stats = {
      today: history.filter(h => h.type === 'today').length,
      fan: history.filter(h => h.type === 'fan').length,
      break: history.filter(h => h.type === 'break').length
    };
    
    const total = stats.today + stats.fan + stats.break;
    
    return {
      today: { count: stats.today, percentage: total > 0 ? (stats.today / total) * 100 : 0 },
      fan: { count: stats.fan, percentage: total > 0 ? (stats.fan / total) * 100 : 0 },
      break: { count: stats.break, percentage: total > 0 ? (stats.break / total) * 100 : 0 }
    };
  };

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

  const spendingTiers = [
    { name: '$0-50', count: fans.filter(f => f.total >= 0 && f.total < 50).length },
    { name: '$50-200', count: fans.filter(f => f.total >= 50 && f.total < 200).length },
    { name: '$200-500', count: fans.filter(f => f.total >= 200 && f.total < 500).length },
    { name: '$500+', count: fans.filter(f => f.total >= 500).length },
  ];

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

  const fanActivity = fans.map(fan => {
    if (!fan.lastDate) return { name: fan.name.slice(0, 10), days: 999 };
    const days = Math.floor((Date.now() - new Date(fan.lastDate).getTime()) / 86400000);
    return { name: fan.name.slice(0, 10), days };
  }).sort((a, b) => b.days - a.days).slice(0, 10);

  const revenueByPlatform = fans.reduce((acc, fan) => {
    const existing = acc.find(item => item.platform === fan.platform);
    if (existing) {
      existing.revenue += fan.total;
    } else {
      acc.push({ platform: fan.platform, revenue: fan.total });
    }
    return acc;
  }, [] as { platform: string; revenue: number }[]);

  const tooltipStyle = { 
    background: 'var(--color-surface2)', 
    border: '1px solid var(--color-border)', 
    borderRadius: '10px',
    color: 'var(--color-fg)',
    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.2)',
  };

  return (
    <div>
      {fans.length === 0 && history.length === 0 ? (
        <div className="card-hover" style={{ 
          background: 'var(--color-surface)', 
          border: '1px solid var(--color-border)', 
          borderRadius: '12px', 
          padding: '48px 24px',
          textAlign: 'center'
        }}>
          <div style={{ fontSize: '48px', marginBottom: '16px' }}>📊</div>
          <div className="font-display" style={{ fontSize: '22px', fontWeight: 500, marginBottom: '12px' }}>
            Нет данных для аналитики
          </div>
          <div style={{ fontSize: '14px', color: 'var(--color-fg-muted)' }}>
            Добавь фанатов и начни генерировать контент
          </div>
        </div>
      ) : (
        <>
          {/* Activity Chart */}
          <div className="card-hover" style={{ 
            background: 'var(--color-surface)', 
            border: '1px solid var(--color-border)', 
            borderRadius: '12px', 
            padding: '24px',
            marginBottom: '20px'
          }}>
            <h2 className="font-display" style={{ fontStyle: 'italic', fontWeight: 500, fontSize: '20px', margin: '0 0 20px' }}>
              📈 Активность за неделю
            </h2>
            <div style={{ height: '220px' }}>
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={last7Days}>
                  <XAxis dataKey="name" stroke="#a995a6" fontSize={12} />
                  <YAxis stroke="#a995a6" fontSize={12} />
                  <Tooltip contentStyle={tooltipStyle} />
                  <Line type="monotone" dataKey="posts" stroke="#c7577b" strokeWidth={3} dot={{ fill: '#c7577b', r: 5 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Platform Distribution & Spending Tiers */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '20px' }}>
            <div className="card-hover" style={{ 
              background: 'var(--color-surface)', 
              border: '1px solid var(--color-border)', 
              borderRadius: '12px', 
              padding: '24px'
            }}>
              <h2 className="font-display" style={{ fontStyle: 'italic', fontWeight: 500, fontSize: '20px', margin: '0 0 20px' }}>
                🎯 Площадки
              </h2>
              <div style={{ height: '220px' }}>
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={platformData}
                      cx="50%"
                      cy="50%"
                      innerRadius={50}
                      outerRadius={80}
                      paddingAngle={3}
                      dataKey="value"
                    >
                      {platformData.map((_, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip contentStyle={tooltipStyle} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', marginTop: '12px' }}>
                {platformData.map((item, i) => (
                  <div key={item.name} style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '13px' }}>
                    <div style={{ width: '12px', height: '12px', borderRadius: '3px', background: COLORS[i % COLORS.length] }} />
                    <span style={{ color: 'var(--color-fg-muted)' }}>{item.name}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="card-hover" style={{ 
              background: 'var(--color-surface)', 
              border: '1px solid var(--color-border)', 
              borderRadius: '12px', 
              padding: '24px'
            }}>
              <h2 className="font-display" style={{ fontStyle: 'italic', fontWeight: 500, fontSize: '20px', margin: '0 0 20px' }}>
                💰 Уровни расходов
              </h2>
              <div style={{ height: '220px' }}>
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={spendingTiers}>
                    <XAxis dataKey="name" stroke="#a995a6" fontSize={12} />
                    <YAxis stroke="#a995a6" fontSize={12} />
                    <Tooltip contentStyle={tooltipStyle} />
                    <Bar dataKey="count" fill="#c9a24b" radius={[6, 6, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          {/* Revenue by Platform */}
          {revenueByPlatform.length > 0 && (
            <div className="card-hover" style={{ 
              background: 'var(--color-surface)', 
              border: '1px solid var(--color-border)', 
              borderRadius: '12px', 
              padding: '24px',
              marginBottom: '20px'
            }}>
              <h2 className="font-display" style={{ fontStyle: 'italic', fontWeight: 500, fontSize: '20px', margin: '0 0 20px' }}>
                💎 Доход по площадкам
              </h2>
              <div style={{ height: '220px' }}>
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={revenueByPlatform}>
                    <XAxis dataKey="platform" stroke="#a995a6" fontSize={12} />
                    <YAxis stroke="#a995a6" fontSize={12} />
                    <Tooltip 
                      contentStyle={tooltipStyle}
                      formatter={(value: number) => [`$${value}`, 'Доход']}
                    />
                    <Bar dataKey="revenue" fill="#c7577b" radius={[6, 6, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          )}

          {/* Fan Activity */}
          {fanActivity.length > 0 && (
            <div className="card-hover" style={{ 
              background: 'var(--color-surface)', 
              border: '1px solid var(--color-border)', 
              borderRadius: '12px', 
              padding: '24px'
            }}>
              <h2 className="font-display" style={{ fontStyle: 'italic', fontWeight: 500, fontSize: '20px', margin: '0 0 20px' }}>
                🕐 Активность фанатов (дни с последних чаевых)
              </h2>
              <div style={{ height: '220px' }}>
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={fanActivity}>
                    <XAxis dataKey="name" stroke="#a995a6" fontSize={11} />
                    <YAxis stroke="#a995a6" fontSize={12} />
                    <Tooltip 
                      contentStyle={tooltipStyle}
                      formatter={(value: number) => [`${value} дней`, 'Неактивен']}
                    />
                    <Bar dataKey="days" fill="#7d3a52" radius={[6, 6, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          )}

          {/* Revenue Forecast */}
          {fans.length > 0 && (
            <div className="card-hover" style={{ 
              background: 'var(--color-surface)', 
              border: '1px solid var(--color-border)', 
              borderRadius: '12px', 
              padding: '24px',
              marginBottom: '20px'
            }}>
              <h2 className="font-display" style={{ fontStyle: 'italic', fontWeight: 500, fontSize: '20px', margin: '0 0 20px' }}>
                💰 Прогноз доходов
              </h2>
              {(() => {
                const forecast = calculateRevenueForecast();
                return (
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '16px' }}>
                    <div style={{ 
                      background: 'var(--color-surface2)', 
                      padding: '16px', 
                      borderRadius: '10px',
                      textAlign: 'center'
                    }}>
                      <div style={{ fontSize: '12px', color: 'var(--color-fg-muted)', marginBottom: '8px' }}>
                        Сейчас
                      </div>
                      <div style={{ fontSize: '28px', fontWeight: 700, color: 'var(--color-gold)' }}>
                        ${forecast.current}
                      </div>
                    </div>
                    <div style={{ 
                      background: 'var(--color-surface2)', 
                      padding: '16px', 
                      borderRadius: '10px',
                      textAlign: 'center'
                    }}>
                      <div style={{ fontSize: '12px', color: 'var(--color-fg-muted)', marginBottom: '8px' }}>
                        Через 30 дней
                      </div>
                      <div style={{ fontSize: '28px', fontWeight: 700, color: 'var(--color-accent)' }}>
                        ${forecast.forecast30Days}
                      </div>
                      <div style={{ fontSize: '11px', color: 'var(--color-fg-muted)', marginTop: '4px' }}>
                        +10% прогноз
                      </div>
                    </div>
                    <div style={{ 
                      background: 'var(--color-surface2)', 
                      padding: '16px', 
                      borderRadius: '10px',
                      textAlign: 'center'
                    }}>
                      <div style={{ fontSize: '12px', color: 'var(--color-fg-muted)', marginBottom: '8px' }}>
                        Через 90 дней
                      </div>
                      <div style={{ fontSize: '28px', fontWeight: 700, color: 'var(--color-accent)' }}>
                        ${forecast.forecast90Days}
                      </div>
                      <div style={{ fontSize: '11px', color: 'var(--color-fg-muted)', marginTop: '4px' }}>
                        +21% прогноз
                      </div>
                    </div>
                    <div style={{ 
                      background: 'var(--color-surface2)', 
                      padding: '16px', 
                      borderRadius: '10px',
                      textAlign: 'center'
                    }}>
                      <div style={{ fontSize: '12px', color: 'var(--color-fg-muted)', marginBottom: '8px' }}>
                        Средний на фаната
                      </div>
                      <div style={{ fontSize: '28px', fontWeight: 700, color: 'var(--color-fg)' }}>
                        ${forecast.avgPerFan}
                      </div>
                    </div>
                  </div>
                );
              })()}
            </div>
          )}

          {/* Activity Heatmap */}
          {fans.length > 0 && (
            <div className="card-hover" style={{ 
              background: 'var(--color-surface)', 
              border: '1px solid var(--color-border)', 
              borderRadius: '12px', 
              padding: '24px',
              marginBottom: '20px'
            }}>
              <h2 className="font-display" style={{ fontStyle: 'italic', fontWeight: 500, fontSize: '20px', margin: '0 0 20px' }}>
                📅 Активность по дням недели
              </h2>
              {(() => {
                const heatmap = calculateActivityHeatmap();
                const maxActivity = Math.max(...heatmap.map(d => d.activity));
                return (
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '8px' }}>
                    {heatmap.map((day, index) => {
                      const intensity = maxActivity > 0 ? day.activity / maxActivity : 0;
                      const opacity = 0.2 + (intensity * 0.8);
                      return (
                        <div key={index} style={{ textAlign: 'center' }}>
                          <div style={{ 
                            fontSize: '12px', 
                            color: 'var(--color-fg-muted)', 
                            marginBottom: '8px',
                            fontWeight: 500
                          }}>
                            {day.day}
                          </div>
                          <div style={{ 
                            background: `rgba(199, 87, 123, ${opacity})`,
                            padding: '16px 8px',
                            borderRadius: '8px',
                            fontSize: '20px',
                            fontWeight: 700,
                            color: intensity > 0.5 ? '#fff' : 'var(--color-fg)'
                          }}>
                            {day.activity}
                          </div>
                          <div style={{ 
                            fontSize: '10px', 
                            color: 'var(--color-fg-muted)', 
                            marginTop: '4px'
                          }}>
                            {day.percentage.toFixed(0)}%
                          </div>
                        </div>
                      );
                    })}
                  </div>
                );
              })()}
            </div>
          )}

          {/* Post Type Comparison */}
          {history.length > 0 && (
            <div className="card-hover" style={{ 
              background: 'var(--color-surface)', 
              border: '1px solid var(--color-border)', 
              borderRadius: '12px', 
              padding: '24px'
            }}>
              <h2 className="font-display" style={{ fontStyle: 'italic', fontWeight: 500, fontSize: '20px', margin: '0 0 20px' }}>
                📊 Сравнение типов постов
              </h2>
              {(() => {
                const stats = calculatePostTypeStats();
                const types = [
                  { label: 'Посты', count: stats.today.count, percentage: stats.today.percentage, color: 'var(--color-accent)', icon: '✨' },
                  { label: 'Фанаты', count: stats.fan.count, percentage: stats.fan.percentage, color: 'var(--color-gold)', icon: '💜' },
                  { label: 'Перерыв', count: stats.break.count, percentage: stats.break.percentage, color: 'var(--color-fg-muted)', icon: '☕' }
                ];
                return (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                    {types.map((type, index) => (
                      <div key={index}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <span style={{ fontSize: '20px' }}>{type.icon}</span>
                            <span style={{ fontSize: '14px', fontWeight: 500 }}>{type.label}</span>
                          </div>
                          <div style={{ fontSize: '14px', color: 'var(--color-fg-muted)' }}>
                            {type.count} ({type.percentage.toFixed(1)}%)
                          </div>
                        </div>
                        <div style={{ 
                          background: 'var(--color-surface2)', 
                          height: '8px', 
                          borderRadius: '4px',
                          overflow: 'hidden'
                        }}>
                          <div style={{ 
                            background: type.color,
                            width: `${type.percentage}%`,
                            height: '100%',
                            transition: 'width 0.3s ease'
                          }} />
                        </div>
                      </div>
                    ))}
                  </div>
                );
              })()}
            </div>
          )}
        </>
      )}
    </div>
  );
}
