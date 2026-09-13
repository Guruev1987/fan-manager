import { useState } from 'react';
import { getApiKey, setApiKey } from '../utils/api';

export default function SettingsPanel() {
  const [key, setKey] = useState(getApiKey());
  const [saved, setSaved] = useState(false);

  function handleSave() {
    setApiKey(key.trim());
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  }

  return (
    <div>
      <div className="bg-surface border border-border rounded-[10px] p-5">
        <h2 className="font-[Fraunces] font-medium italic text-[19px] mb-3.5 text-text">
          Настройки API
        </h2>
        <p className="text-[13px] text-text-muted mb-4">
          Для работы генерации нужен API-ключ Anthropic. Ключ хранится локально в браузере и никуда не отправляется.
        </p>
        <label className="block text-[13px] text-text-muted mb-1.5">
          Anthropic API Key
        </label>
        <input
          type="password"
          value={key}
          onChange={e => setKey(e.target.value)}
          placeholder="sk-ant-..."
          className="w-full bg-surface-2 border border-border text-text py-2.5 px-3 rounded-lg text-sm mb-3.5 focus:outline-2 focus:outline-accent focus:outline-offset-1"
        />
        <button
          onClick={handleSave}
          className="bg-accent text-white border-none py-2.5 px-5 rounded-lg text-sm font-medium cursor-pointer"
        >
          {saved ? '✓ Сохранено' : 'Сохранить'}
        </button>
      </div>
    </div>
  );
}
