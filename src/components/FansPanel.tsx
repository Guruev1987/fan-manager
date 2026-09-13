import { useState, useEffect } from 'react';
import { generateFanMessage } from '../utils/generator';
import { copyToClipboard } from '../utils/clipboard';
import { addToHistory } from '../utils/history';

interface Fan {
  id: string;
  name: string;
  platform: string;
  lastAmount: number;
  lastDate: string;
  total: number;
  note: string;
  tags: string[];
}

function loadFansFromStorage(): Fan[] {
  try {
    const data = localStorage.getItem('fans');
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}

function saveFansToStorage(fans: Fan[]) {
  localStorage.setItem('fans', JSON.stringify(fans));
}

function daysSince(dateStr: string): number | null {
  if (!dateStr) return null;
  const d1 = new Date(dateStr);
  const d2 = new Date();
  return Math.floor((d2.getTime() - d1.getTime()) / 86400000);
}

const inputStyle: React.CSSProperties = {
  width: '100%',
  background: 'var(--color-surface2)',
  border: '1px solid var(--color-border)',
  color: 'var(--color-fg)',
  padding: '10px 12px',
  borderRadius: '8px',
  fontSize: '14px',
  marginBottom: '14px',
  fontFamily: 'Inter, sans-serif',
};

const labelStyle: React.CSSProperties = {
  display: 'block',
  fontSize: '13px',
  color: 'var(--color-fg-muted)',
  marginBottom: '6px',
};

const btnPrimaryStyle: React.CSSProperties = {
  background: 'var(--color-accent)',
  color: '#fff',
  border: 'none',
  padding: '11px 20px',
  borderRadius: '8px',
  fontSize: '14px',
  fontWeight: 500,
  cursor: 'pointer',
  fontFamily: 'Inter, sans-serif',
};

const btnSmallStyle: React.CSSProperties = {
  background: 'var(--color-accent)',
  color: '#fff',
  border: 'none',
  padding: '7px 12px',
  borderRadius: '8px',
  fontSize: '13px',
  cursor: 'pointer',
  fontFamily: 'Inter, sans-serif',
};

const btnSecondarySmallStyle: React.CSSProperties = {
  background: 'transparent',
  border: '1px solid var(--color-border)',
  color: 'var(--color-fg)',
  padding: '7px 12px',
  borderRadius: '8px',
  fontSize: '13px',
  cursor: 'pointer',
  fontFamily: 'Inter, sans-serif',
};

const availableTags = ['VIP', 'Новый', 'Постоянный', 'Проблемный', 'Щедрый', 'Общительный'];

export default function FansPanel() {
  const [fans, setFans] = useState<Fan[]>(loadFansFromStorage);
  const [toast, setToast] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [filterPriority, setFilterPriority] = useState(false);

  const [fName, setFName] = useState('');
  const [fPlatform, setFPlatform] = useState('MFC');
  const [fLastAmount, setFLastAmount] = useState('');
  const [fLastDate, setFLastDate] = useState('');
  const [fTotal, setFTotal] = useState('');
  const [fNote, setFNote] = useState('');
  const [fTags, setFTags] = useState<string[]>([]);

  const [drafts, setDrafts] = useState<Record<string, string>>({});

  function showToast(msg: string) {
    setToast(msg);
    setTimeout(() => setToast(''), 1800);
  }

  useEffect(() => {
    saveFansToStorage(fans);
  }, [fans]);

  function handleAddFan() {
    if (!fName.trim()) {
      showToast('Укажи имя');
      return;
    }
    const fan: Fan = {
      id: Date.now().toString(),
      name: fName.trim(),
      platform: fPlatform,
      lastAmount: parseFloat(fLastAmount) || 0,
      lastDate: fLastDate,
      total: parseFloat(fTotal) || 0,
      note: fNote.trim(),
      tags: fTags,
    };
    setFans(prev => [...prev, fan]);
    setFName('');
    setFLastAmount('');
    setFLastDate('');
    setFTotal('');
    setFNote('');
    setFTags([]);
    showToast('Добавлено');
  }

  function handleDeleteFan(id: string) {
    setFans(prev => prev.filter(f => f.id !== id));
  }

  function handleGenerateDraft(fan: Fan) {
    const ds = daysSince(fan.lastDate);
    const message = generateFanMessage(fan.name, fan.platform, fan.total, ds, fan.note);
    setDrafts(prev => ({ ...prev, [fan.id]: message }));
    addToHistory('fan', message, `${fan.name} · ${fan.platform} · $${fan.total}`);
  }

  function toggleTag(tag: string) {
    setFTags(prev => prev.includes(tag) ? prev.filter(t => t !== tag) : [...prev, tag]);
  }

  function toggleFilterTag(tag: string) {
    setSelectedTags(prev => prev.includes(tag) ? prev.filter(t => t !== tag) : [...prev, tag]);
  }

  function exportToCSV() {
    const headers = ['Имя', 'Площадка', 'Последние чаевые', 'Дата', 'Всего', 'Заметка', 'Теги'];
    const rows = fans.map(f => [
      f.name,
      f.platform,
      f.lastAmount,
      f.lastDate,
      f.total,
      f.note,
      f.tags.join('; '),
    ]);
    
    const csv = [headers, ...rows].map(row => row.map(cell => `"${cell}"`).join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'fans.csv';
    a.click();
    URL.revokeObjectURL(url);
    showToast('Экспортировано');
  }

  // Notifications for inactive fans
  const inactiveAlerts = fans.filter(f => {
    const ds = daysSince(f.lastDate);
    return ds !== null && ds >= 14;
  });

  // Filter and search
  const filteredFans = fans.filter(fan => {
    const matchesSearch = searchQuery === '' || 
      fan.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      fan.platform.toLowerCase().includes(searchQuery.toLowerCase()) ||
      fan.note.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesTags = selectedTags.length === 0 || 
      selectedTags.every(tag => fan.tags.includes(tag));
    
    const matchesPriority = !filterPriority || (() => {
      const ds = daysSince(fan.lastDate);
      const medianTotal = fans.length > 0 ? [...fans].sort((a, b) => a.total - b.total)[Math.floor(fans.length / 2)].total : 0;
      return ds !== null && ds >= 7 && fan.total >= medianTotal;
    })();

    return matchesSearch && matchesTags && matchesPriority;
  });

  const withDays = filteredFans.map(f => ({ ...f, ds: daysSince(f.lastDate) }));
  const medianTotal = fans.length > 0 ? [...fans].sort((a, b) => a.total - b.total)[Math.floor(fans.length / 2)].total : 0;
  const priorityCount = withDays.filter(f => f.ds !== null && f.ds >= 7 && f.total >= medianTotal).length;

  const sorted = [...withDays].sort((a, b) => {
    const pa = (a.ds || 0) >= 7 && a.total >= medianTotal ? 1 : 0;
    const pb = (b.ds || 0) >= 7 && b.total >= medianTotal ? 1 : 0;
    if (pa !== pb) return pb - pa;
    return (b.ds || 0) - (a.ds || 0);
  });

  return (
    <div className="relative">
      {/* Alerts */}
      {inactiveAlerts.length > 0 && (
        <div style={{
          background: 'rgba(201,162,75,0.1)',
          border: '1px solid var(--color-gold)',
          borderRadius: '10px',
          padding: '16px',
          marginBottom: '16px',
        }}>
          <div style={{ fontSize: '14px', fontWeight: 600, marginBottom: '8px', color: 'var(--color-gold)' }}>
            ⚠️ {inactiveAlerts.length} фанат(ов) не заходили больше 14 дней
          </div>
          <div style={{ fontSize: '13px', color: 'var(--color-fg-muted)' }}>
            {inactiveAlerts.slice(0, 3).map(f => f.name).join(', ')}{inactiveAlerts.length > 3 ? '...' : ''}
          </div>
        </div>
      )}

      {/* Summary */}
      <div style={{ background: 'var(--color-surface)', border: '1px solid var(--color-border)', borderRadius: '10px', padding: '20px', marginBottom: '16px' }}>
        <div style={{ display: 'flex', gap: '24px', marginBottom: '18px', flexWrap: 'wrap' }}>
          <div>
            <span className="font-display" style={{ fontSize: '26px', color: 'var(--color-gold)' }}>{fans.length}</span>
            <div style={{ fontSize: '12px', color: 'var(--color-fg-muted)' }}>фанатов в списке</div>
          </div>
          <div>
            <span className="font-display" style={{ fontSize: '26px', color: 'var(--color-gold)' }}>{priorityCount}</span>
            <div style={{ fontSize: '12px', color: 'var(--color-fg-muted)' }}>требуют внимания</div>
          </div>
        </div>

        {/* Search and Filters */}
        <div style={{ marginBottom: '16px' }}>
          <input
            type="text"
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            placeholder="Поиск по имени, площадке, заметкам..."
            style={{ ...inputStyle, marginBottom: '12px' }}
          />
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '12px' }}>
            {availableTags.map(tag => (
              <button
                key={tag}
                onClick={() => toggleFilterTag(tag)}
                style={{
                  padding: '6px 12px',
                  borderRadius: '6px',
                  fontSize: '12px',
                  cursor: 'pointer',
                  border: selectedTags.includes(tag) ? '1px solid var(--color-accent)' : '1px solid var(--color-border)',
                  color: selectedTags.includes(tag) ? 'var(--color-fg)' : 'var(--color-fg-muted)',
                  background: selectedTags.includes(tag) ? 'rgba(199,87,123,0.14)' : 'var(--color-surface2)',
                }}
              >
                {tag}
              </button>
            ))}
          </div>
          <button
            onClick={() => setFilterPriority(!filterPriority)}
            style={{
              padding: '8px 14px',
              borderRadius: '6px',
              fontSize: '13px',
              cursor: 'pointer',
              border: filterPriority ? '1px solid var(--color-gold)' : '1px solid var(--color-border)',
              color: filterPriority ? 'var(--color-gold)' : 'var(--color-fg-muted)',
              background: filterPriority ? 'rgba(201,162,75,0.14)' : 'var(--color-surface2)',
              marginRight: '8px',
            }}
          >
            Только приоритетные
          </button>
          <button
            onClick={exportToCSV}
            style={btnSecondarySmallStyle}
          >
            Экспорт CSV
          </button>
        </div>

        <h2 className="font-display" style={{ fontStyle: 'italic', fontWeight: 500, fontSize: '19px', margin: '0 0 14px' }}>
          Добавить фаната
        </h2>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0 16px' }}>
          <div>
            <label style={labelStyle}>Имя / ник</label>
            <input type="text" value={fName} onChange={e => setFName(e.target.value)} style={inputStyle} />
          </div>
          <div>
            <label style={labelStyle}>Площадка</label>
            <select value={fPlatform} onChange={e => setFPlatform(e.target.value)} style={inputStyle}>
              <option>MFC</option>
              <option>CamSoda</option>
              <option>Chaturbate</option>
              <option>Stripchat</option>
              <option>Другое</option>
            </select>
          </div>
          <div>
            <label style={labelStyle}>Последние чаевые ($)</label>
            <input type="number" min="0" value={fLastAmount} onChange={e => setFLastAmount(e.target.value)} style={inputStyle} />
          </div>
          <div>
            <label style={labelStyle}>Дата последних чаевых</label>
            <input type="date" value={fLastDate} onChange={e => setFLastDate(e.target.value)} style={inputStyle} />
          </div>
          <div>
            <label style={labelStyle}>Всего потрачено ($)</label>
            <input type="number" min="0" value={fTotal} onChange={e => setFTotal(e.target.value)} style={inputStyle} />
          </div>
          <div>
            <label style={labelStyle}>Заметка (необязательно)</label>
            <input type="text" value={fNote} onChange={e => setFNote(e.target.value)} placeholder="предпочтения, стиль общения..." style={inputStyle} />
          </div>
        </div>

        <div style={{ marginBottom: '14px' }}>
          <label style={labelStyle}>Теги</label>
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            {availableTags.map(tag => (
              <button
                key={tag}
                onClick={() => toggleTag(tag)}
                style={{
                  padding: '6px 12px',
                  borderRadius: '6px',
                  fontSize: '12px',
                  cursor: 'pointer',
                  border: fTags.includes(tag) ? '1px solid var(--color-accent)' : '1px solid var(--color-border)',
                  color: fTags.includes(tag) ? 'var(--color-fg)' : 'var(--color-fg-muted)',
                  background: fTags.includes(tag) ? 'rgba(199,87,123,0.14)' : 'var(--color-surface2)',
                }}
              >
                {tag}
              </button>
            ))}
          </div>
        </div>

        <button onClick={handleAddFan} style={btnPrimaryStyle}>Добавить</button>
      </div>

      {/* Fans list */}
      {sorted.length === 0 ? (
        <div style={{ background: 'var(--color-surface)', border: '1px solid var(--color-border)', borderRadius: '10px', padding: '20px' }}>
          <div style={{ textAlign: 'center', padding: '40px 20px', color: 'var(--color-fg-muted)', fontSize: '14px' }}>
            <strong style={{ display: 'block', color: 'var(--color-fg)', fontFamily: 'Fraunces, serif', fontSize: '18px', fontWeight: 500, marginBottom: '6px' }}>
              {fans.length === 0 ? 'Список пуст' : 'Ничего не найдено'}
            </strong>
            {fans.length === 0 ? 'Добавь первого фаната выше' : 'Попробуй изменить фильтры'}
          </div>
        </div>
      ) : (
        <div>
          {sorted.map(f => {
            const isPriority = f.ds !== null && f.ds >= 7 && f.total >= medianTotal;
            const draft = drafts[f.id];
            return (
              <div
                key={f.id}
                style={{
                  background: 'var(--color-surface)',
                  border: '1px solid var(--color-border)',
                  borderLeft: `3px solid ${isPriority ? 'var(--color-gold)' : 'var(--color-border)'}`,
                  borderRadius: '8px',
                  padding: '16px',
                  marginBottom: '10px',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', flexWrap: 'wrap', gap: '8px' }}>
                  <span style={{ fontWeight: 600, fontSize: '15px' }}>{f.name}</span>
                  <span style={{ fontSize: '13px', color: 'var(--color-fg-muted)' }}>{f.platform} · всего ${f.total}</span>
                </div>
                <div style={{ fontSize: '13px', color: isPriority ? 'var(--color-gold)' : undefined }}>
                  {f.ds !== null ? `${f.ds} дн. с последних чаевых ($${f.lastAmount})` : 'дата не указана'}
                </div>
                {f.note && (
                  <div style={{ fontSize: '13px', color: 'var(--color-fg-muted)', marginTop: '4px' }}>{f.note}</div>
                )}
                {f.tags.length > 0 && (
                  <div style={{ display: 'flex', gap: '6px', marginTop: '6px', flexWrap: 'wrap' }}>
                    {f.tags.map(tag => (
                      <span key={tag} style={{
                        fontSize: '11px',
                        padding: '2px 8px',
                        borderRadius: '4px',
                        background: 'var(--color-accent)',
                        color: '#fff',
                      }}>
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
                <div style={{ marginTop: '10px', display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                  <button onClick={() => handleGenerateDraft(f)} style={btnSmallStyle}>Черновик сообщения</button>
                  <button onClick={() => handleDeleteFan(f.id)} style={btnSecondarySmallStyle}>Удалить</button>
                </div>
                {draft && (
                  <div style={{
                    marginTop: '12px',
                    background: 'var(--color-surface2)',
                    border: '1px solid var(--color-border)',
                    borderRadius: '8px',
                    padding: '12px 14px',
                    fontSize: '14px',
                    lineHeight: 1.5,
                    whiteSpace: 'pre-line',
                  }}>
                    {draft}
                    <button onClick={() => copyToClipboard(draft).then(() => showToast('Скопировано'))} style={{ ...btnSecondarySmallStyle, marginTop: '8px', display: 'block' }}>
                      Копировать
                    </button>
                  </div>
                )}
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
