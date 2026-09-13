import { useState, useEffect, useRef } from 'react';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell } from 'recharts';
import { RevenueRecord, parseRevenueCSV, saveRevenueData, loadRevenueData, calculateRevenueStats } from '../utils/revenue';

export default function RevenuePanel() {
  const [records, setRecords] = useState<RevenueRecord[]>([]);
  const [toast, setToast] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setRecords(loadRevenueData());
  }, []);

  const stats = calculateRevenueStats(records);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(''), 2000);
  };

  const handleImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Подтверждение, если уже есть данные
    if (records.length > 0) {
      const confirmed = confirm(
        `У вас уже есть ${records.length} записей о доходах.\n\n` +
        `Импорт нового файла заменит все текущие данные.\n\n` +
        `Продолжить?`
      );
      
      if (!confirmed) {
        // Сбросить input, чтобы можно было выбрать тот же файл снова
        if (fileInputRef.current) {
          fileInputRef.current.value = '';
        }
        return;
      }
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const csvText = event.target?.result as string;
        const parsed = parseRevenueCSV(csvText);
        
        if (parsed.length === 0) {
          showToast('❌ Не удалось распознать данные. Проверьте формат CSV.');
          return;
        }

        setRecords(parsed);
        saveRevenueData(parsed);
        showToast(`✅ Импортировано ${parsed.length} записей`);
      } catch (error) {
        console.error('Import error:', error);
        showToast('❌ Ошибка при импорте файла');
      }
    };
    
    reader.onerror = () => {
      showToast('❌ Ошибка чтения файла');
    };
    
    reader.readAsText(file);
    
    // Reset input
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleExport = () => {
    if (records.length === 0) {
      showToast('❌ Нет данных для экспорта');
      return;
    }

    const headers = ['Date', 'mfc', 'camsoda', 'chaturbate', 'stripchat', 'total', 'salary', 'paid', 'owed'];
    const csvContent = [
      headers.join(','),
      ...records.map(r => [
        r.date,
        r.mfc,
        r.camsoda,
        r.chaturbate,
        r.stripchat,
        r.total,
        r.salary,
        r.paid,
        r.owed
      ].join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `revenue_${new Date().toISOString().split('T')[0]}.csv`;
    link.click();
    
    showToast('✅ Экспортировано');
  };

  const handleClear = () => {
    if (records.length === 0) {
      showToast('ℹ️ Данные уже пусты');
      return;
    }

    const confirmed = confirm(
      `Вы уверены, что хотите удалить все данные о доходах?\n\n` +
      `Будет удалено ${records.length} записей.\n\n` +
      `Это действие нельзя отменить!`
    );
    
    if (confirmed) {
      setRecords([]);
      saveRevenueData([]);
      showToast('✅ Все данные о доходах удалены');
    }
  };

  // Chart data
  const chartData = records.map(r => ({
    date: r.date.split('.').slice(0, 2).join('.'),
    total: r.total,
    mfc: r.mfc,
    camsoda: r.camsoda,
    chaturbate: r.chaturbate,
    stripchat: r.stripchat,
  }));

  const platformData = [
    { name: 'MFC', value: stats.byPlatform.mfc },
    { name: 'CamSoda', value: stats.byPlatform.camsoda },
    { name: 'Chaturbate', value: stats.byPlatform.chaturbate },
    { name: 'Stripchat', value: stats.byPlatform.stripchat },
  ].filter(p => p.value > 0);

  const COLORS = ['#c7577b', '#c9a24b', '#7d3a52', '#a995a6'];

  const tooltipStyle = {
    background: 'var(--color-surface2)',
    border: '1px solid var(--color-border)',
    borderRadius: '8px',
    color: 'var(--color-fg)',
  };

  if (records.length === 0) {
    return (
      <div>
        <div className="card-hover" style={{
          background: 'var(--color-surface)',
          border: '1px solid var(--color-border)',
          borderRadius: '12px',
          padding: '48px 24px',
          textAlign: 'center'
        }}>
          <div style={{ fontSize: '48px', marginBottom: '16px' }}>💰</div>
          <div className="font-display" style={{ fontSize: '22px', fontWeight: 500, marginBottom: '12px' }}>
            Нет данных о доходах
          </div>
          <div style={{ fontSize: '14px', color: 'var(--color-fg-muted)', marginBottom: '24px' }}>
            Импортируй CSV файл с данными по площадкам
          </div>
          
          {/* Пример формата */}
          <div style={{
            background: 'var(--color-surface2)',
            border: '1px solid var(--color-border)',
            borderRadius: '8px',
            padding: '16px',
            marginBottom: '24px',
            textAlign: 'left',
            maxWidth: '600px',
            margin: '0 auto 24px'
          }}>
            <div style={{ fontSize: '12px', color: 'var(--color-fg-muted)', marginBottom: '8px', fontWeight: 600 }}>
              📋 Пример формата CSV:
            </div>
            <code style={{
              display: 'block',
              fontSize: '12px',
              color: 'var(--color-fg)',
              lineHeight: 1.6,
              fontFamily: 'monospace',
              whiteSpace: 'pre'
            }}>
{`Date,mfc,camsoda,chaturbate,stripchat,total,salary,paid,owed
01.09.2026,48,13,31,141,233,1487,120,1367
02.09.2026,6,10,133,83,232,,,,`}
            </code>
          </div>
          
          <button
            onClick={() => fileInputRef.current?.click()}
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
            📂 Импортировать CSV
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept=".csv"
            onChange={handleImport}
            style={{ display: 'none' }}
          />
        </div>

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
            ${stats.totalRevenue}
          </div>
          <div style={{ fontSize: '12px', color: 'var(--color-fg-muted)', marginTop: '4px' }}>
            {stats.workingDays} рабочих дней
          </div>
        </div>

        <div className="card-hover stat-card" style={{
          background: 'var(--color-surface)',
          border: '1px solid var(--color-border)',
          borderRadius: '12px',
          padding: '20px',
        }}>
          <div style={{ fontSize: '12px', color: 'var(--color-fg-muted)', marginBottom: '8px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            Средний за день
          </div>
          <div className="count-up" style={{ fontSize: '32px', fontWeight: 700, color: 'var(--color-accent)', fontFamily: 'Fraunces, serif' }}>
            ${stats.avgPerDay.toFixed(0)}
          </div>
          <div style={{ fontSize: '12px', color: 'var(--color-fg-muted)', marginTop: '4px' }}>
            per working day
          </div>
        </div>

        <div className="card-hover stat-card" style={{
          background: 'var(--color-surface)',
          border: '1px solid var(--color-border)',
          borderRadius: '12px',
          padding: '20px',
        }}>
          <div style={{ fontSize: '12px', color: 'var(--color-fg-muted)', marginBottom: '8px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            Лучший день
          </div>
          <div className="count-up" style={{ fontSize: '32px', fontWeight: 700, color: 'var(--color-gold)', fontFamily: 'Fraunces, serif' }}>
            ${stats.bestDay?.total || 0}
          </div>
          <div style={{ fontSize: '12px', color: 'var(--color-fg-muted)', marginTop: '4px' }}>
            {stats.bestDay?.date || '-'}
          </div>
        </div>

        <div className="card-hover stat-card" style={{
          background: 'var(--color-surface)',
          border: '1px solid var(--color-border)',
          borderRadius: '12px',
          padding: '20px',
        }}>
          <div style={{ fontSize: '12px', color: 'var(--color-fg-muted)', marginBottom: '8px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            ЗП / Выплачено / Долг
          </div>
          <div style={{ fontSize: '20px', fontWeight: 700, color: 'var(--color-fg)', fontFamily: 'Fraunces, serif' }}>
            ${stats.totalSalary} / ${stats.totalPaid}
          </div>
          <div style={{ fontSize: '14px', color: stats.totalOwed > 0 ? 'var(--color-accent)' : 'var(--color-fg-muted)', marginTop: '4px' }}>
            Долг: ${stats.totalOwed}
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="card-hover" style={{
        background: 'var(--color-surface)',
        border: '1px solid var(--color-border)',
        borderRadius: '12px',
        padding: '20px',
        marginBottom: '24px',
      }}>
        {/* Информация о текущих данных */}
        <div style={{
          background: 'var(--color-surface2)',
          padding: '12px 16px',
          borderRadius: '8px',
          marginBottom: '16px',
          fontSize: '13px',
          color: 'var(--color-fg-muted)',
          display: 'flex',
          alignItems: 'center',
          gap: '8px'
        }}>
          <span>📊</span>
          <span>
            Загружено записей: <strong style={{ color: 'var(--color-fg)' }}>{records.length}</strong>
            {records.length > 0 && (
              <>
                {' '}| Период: <strong style={{ color: 'var(--color-fg)' }}>{records[0]?.date}</strong> — <strong style={{ color: 'var(--color-fg)' }}>{records[records.length - 1]?.date}</strong>
              </>
            )}
          </span>
        </div>

        {/* Кнопки действий */}
        <div style={{
          display: 'flex',
          gap: '12px',
          flexWrap: 'wrap',
          alignItems: 'center'
        }}>
          <button
            onClick={() => fileInputRef.current?.click()}
            style={{
              background: 'linear-gradient(135deg, var(--color-accent) 0%, var(--color-accent-dim) 100%)',
              color: '#fff',
              border: 'none',
              padding: '10px 20px',
              borderRadius: '8px',
              fontSize: '14px',
              fontWeight: 600,
              cursor: 'pointer',
            }}
          >
            📂 {records.length > 0 ? 'Загрузить новый CSV' : 'Импортировать CSV'}
          </button>
          <button
            onClick={handleExport}
            style={{
              background: 'transparent',
              border: '1px solid var(--color-border)',
              color: 'var(--color-fg)',
              padding: '10px 20px',
              borderRadius: '8px',
              fontSize: '14px',
              cursor: 'pointer',
            }}
          >
            📤 Экспорт
          </button>
          
          {records.length > 0 && (
            <>
              <div style={{
                width: '1px',
                height: '24px',
                background: 'var(--color-border)',
                margin: '0 8px'
              }} />
              <button
                onClick={handleClear}
                style={{
                  background: 'transparent',
                  border: '1px solid var(--color-accent)',
                  color: 'var(--color-accent)',
                  padding: '10px 20px',
                  borderRadius: '8px',
                  fontSize: '14px',
                  cursor: 'pointer',
                }}
              >
                🗑️ Очистить все данные
              </button>
            </>
          )}
        </div>
        
        <input
          ref={fileInputRef}
          type="file"
          accept=".csv"
          onChange={handleImport}
          style={{ display: 'none' }}
        />
      </div>

      {/* Revenue Chart */}
      <div className="card-hover" style={{
        background: 'var(--color-surface)',
        border: '1px solid var(--color-border)',
        borderRadius: '12px',
        padding: '24px',
        marginBottom: '20px'
      }}>
        <h2 className="font-display" style={{ fontStyle: 'italic', fontWeight: 500, fontSize: '20px', margin: '0 0 20px' }}>
          📈 Доход по дням
        </h2>
        <div style={{ height: '300px' }}>
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData}>
              <XAxis dataKey="date" stroke="#a995a6" fontSize={11} angle={-45} textAnchor="end" height={60} />
              <YAxis stroke="#a995a6" fontSize={12} />
              <Tooltip contentStyle={tooltipStyle} />
              <Line type="monotone" dataKey="total" stroke="#c9a24b" strokeWidth={3} dot={{ fill: '#c9a24b', r: 4 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Platform Breakdown */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '20px' }}>
        <div className="card-hover" style={{
          background: 'var(--color-surface)',
          border: '1px solid var(--color-border)',
          borderRadius: '12px',
          padding: '24px'
        }}>
          <h2 className="font-display" style={{ fontStyle: 'italic', fontWeight: 500, fontSize: '20px', margin: '0 0 20px' }}>
            🎯 По площадкам
          </h2>
          <div style={{ height: '250px' }}>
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
                <Tooltip contentStyle={tooltipStyle} formatter={(value: number) => [`$${value}`, '']} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', marginTop: '12px' }}>
            {platformData.map((item, i) => (
              <div key={item.name} style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '13px' }}>
                <div style={{ width: '12px', height: '12px', borderRadius: '3px', background: COLORS[i % COLORS.length] }} />
                <span style={{ color: 'var(--color-fg-muted)' }}>{item.name}: ${item.value}</span>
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
            📊 Сравнение площадок
          </h2>
          <div style={{ height: '250px' }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={[
                { name: 'MFC', value: stats.byPlatform.mfc },
                { name: 'CamSoda', value: stats.byPlatform.camsoda },
                { name: 'Chaturbate', value: stats.byPlatform.chaturbate },
                { name: 'Stripchat', value: stats.byPlatform.stripchat },
              ]}>
                <XAxis dataKey="name" stroke="#a995a6" fontSize={12} />
                <YAxis stroke="#a995a6" fontSize={12} />
                <Tooltip contentStyle={tooltipStyle} formatter={(value: number) => [`$${value}`, '']} />
                <Bar dataKey="value" fill="#c7577b" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Platform Details */}
      <div className="card-hover" style={{
        background: 'var(--color-surface)',
        border: '1px solid var(--color-border)',
        borderRadius: '12px',
        padding: '24px'
      }}>
        <h2 className="font-display" style={{ fontStyle: 'italic', fontWeight: 500, fontSize: '20px', margin: '0 0 20px' }}>
          💎 Детали по площадкам
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px' }}>
          {[
            { name: 'MFC', value: stats.byPlatform.mfc, color: '#c7577b' },
            { name: 'CamSoda', value: stats.byPlatform.camsoda, color: '#c9a24b' },
            { name: 'Chaturbate', value: stats.byPlatform.chaturbate, color: '#7d3a52' },
            { name: 'Stripchat', value: stats.byPlatform.stripchat, color: '#a995a6' },
          ].map(platform => {
            const percentage = stats.totalRevenue > 0 ? (platform.value / stats.totalRevenue) * 100 : 0;
            return (
              <div key={platform.name} style={{
                background: 'var(--color-surface2)',
                padding: '16px',
                borderRadius: '10px',
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                  <span style={{ fontSize: '14px', fontWeight: 600 }}>{platform.name}</span>
                  <span style={{ fontSize: '12px', color: 'var(--color-fg-muted)' }}>{percentage.toFixed(1)}%</span>
                </div>
                <div style={{ fontSize: '24px', fontWeight: 700, color: platform.color, marginBottom: '8px' }}>
                  ${platform.value}
                </div>
                <div style={{
                  background: 'rgba(255,255,255,0.1)',
                  height: '6px',
                  borderRadius: '3px',
                  overflow: 'hidden'
                }}>
                  <div style={{
                    background: platform.color,
                    width: `${percentage}%`,
                    height: '100%',
                    transition: 'width 0.3s ease'
                  }} />
                </div>
              </div>
            );
          })}
        </div>
      </div>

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
