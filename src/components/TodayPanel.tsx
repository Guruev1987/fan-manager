import { useState } from 'react';
import { generateTodayPosts } from '../utils/generator';

export default function TodayPanel() {
  const [mode, setMode] = useState<'work' | 'rest'>('work');
  const [theme, setTheme] = useState('');
  const [variants, setVariants] = useState<string[]>([]);
  const [toast, setToast] = useState('');

  function showToast(msg: string) {
    setToast(msg);
    setTimeout(() => setToast(''), 1800);
  }

  function copyText(text: string) {
    navigator.clipboard.writeText(text).then(() => showToast('Скопировано')).catch(() => showToast('Не удалось скопировать'));
  }

  function handleGenerate() {
    const posts = generateTodayPosts(mode, theme.trim() || undefined);
    setVariants(posts);
  }

  return (
    <div className="relative">
      <div className="bg-surface border border-border rounded-[10px] p-5">
        <h2 className="font-[Fraunces] font-medium italic text-[19px] mb-3.5 text-text">
          Что сегодня
        </h2>

        {/* Mode toggle */}
        <div className="flex gap-2.5 mb-4">
          <button
            onClick={() => setMode('work')}
            className={`flex-1 py-3 px-3 rounded-lg text-sm cursor-pointer transition-all border ${
              mode === 'work'
                ? 'border-accent text-text bg-accent/14'
                : 'border-border text-text-muted bg-surface-2'
            }`}
          >
            Рабочий день
          </button>
          <button
            onClick={() => setMode('rest')}
            className={`flex-1 py-3 px-3 rounded-lg text-sm cursor-pointer transition-all border ${
              mode === 'rest'
                ? 'border-accent text-text bg-accent/14'
                : 'border-border text-text-muted bg-surface-2'
            }`}
          >
            День отдыха
          </button>
        </div>

        {/* Theme input */}
        <label className="block text-[13px] text-text-muted mb-1.5">
          Тема или цель дня (необязательно)
        </label>
        <input
          type="text"
          value={theme}
          onChange={e => setTheme(e.target.value)}
          placeholder="например: цель 500 токенов, новая тема..."
          className="w-full bg-surface-2 border border-border text-text py-2.5 px-3 rounded-lg text-sm mb-3.5 focus:outline-2 focus:outline-accent focus:outline-offset-1"
        />

        {/* Generate button */}
        <button
          onClick={handleGenerate}
          className="bg-accent text-white border-none py-2.5 px-5 rounded-lg text-sm font-medium cursor-pointer"
        >
          Сгенерировать варианты
        </button>

        {/* Results */}
        <div className="mt-4 space-y-2.5">
          {variants.map((v, i) => (
            <div key={i} className="bg-surface-2 border border-border rounded-lg py-3.5 px-4 text-sm leading-relaxed">
              <div className="flex justify-between items-start gap-3">
                <span>{v}</span>
                <button
                  onClick={() => copyText(v)}
                  className="bg-transparent border border-border text-text py-1.5 px-3 rounded-lg text-[13px] cursor-pointer shrink-0 hover:bg-surface transition-colors"
                >
                  Копировать
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Toast */}
      {toast && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 bg-surface-2 border border-accent text-text py-2.5 px-4.5 rounded-lg text-[13px] z-50">
          {toast}
        </div>
      )}
    </div>
  );
}
