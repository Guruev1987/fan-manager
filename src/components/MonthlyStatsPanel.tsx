import { useState, useEffect } from 'react';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';
import { MonthlyRevenue, parseMonthlyData, saveMonthlyData, loadMonthlyData, calculateMonthlyStats } from '../utils/monthlyRevenue';

export default function MonthlyStatsPanel() {
  const [records, setRecords] = useState<MonthlyRevenue[]>([]);

  useEffect(() => {
    const data = loadMonthlyData();
    if (data.length === 0) {
      // Load default data
      const defaultData = `| Месяц                    | Общий доход | Ваша доля 50% |
| ------------------------ | ----------: | ------------: |
| Январь 2024              |      14 062 |         7 031 |
| Февраль 2024             |       6 950 |         3 475 |
| Март 2024                |      12 204 |         6 102 |
| Апрель 2024              |       6 307 |      3 153,50 |
| Май 2024                 |      10 345 |      5 172,50 |
| Июнь 2024                |       9 904 |         4 952 |
| Июль 2024                |      10 092 |         5 046 |
| Август 2024              |       8 817 |      4 408,50 |
| Сентябрь 2024            |       6 679 |      3 339,50 |
| Октябрь 2024             |       9 186 |         4 593 |
| Ноябрь 2024              |       8 850 |         4 425 |
| Декабрь 2024             |       9 476 |         4 738 |
| Январь 2025              |       8 625 |      4 312,50 |
| Февраль 2025             |       7 437 |      3 718,50 |
| Март 2025                |       7 802 |         3 901 |
| Апрель 2025              |       8 078 |         4 039 |
| Май 2025                 |       6 854 |         3 427 |
| Июнь 2025                |       6 999 |      3 499,50 |
| Июль 2025                |       8 269 |      4 134,50 |
| Август 2025              |       7 740 |         3 870 |
| Сентябрь 2025            |       6 933 |      3 466,50 |
| Октябрь 2025             |       6 976 |         3 488 |
| Ноябрь 2025              |       7 961 |      3 980,50 |
| Декабрь 2025             |       4 905 |      2 452,50 |
| Январь 2026              |       4 235 |      2 117,50 |
| Февраль 2026             |       5 401 |      2 700,50 |
| Март 2026                |       5 209 |      2 604,50 |
| Апрель 2026              |       3 856 |         1 928 |
| Май 2026                 |       6 538 |         3 269 |
| Июнь 2026                |       5 270 |         2 635 |
| Июль 2026                |       4 393 |      2 196,50 |
| Август 2026              |       5 047 |      2 523,50 |`;
      
      const parsed = parseMonthlyData(defaultData);
      setRecords(parsed);
      saveMonthlyData(parsed);
    } else {
      setRecords(data);
    }
  }, []);

  const stats = calculateMonthlyStats(records);

  // Prepare chart data
  const chartData = records.map(r => ({
    month: r.month,
    revenue: r.totalRevenue,
    share: r.yourShare
  }));

  const yearData = Object.entries(stats.byYear).map(([year, data]) => ({
    year: `${year}`,
    revenue: data.revenue,
    share: data.share
  }));

  return (
    <div>
      {/* Stats Cards */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
        gap: '16px',
        marginBottom: '24px'
      }}>
        <div className="card-hover stat-card" style={{
          background: 'var(--color-surface)',
          border: '1px solid var(--color-border)',
          borderRadius: '12px',
          padding: '20px',
        }}>
          <div style={{ fontSize: '12px', color: 'var(--color-fg-muted)', marginBottom: '8px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            Общий доход
          </div>
          <div className="count-up" style={{ fontSize: '32px', fontWeight: 700, color: 'var(--color-gold)', fontFamily: 'Fraunces, serif' }}>
            ${stats.totalRevenue.toLocaleString()}
          </div>
          <div style={{ fontSize: '12px', color: 'var(--color-fg-muted)', marginTop: '4px' }}>
            за {records.length} месяцев
          </div>
        </div>

        <div className="card-hover stat-card" style={{
          background: 'var(--color-surface)',
          border: '1px solid var(--color-border)',
          borderRadius: '12px',
          padding: '20px',
        }}>
          <div style={{ fontSize: '12px', color: 'var(--color-fg-muted)', marginBottom: '8px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            Твоя доля
          </div>
          <div className="count-up" style={{ fontSize: '32px', fontWeight: 700, color: 'var(--color-accent)', fontFamily: 'Fraunces, serif' }}>
            ${stats.totalShare.toLocaleString()}
          </div>
          <div style={{ fontSize: '12px', color: 'var(--color-fg-muted)', marginTop: '4px' }}>
            50% от общего
          </div>
        </div>

        <div className="card-hover stat-card" style={{
          background: 'var(--color-surface)',
          border: '1px solid var(--color-border)',
          borderRadius: '12px',
          padding: '20px',
        }}>
          <div style={{ fontSize: '12px', color: 'var(--color-fg-muted)', marginBottom: '8px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            Средний месяц
          </div>
          <div className="count-up" style={{ fontSize: '32px', fontWeight: 700, color: 'var(--color-fg)', fontFamily: 'Fraunces, serif' }}>
            ${stats.avgRevenue.toLocaleString()}
          </div>
          <div style={{ fontSize: '12px', color: 'var(--color-fg-muted)', marginTop: '4px' }}>
            ${stats.avgShare.toLocaleString()} твоя доля
          </div>
        </div>

        <div className="card-hover stat-card" style={{
          background: 'var(--color-surface)',
          border: '1px solid var(--color-border)',
          borderRadius: '12px',
          padding: '20px',
        }}>
          <div style={{ fontSize: '12px', color: 'var(--color-fg-muted)', marginBottom: '8px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            Тренд (6 мес)
          </div>
          <div className="count-up" style={{ 
            fontSize: '32px', 
            fontWeight: 700, 
            color: stats.trend >= 0 ? 'var(--color-gold)' : 'var(--color-accent)',
            fontFamily: 'Fraunces, serif'
          }}>
            {stats.trend >= 0 ? '+' : ''}{stats.trend.toFixed(1)}%
          </div>
          <div style={{ fontSize: '12px', color: 'var(--color-fg-muted)', marginTop: '4px' }}>
            {stats.trend >= 0 ? '↑ рост' : '↓ снижение'}
          </div>
        </div>
      </div>

      {/* Best/Worst Months */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: '16px',
        marginBottom: '24px'
      }}>
        <div className="card-hover" style={{
          background: 'var(--color-surface)',
          border: '1px solid var(--color-border)',
          borderRadius: '12px',
          padding: '20px',
        }}>
          <div style={{ fontSize: '14px', color: 'var(--color-fg-muted)', marginBottom: '8px' }}>
            🏆 Лучший месяц
          </div>
          <div style={{ fontSize: '24px', fontWeight: 700, color: 'var(--color-gold)', marginBottom: '4px' }}>
            {stats.bestMonth.month}
          </div>
          <div style={{ fontSize: '20px', color: 'var(--color-fg)' }}>
            ${stats.bestMonth.totalRevenue.toLocaleString()}
          </div>
        </div>

        <div className="card-hover" style={{
          background: 'var(--color-surface)',
          border: '1px solid var(--color-border)',
          borderRadius: '12px',
          padding: '20px',
        }}>
          <div style={{ fontSize: '14px', color: 'var(--color-fg-muted)', marginBottom: '8px' }}>
            📉 Самый слабый месяц
          </div>
          <div style={{ fontSize: '24px', fontWeight: 700, color: 'var(--color-accent)', marginBottom: '4px' }}>
            {stats.worstMonth.month}
          </div>
          <div style={{ fontSize: '20px', color: 'var(--color-fg)' }}>
            ${stats.worstMonth.totalRevenue.toLocaleString()}
          </div>
        </div>
      </div>

      {/* Revenue Over Time Chart */}
      <div className="card-hover" style={{
        background: 'var(--color-surface)',
        border: '1px solid var(--color-border)',
        borderRadius: '12px',
        padding: '24px',
        marginBottom: '24px'
      }}>
        <h2 className="font-display" style={{ fontStyle: 'italic', fontWeight: 500, fontSize: '20px', margin: '0 0 20px' }}>
          📈 Доход по месяцам
        </h2>
        <div style={{ height: '300px' }}>
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData}>
              <defs>
                <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#c9a24b" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="#c9a24b" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="colorShare" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#c7577b" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="#c7577b" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <XAxis dataKey="month" stroke="#a995a6" fontSize={10} angle={-45} textAnchor="end" height={80} />
              <YAxis stroke="#a995a6" fontSize={12} />
              <Tooltip 
                contentStyle={{
                  background: 'var(--color-surface2)',
                  border: '1px solid var(--color-border)',
                  borderRadius: '8px',
                  color: 'var(--color-fg)'
                }}
                formatter={(value: number) => [`$${value.toLocaleString()}`, '']}
              />
              <Area type="monotone" dataKey="revenue" stroke="#c9a24b" fillOpacity={1} fill="url(#colorRevenue)" name="Общий доход" />
              <Area type="monotone" dataKey="share" stroke="#c7577b" fillOpacity={1} fill="url(#colorShare)" name="Твоя доля" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Year Comparison */}
      <div className="card-hover" style={{
        background: 'var(--color-surface)',
        border: '1px solid var(--color-border)',
        borderRadius: '12px',
        padding: '24px',
        marginBottom: '24px'
      }}>
        <h2 className="font-display" style={{ fontStyle: 'italic', fontWeight: 500, fontSize: '20px', margin: '0 0 20px' }}>
          📊 Сравнение по годам
        </h2>
        <div style={{ height: '250px' }}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={yearData}>
              <XAxis dataKey="year" stroke="#a995a6" fontSize={12} />
              <YAxis stroke="#a995a6" fontSize={12} />
              <Tooltip 
                contentStyle={{
                  background: 'var(--color-surface2)',
                  border: '1px solid var(--color-border)',
                  borderRadius: '8px',
                  color: 'var(--color-fg)'
                }}
                formatter={(value: number) => [`$${value.toLocaleString()}`, '']}
              />
              <Bar dataKey="revenue" fill="#c9a24b" name="Общий доход" radius={[8, 8, 0, 0]} />
              <Bar dataKey="share" fill="#c7577b" name="Твоя доля" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '24px', marginTop: '16px' }}>
          {yearData.map(y => (
            <div key={y.year} style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '14px', color: 'var(--color-fg-muted)', marginBottom: '4px' }}>{y.year}</div>
              <div style={{ fontSize: '18px', fontWeight: 700, color: 'var(--color-gold)' }}>
                ${y.revenue.toLocaleString()}
              </div>
              <div style={{ fontSize: '14px', color: 'var(--color-accent)' }}>
                ${y.share.toLocaleString()}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Monthly Breakdown Table */}
      <div className="card-hover" style={{
        background: 'var(--color-surface)',
        border: '1px solid var(--color-border)',
        borderRadius: '12px',
        padding: '24px'
      }}>
        <h2 className="font-display" style={{ fontStyle: 'italic', fontWeight: 500, fontSize: '20px', margin: '0 0 20px' }}>
          📋 Детализация по месяцам
        </h2>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ borderBottom: '2px solid var(--color-border)' }}>
                <th style={{ textAlign: 'left', padding: '12px', color: 'var(--color-fg-muted)', fontSize: '12px', textTransform: 'uppercase' }}>Месяц</th>
                <th style={{ textAlign: 'right', padding: '12px', color: 'var(--color-fg-muted)', fontSize: '12px', textTransform: 'uppercase' }}>Общий доход</th>
                <th style={{ textAlign: 'right', padding: '12px', color: 'var(--color-fg-muted)', fontSize: '12px', textTransform: 'uppercase' }}>Твоя доля</th>
              </tr>
            </thead>
            <tbody>
              {records.map((record, index) => (
                <tr key={index} style={{ borderBottom: '1px solid var(--color-border)' }}>
                  <td style={{ padding: '12px', fontSize: '14px' }}>{record.month}</td>
                  <td style={{ padding: '12px', fontSize: '14px', textAlign: 'right', fontWeight: 600, color: 'var(--color-gold)' }}>
                    ${record.totalRevenue.toLocaleString()}
                  </td>
                  <td style={{ padding: '12px', fontSize: '14px', textAlign: 'right', color: 'var(--color-accent)' }}>
                    ${record.yourShare.toLocaleString()}
                  </td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr style={{ borderTop: '2px solid var(--color-border)', background: 'var(--color-surface2)' }}>
                <td style={{ padding: '12px', fontSize: '14px', fontWeight: 700 }}>ИТОГО</td>
                <td style={{ padding: '12px', fontSize: '14px', textAlign: 'right', fontWeight: 700, color: 'var(--color-gold)' }}>
                  ${stats.totalRevenue.toLocaleString()}
                </td>
                <td style={{ padding: '12px', fontSize: '14px', textAlign: 'right', fontWeight: 700, color: 'var(--color-accent)' }}>
                  ${stats.totalShare.toLocaleString()}
                </td>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>
    </div>
  );
}
