import { useState, useEffect } from 'react';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, BarChart, Bar, Cell } from 'recharts';
import { loadMonthlyData } from '../utils/monthlyRevenue';
import { generateForecast, analyzeSeasonalPatterns, generatePlanningTips } from '../utils/planning';

export default function PlanningPanel() {
  const [forecasts, setForecasts] = useState<any[]>([]);
  const [patterns, setPatterns] = useState<any[]>([]);
  const [tips, setTips] = useState<string[]>([]);

  useEffect(() => {
    const records = loadMonthlyData();
    
    if (records.length > 0) {
      const forecastData = generateForecast(records, 6);
      const patternData = analyzeSeasonalPatterns(records);
      const tipsData = generatePlanningTips(records);
      
      setForecasts(forecastData);
      setPatterns(patternData);
      setTips(tipsData);
    }
  }, []);

  const monthNames = ['Янв', 'Фев', 'Мар', 'Апр', 'Май', 'Июн', 
                      'Июл', 'Авг', 'Сен', 'Окт', 'Ноя', 'Дек'];

  const patternChartData = patterns.map(p => ({
    month: monthNames[p.month - 1],
    revenue: p.avgRevenue,
    strength: p.strength
  }));

  const forecastChartData = forecasts.map(f => ({
    month: f.month.split(' ')[0],
    predicted: f.predictedRevenue,
    confidence: f.confidence
  }));

  return (
    <div>
      {/* Planning Tips */}
      <div className="card-hover" style={{
        background: 'var(--color-surface)',
        border: '1px solid var(--color-border)',
        borderRadius: '12px',
        padding: '24px',
        marginBottom: '24px'
      }}>
        <h2 className="font-display" style={{ fontStyle: 'italic', fontWeight: 500, fontSize: '20px', margin: '0 0 20px' }}>
          💡 Советы по планированию
        </h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {tips.map((tip, index) => (
            <div key={index} style={{
              background: 'var(--color-surface2)',
              padding: '16px',
              borderRadius: '8px',
              fontSize: '14px',
              lineHeight: 1.6
            }}>
              {tip}
            </div>
          ))}
        </div>
      </div>

      {/* Forecast Cards */}
      <div className="card-hover" style={{
        background: 'var(--color-surface)',
        border: '1px solid var(--color-border)',
        borderRadius: '12px',
        padding: '24px',
        marginBottom: '24px'
      }}>
        <h2 className="font-display" style={{ fontStyle: 'italic', fontWeight: 500, fontSize: '20px', margin: '0 0 20px' }}>
          📅 Прогноз на 6 месяцев
        </h2>
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', 
          gap: '16px' 
        }}>
          {forecasts.map((forecast, index) => (
            <div key={index} style={{
              background: 'var(--color-surface2)',
              padding: '20px',
              borderRadius: '10px',
              borderLeft: `4px solid ${
                forecast.confidence >= 70 ? 'var(--color-gold)' :
                forecast.confidence >= 50 ? 'var(--color-accent)' : 'var(--color-fg-muted)'
              }`
            }}>
              <div style={{ fontSize: '14px', color: 'var(--color-fg-muted)', marginBottom: '8px' }}>
                {forecast.month}
              </div>
              <div style={{ fontSize: '28px', fontWeight: 700, color: 'var(--color-gold)', marginBottom: '8px' }}>
                ${forecast.predictedRevenue.toLocaleString()}
              </div>
              <div style={{ 
                fontSize: '12px', 
                color: 'var(--color-fg-muted)',
                marginBottom: '12px'
              }}>
                Уверенность: {forecast.confidence}%
              </div>
              <div style={{
                fontSize: '13px',
                lineHeight: 1.5,
                color: 'var(--color-fg)'
              }}>
                {forecast.recommendation}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Forecast Chart */}
      <div className="card-hover" style={{
        background: 'var(--color-surface)',
        border: '1px solid var(--color-border)',
        borderRadius: '12px',
        padding: '24px',
        marginBottom: '24px'
      }}>
        <h2 className="font-display" style={{ fontStyle: 'italic', fontWeight: 500, fontSize: '20px', margin: '0 0 20px' }}>
          📈 Визуализация прогноза
        </h2>
        <div style={{ height: '300px' }}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={forecastChartData}>
              <XAxis dataKey="month" stroke="#a995a6" fontSize={12} />
              <YAxis stroke="#a995a6" fontSize={12} />
              <Tooltip 
                contentStyle={{
                  background: 'var(--color-surface2)',
                  border: '1px solid var(--color-border)',
                  borderRadius: '8px',
                  color: 'var(--color-fg)'
                }}
                formatter={(value: number, name: string) => [
                  name === 'predicted' ? `$${value.toLocaleString()}` : `${value}%`,
                  name === 'predicted' ? 'Прогноз' : 'Уверенность'
                ]}
              />
              <Bar dataKey="predicted" name="predicted" radius={[8, 8, 0, 0]}>
                {forecastChartData.map((entry, index) => (
                  <Cell 
                    key={`cell-${index}`} 
                    fill={
                      entry.confidence >= 70 ? '#c9a24b' :
                      entry.confidence >= 50 ? '#c7577b' : '#a995a6'
                    }
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div style={{ 
          display: 'flex', 
          justifyContent: 'center', 
          gap: '24px', 
          marginTop: '16px',
          fontSize: '13px'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <div style={{ width: '16px', height: '16px', borderRadius: '4px', background: '#c9a24b' }} />
            <span style={{ color: 'var(--color-fg-muted)' }}>Высокая уверенность (70%+)</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <div style={{ width: '16px', height: '16px', borderRadius: '4px', background: '#c7577b' }} />
            <span style={{ color: 'var(--color-fg-muted)' }}>Средняя уверенность (50-70%)</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <div style={{ width: '16px', height: '16px', borderRadius: '4px', background: '#a995a6' }} />
            <span style={{ color: 'var(--color-fg-muted)' }}>Низкая уверенность (&lt;50%)</span>
          </div>
        </div>
      </div>

      {/* Seasonal Patterns */}
      <div className="card-hover" style={{
        background: 'var(--color-surface)',
        border: '1px solid var(--color-border)',
        borderRadius: '12px',
        padding: '24px'
      }}>
        <h2 className="font-display" style={{ fontStyle: 'italic', fontWeight: 500, fontSize: '20px', margin: '0 0 20px' }}>
          📊 Сезонные паттерны
        </h2>
        <div style={{ height: '300px', marginBottom: '20px' }}>
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={patternChartData}>
              <XAxis dataKey="month" stroke="#a995a6" fontSize={12} />
              <YAxis stroke="#a995a6" fontSize={12} />
              <Tooltip 
                contentStyle={{
                  background: 'var(--color-surface2)',
                  border: '1px solid var(--color-border)',
                  borderRadius: '8px',
                  color: 'var(--color-fg)'
                }}
                formatter={(value: number, name: string) => [
                  name === 'revenue' ? `$${value.toLocaleString()}` : `${value}%`,
                  name === 'revenue' ? 'Средний доход' : 'Стабильность'
                ]}
              />
              <Line 
                type="monotone" 
                dataKey="revenue" 
                stroke="#c9a24b" 
                strokeWidth={3}
                dot={{ fill: '#c9a24b', r: 5 }}
                name="revenue"
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', 
          gap: '12px' 
        }}>
          {patterns.map((pattern, index) => (
            <div key={index} style={{
              background: 'var(--color-surface2)',
              padding: '12px',
              borderRadius: '8px',
              textAlign: 'center'
            }}>
              <div style={{ fontSize: '14px', fontWeight: 600, marginBottom: '4px' }}>
                {monthNames[pattern.month - 1]}
              </div>
              <div style={{ fontSize: '18px', fontWeight: 700, color: 'var(--color-gold)', marginBottom: '4px' }}>
                ${pattern.avgRevenue.toLocaleString()}
              </div>
              <div style={{ fontSize: '12px', color: 'var(--color-fg-muted)' }}>
                {pattern.trend === 'up' && '📈 Рост'}
                {pattern.trend === 'down' && '📉 Спад'}
                {pattern.trend === 'stable' && '➡️ Стабильно'}
              </div>
              <div style={{ 
                fontSize: '11px', 
                color: 'var(--color-fg-muted)',
                marginTop: '4px'
              }}>
                Стабильность: {pattern.strength}%
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
