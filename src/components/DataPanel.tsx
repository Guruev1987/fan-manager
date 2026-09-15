import { useState, useRef } from 'react';
import { exportToCSV, exportAllData, importAllData } from '../utils/csv';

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

interface HistoryItem {
  id: string;
  timestamp: number;
  type: 'today' | 'fan' | 'break';
  content: string;
  context?: string;
  favorite: boolean;
}

export default function DataPanel() {
  const [toast, setToast] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const fans: Fan[] = JSON.parse(localStorage.getItem('fans') || '[]');
  const history: HistoryItem[] = JSON.parse(localStorage.getItem('generationHistory') || '[]');
  const scheduledPosts = JSON.parse(localStorage.getItem('scheduledPosts') || '[]');

  function showToast(msg: string) {
    setToast(msg);
    setTimeout(() => setToast(''), 1800);
  }

  function handleExportFans() {
    if (fans.length === 0) {
      showToast('Нет фанатов для экспорта');
      return;
    }

    const exportData = fans.map(fan => ({
      name: fan.name,
      platform: fan.platform,
      lastAmount: fan.lastAmount,
      lastDate: fan.lastDate,
      total: fan.total,
      note: fan.note,
      tags: fan.tags.join('; ')
    }));

    exportToCSV(exportData, 'fans');
    showToast('Фанаты экспортированы');
  }

  function handleExportHistory() {
    if (history.length === 0) {
      showToast('Нет истории для экспорта');
      return;
    }

    const exportData = history.map(item => ({
      date: new Date(item.timestamp).toISOString(),
      type: item.type,
      content: item.content,
      context: item.context || '',
      favorite: item.favorite ? 'Да' : 'Нет'
    }));

    exportToCSV(exportData, 'history');
    showToast('История экспортирована');
  }

  function handleExportScheduled() {
    if (scheduledPosts.length === 0) {
      showToast('Нет запланированных постов');
      return;
    }

    const exportData = scheduledPosts.map((post: any) => ({
      date: post.date,
      time: post.time,
      mode: post.mode,
      platform: post.platform || '',
      theme: post.theme || '',
      content: post.content
    }));

    exportToCSV(exportData, 'scheduled_posts');
    showToast('Запланированные посты экспортированы');
  }

  function handleExportAll() {
    exportAllData();
    showToast('Все данные экспортированы');
  }

  function handleImportClick() {
    fileInputRef.current?.click();
  }

  async function handleImportFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      await importAllData(file);
      showToast('Данные успешно импортированы');
      setTimeout(() => window.location.reload(), 1500);
    } catch (error) {
      showToast('Ошибка импорта данных');
    }

    // Reset file input
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  }

  return (
    <div className="relative">
      <div className="card-hover" style={{
        background: 'var(--color-surface)',
        border: '1px solid var(--color-border)',
        borderRadius: '12px',
        padding: '24px',
        marginBottom: '20px'
      }}>
        <h2 className="font-display" style={{
          fontStyle: 'italic',
          fontWeight: 500,
          fontSize: '20px',
          margin: '0 0 20px'
        }}>
          📊 Статистика данных
        </h2>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
          gap: '16px'
        }}>
          <div style={{
            background: 'var(--color-surface2)',
            padding: '16px',
            borderRadius: '8px',
            textAlign: 'center'
          }}>
            <div style={{ fontSize: '32px', fontWeight: 700, color: 'var(--color-accent)' }}>
              {fans.length}
            </div>
            <div style={{ fontSize: '14px', color: 'var(--color-fg-muted)' }}>
              Фанатов
            </div>
          </div>

          <div style={{
            background: 'var(--color-surface2)',
            padding: '16px',
            borderRadius: '8px',
            textAlign: 'center'
          }}>
            <div style={{ fontSize: '32px', fontWeight: 700, color: 'var(--color-accent)' }}>
              {history.length}
            </div>
            <div style={{ fontSize: '14px', color: 'var(--color-fg-muted)' }}>
              Записей в истории
            </div>
          </div>

          <div style={{
            background: 'var(--color-surface2)',
            padding: '16px',
            borderRadius: '8px',
            textAlign: 'center'
          }}>
            <div style={{ fontSize: '32px', fontWeight: 700, color: 'var(--color-accent)' }}>
              {scheduledPosts.length}
            </div>
            <div style={{ fontSize: '14px', color: 'var(--color-fg-muted)' }}>
              Запланированных постов
            </div>
          </div>
        </div>
      </div>

      <div className="card-hover" style={{
        background: 'var(--color-surface)',
        border: '1px solid var(--color-border)',
        borderRadius: '12px',
        padding: '24px',
        marginBottom: '20px'
      }}>
        <h2 className="font-display" style={{
          fontStyle: 'italic',
          fontWeight: 500,
          fontSize: '20px',
          margin: '0 0 20px'
        }}>
          📤 Экспорт данных
        </h2>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <button
            onClick={handleExportFans}
            style={{
              background: 'var(--color-accent)',
              color: '#fff',
              border: 'none',
              padding: '12px 24px',
              borderRadius: '8px',
              fontSize: '14px',
              fontWeight: 600,
              cursor: 'pointer',
              textAlign: 'left',
              display: 'flex',
              alignItems: 'center',
              gap: '12px'
            }}
          >
            <span style={{ fontSize: '20px' }}>👥</span>
            <div>
              <div>Экспорт фанатов</div>
              <div style={{ fontSize: '12px', opacity: 0.8, fontWeight: 400 }}>
                CSV файл со списком всех фанатов
              </div>
            </div>
          </button>

          <button
            onClick={handleExportHistory}
            style={{
              background: 'var(--color-accent)',
              color: '#fff',
              border: 'none',
              padding: '12px 24px',
              borderRadius: '8px',
              fontSize: '14px',
              fontWeight: 600,
              cursor: 'pointer',
              textAlign: 'left',
              display: 'flex',
              alignItems: 'center',
              gap: '12px'
            }}
          >
            <span style={{ fontSize: '20px' }}>📜</span>
            <div>
              <div>Экспорт истории</div>
              <div style={{ fontSize: '12px', opacity: 0.8, fontWeight: 400 }}>
                CSV файл со всеми сгенерированными постами
              </div>
            </div>
          </button>

          <button
            onClick={handleExportScheduled}
            style={{
              background: 'var(--color-accent)',
              color: '#fff',
              border: 'none',
              padding: '12px 24px',
              borderRadius: '8px',
              fontSize: '14px',
              fontWeight: 600,
              cursor: 'pointer',
              textAlign: 'left',
              display: 'flex',
              alignItems: 'center',
              gap: '12px'
            }}
          >
            <span style={{ fontSize: '20px' }}>📅</span>
            <div>
              <div>Экспорт запланированных постов</div>
              <div style={{ fontSize: '12px', opacity: 0.8, fontWeight: 400 }}>
                CSV файл с календарём публикаций
              </div>
            </div>
          </button>

          <div style={{ borderTop: '1px solid var(--color-border)', margin: '8px 0' }} />

          <button
            onClick={handleExportAll}
            style={{
              background: 'var(--color-gold)',
              color: '#fff',
              border: 'none',
              padding: '12px 24px',
              borderRadius: '8px',
              fontSize: '14px',
              fontWeight: 600,
              cursor: 'pointer',
              textAlign: 'left',
              display: 'flex',
              alignItems: 'center',
              gap: '12px'
            }}
          >
            <span style={{ fontSize: '20px' }}>💾</span>
            <div>
              <div>Полный бэкап</div>
              <div style={{ fontSize: '12px', opacity: 0.8, fontWeight: 400 }}>
                JSON файл со всеми данными для восстановления
              </div>
            </div>
          </button>
        </div>
      </div>

      <div className="card-hover" style={{
        background: 'var(--color-surface)',
        border: '1px solid var(--color-border)',
        borderRadius: '12px',
        padding: '24px'
      }}>
        <h2 className="font-display" style={{
          fontStyle: 'italic',
          fontWeight: 500,
          fontSize: '20px',
          margin: '0 0 20px'
        }}>
          📥 Импорт данных
        </h2>

        <div style={{
          background: 'var(--color-surface2)',
          padding: '20px',
          borderRadius: '8px',
          textAlign: 'center'
        }}>
          <div style={{ fontSize: '48px', marginBottom: '12px' }}>📂</div>
          <div style={{ marginBottom: '16px', color: 'var(--color-fg-muted)' }}>
            Загрузите JSON файл для восстановления всех данных
          </div>
          <button
            onClick={handleImportClick}
            style={{
              background: 'var(--color-gold)',
              color: '#fff',
              border: 'none',
              padding: '12px 32px',
              borderRadius: '8px',
              fontSize: '14px',
              fontWeight: 600,
              cursor: 'pointer'
            }}
          >
            Выбрать файл
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept=".json"
            onChange={handleImportFile}
            style={{ display: 'none' }}
          />
        </div>

        <div style={{
          marginTop: '16px',
          padding: '12px',
          background: 'rgba(201, 162, 75, 0.1)',
          border: '1px solid var(--color-gold)',
          borderRadius: '8px',
          fontSize: '13px',
          color: 'var(--color-fg-muted)'
        }}>
          ⚠️ <strong>Внимание:</strong> Импорт данных заменит все текущие данные. Рекомендуется сначала сделать бэкап.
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
          animation: 'toastIn 0.3s ease-out'
        }}>
          {toast}
        </div>
      )}
    </div>
  );
}
