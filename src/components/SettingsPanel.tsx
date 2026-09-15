import { useState } from 'react';
import { Settings, Schedule } from '../types';

interface Props {
  settings: Settings;
  onSave: (settings: Settings) => void;
  onClose: () => void;
}

export default function SettingsPanel({ settings, onSave, onClose }: Props) {
  const [localSettings, setLocalSettings] = useState<Settings>({ ...settings });

  const updateSchedule = (index: number, field: keyof Schedule, value: any) => {
    const newSchedule = [...localSettings.schedule];
    newSchedule[index] = { ...newSchedule[index], [field]: value };
    setLocalSettings({ ...localSettings, schedule: newSchedule });
  };

  const dayNames = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      background: 'rgba(0,0,0,0.8)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 1000,
      padding: '20px',
    }}>
      <div style={{
        background: 'var(--color-surface)',
        border: '1px solid var(--color-border)',
        borderRadius: '12px',
        padding: '24px',
        maxWidth: '600px',
        width: '100%',
        maxHeight: '80vh',
        overflow: 'auto',
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <h2 style={{ margin: 0, fontSize: '20px' }}>⚙️ Settings</h2>
          <button
            onClick={onClose}
            style={{
              background: 'transparent',
              border: 'none',
              color: 'var(--color-fg-muted)',
              fontSize: '24px',
              cursor: 'pointer',
            }}
          >
            ×
          </button>
        </div>

        {/* Platform Settings */}
        <div style={{ marginBottom: '24px' }}>
          <label style={{ display: 'block', fontSize: '13px', color: 'var(--color-fg-muted)', marginBottom: '8px' }}>
            Current Platform
          </label>
          <select
            value={localSettings.currentPlatform}
            onChange={e => setLocalSettings({ ...localSettings, currentPlatform: e.target.value as any })}
            style={{
              width: '100%',
              background: 'var(--color-surface2)',
              border: '1px solid var(--color-border)',
              color: 'var(--color-fg)',
              padding: '10px',
              borderRadius: '8px',
              fontSize: '14px',
            }}
          >
            <option value="myfreecams">MyFreeCams</option>
            <option value="chaturbate">Chaturbate</option>
            <option value="stripchat">Stripchat</option>
            <option value="custom">Custom</option>
          </select>
        </div>

        {localSettings.currentPlatform === 'custom' && (
          <div style={{ marginBottom: '24px' }}>
            <label style={{ display: 'block', fontSize: '13px', color: 'var(--color-fg-muted)', marginBottom: '8px' }}>
              Custom Platform Name
            </label>
            <input
              type="text"
              value={localSettings.customPlatformName || ''}
              onChange={e => setLocalSettings({ ...localSettings, customPlatformName: e.target.value })}
              placeholder="Platform name"
              style={{
                width: '100%',
                background: 'var(--color-surface2)',
                border: '1px solid var(--color-border)',
                color: 'var(--color-fg)',
                padding: '10px',
                borderRadius: '8px',
                fontSize: '14px',
              }}
            />
          </div>
        )}

        {/* Schedule */}
        <div>
          <div style={{ fontSize: '14px', fontWeight: 600, marginBottom: '12px' }}>
            📅 Stream Schedule
          </div>
          {localSettings.schedule.map((schedule, index) => (
            <div
              key={index}
              style={{
                background: 'var(--color-surface2)',
                border: '1px solid var(--color-border)',
                borderRadius: '8px',
                padding: '12px',
                marginBottom: '8px',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
                <input
                  type="checkbox"
                  checked={schedule.enabled}
                  onChange={e => updateSchedule(index, 'enabled', e.target.checked)}
                  style={{ cursor: 'pointer' }}
                />
                <div style={{ flex: 1, fontWeight: 600 }}>
                  {dayNames[schedule.dayOfWeek]}
                </div>
              </div>
              {schedule.enabled && (
                <div style={{ display: 'flex', gap: '8px' }}>
                  <input
                    type="time"
                    value={schedule.startTime}
                    onChange={e => updateSchedule(index, 'startTime', e.target.value)}
                    style={{
                      flex: 1,
                      background: 'var(--color-bg)',
                      border: '1px solid var(--color-border)',
                      color: 'var(--color-fg)',
                      padding: '8px',
                      borderRadius: '6px',
                      fontSize: '13px',
                    }}
                  />
                  <span style={{ color: 'var(--color-fg-muted)' }}>to</span>
                  <input
                    type="time"
                    value={schedule.endTime}
                    onChange={e => updateSchedule(index, 'endTime', e.target.value)}
                    style={{
                      flex: 1,
                      background: 'var(--color-bg)',
                      border: '1px solid var(--color-border)',
                      color: 'var(--color-fg)',
                      padding: '8px',
                      borderRadius: '6px',
                      fontSize: '13px',
                    }}
                  />
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Save Button */}
        <button
          onClick={() => onSave(localSettings)}
          style={{
            width: '100%',
            background: 'var(--color-accent)',
            color: '#fff',
            border: 'none',
            padding: '12px',
            borderRadius: '8px',
            fontSize: '14px',
            fontWeight: 600,
            cursor: 'pointer',
            marginTop: '20px',
          }}
        >
          💾 Save Settings
        </button>
      </div>
    </div>
  );
}
