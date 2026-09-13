import { useState } from 'react';
import { callClaude, parseJsonArray } from '../utils/api';

export default function TodayPanel() {
  const [mode, setMode] = useState<'work' | 'rest'>('work');
  const [theme, setTheme] = useState('');
  const [loading, setLoading] = useState(false);
  const [variants, setVariants] = useState<string[]>([]);
  const [error, setError] = useState('');
  const [toast, setToast] = useState('');

  function showToast(msg: string) {
    setToast(msg);
    setTimeout(() => setToast(''), 1800);
  }

  function copyText(text: string) {
    navigator.clipboard.writeText(text).then(() => showToast('Скопировано')).catch(() => showToast('Не удалось скопировать'));
  }

  async function handleGenerate() {
    setLoading(true);
    setError('');
    setVariants([]);
    try {
      const system = "You write short, playful, teasing social-media copy in English for an adult webcam model's Twitter, aimed at driving fans to tip or watch. Suggestive and flirtatious tone only — never explicit or graphic. Keep each option under 200 characters. Respond with ONLY a raw JSON array of exactly 3 strings, no markdown, no commentary.";
      const modeText = mode === 'work'
        ? "She is live/working today. Write 3 short 'I'm live now, come watch' style teaser posts."
        : "She is off work today (resting), so this is NOT a live announcement. Write 3 short teaser/anticipation posts that build interest for when she's back online, without announcing a live session.";
      const userMsg = modeText + (theme ? (" Theme/goal to weave in: " + theme) : "");
      const raw = await callClaude(system, userMsg);
      const parsed = parseJsonArray(raw);
      setVariants(parsed);
    } catch (e: any) {
      setError(e.message || 'Не получилось сгенерировать — попробуй ещё раз через минуту.');
    } finally {
      setLoading(false);
    }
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
          disabled={loading}
          className="bg-accent text-white border-none py-2.5 px-5 rounded-lg text-sm font-medium cursor-pointer disabled:opacity-50 disabled:cursor-default"
        >
          {loading ? 'Генерирую...' : 'Сгенерировать варианты'}
        </button>

        {/* Results */}
        <div className="mt-4 space-y-2.5">
          {error && (
            <div className="text-[12px] text-text-muted">{error}</div>
          )}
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
