import { useState, useEffect } from 'react';
import { callClaude } from '../utils/api';

interface Fan {
  id: string;
  name: string;
  platform: string;
  lastAmount: number;
  lastDate: string;
  total: number;
  note: string;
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

export default function FansPanel() {
  const [fans, setFans] = useState<Fan[]>(loadFansFromStorage);
  const [toast, setToast] = useState('');

  // Form state
  const [fName, setFName] = useState('');
  const [fPlatform, setFPlatform] = useState('MFC');
  const [fLastAmount, setFLastAmount] = useState('');
  const [fLastDate, setFLastDate] = useState('');
  const [fTotal, setFTotal] = useState('');
  const [fNote, setFNote] = useState('');

  // Draft state per fan
  const [drafts, setDrafts] = useState<Record<string, { text: string; loading: boolean }>>({});

  function showToast(msg: string) {
    setToast(msg);
    setTimeout(() => setToast(''), 1800);
  }

  function copyText(text: string) {
    navigator.clipboard.writeText(text).then(() => showToast('Скопировано')).catch(() => showToast('Не удалось скопировать'));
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
      note: fNote.trim()
    };
    setFans(prev => [...prev, fan]);
    setFName('');
    setFLastAmount('');
    setFLastDate('');
    setFTotal('');
    setFNote('');
    showToast('Добавлено');
  }

  function handleDeleteFan(id: string) {
    setFans(prev => prev.filter(f => f.id !== id));
  }

  async function handleGenerateDraft(fan: Fan) {
    setDrafts(prev => ({ ...prev, [fan.id]: { text: '', loading: true } }));
    try {
      const ds = daysSince(fan.lastDate);
      const system = "You write a short, warm, playful and slightly teasing personal re-engagement message in English from an adult webcam model to a paying fan who hasn't tipped in a while. Tone: flirtatious, findom-adjacent confidence allowed, but never explicit or graphic. 2-4 sentences. Respond with ONLY the message text, nothing else.";
      const userMsg = `Fan name: ${fan.name}. Platform: ${fan.platform}. Total spent historically: $${fan.total}. Days since last tip: ${ds !== null ? ds : "unknown"}. Note about this fan: ${fan.note || "none"}.`;
      const draft = await callClaude(system, userMsg);
      setDrafts(prev => ({ ...prev, [fan.id]: { text: draft, loading: false } }));
    } catch (e: any) {
      setDrafts(prev => ({ ...prev, [fan.id]: { text: 'Не получилось — попробуй ещё раз.', loading: false } }));
    }
  }

  // Compute summary
  const withDays = fans.map(f => ({ ...f, ds: daysSince(f.lastDate) }));
  const medianTotal = fans.length
    ? [...fans].sort((a, b) => a.total - b.total)[Math.floor(fans.length / 2)].total
    : 0;
  const priorityCount = withDays.filter(f => f.ds !== null && f.ds >= 7 && f.total >= medianTotal).length;

  // Sort fans
  const sorted = [...withDays].sort((a, b) => {
    const pa = (a.ds || 0) >= 7 && a.total >= medianTotal ? 1 : 0;
    const pb = (b.ds || 0) >= 7 && b.total >= medianTotal ? 1 : 0;
    if (pa !== pb) return pb - pa;
    return (b.ds || 0) - (a.ds || 0);
  });

  return (
    <div className="relative">
      {/* Add fan form */}
      <div className="bg-surface border border-border rounded-[10px] p-5 mb-4">
        <div className="flex gap-6 mb-4 flex-wrap">
          <div>
            <span className="font-[Fraunces] text-[26px] text-gold">{fans.length}</span>
            <div className="text-[12px] text-text-muted">фанатов в списке</div>
          </div>
          <div>
            <span className="font-[Fraunces] text-[26px] text-gold">{priorityCount}</span>
            <div className="text-[12px] text-text-muted">требуют внимания</div>
          </div>
        </div>

        <h2 className="font-[Fraunces] font-medium italic text-[19px] mb-3.5 text-text">
          Добавить фаната
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-0">
          <div>
            <label className="block text-[13px] text-text-muted mb-1.5">Имя / ник</label>
            <input
              type="text"
              value={fName}
              onChange={e => setFName(e.target.value)}
              className="w-full bg-surface-2 border border-border text-text py-2.5 px-3 rounded-lg text-sm mb-3.5 focus:outline-2 focus:outline-accent focus:outline-offset-1"
            />
          </div>
          <div>
            <label className="block text-[13px] text-text-muted mb-1.5">Площадка</label>
            <select
              value={fPlatform}
              onChange={e => setFPlatform(e.target.value)}
              className="w-full bg-surface-2 border border-border text-text py-2.5 px-3 rounded-lg text-sm mb-3.5 focus:outline-2 focus:outline-accent focus:outline-offset-1"
            >
              <option>MFC</option>
              <option>CamSoda</option>
              <option>Chaturbate</option>
              <option>Stripchat</option>
              <option>Другое</option>
            </select>
          </div>
          <div>
            <label className="block text-[13px] text-text-muted mb-1.5">Последние чаевые ($)</label>
            <input
              type="number"
              min="0"
              value={fLastAmount}
              onChange={e => setFLastAmount(e.target.value)}
              className="w-full bg-surface-2 border border-border text-text py-2.5 px-3 rounded-lg text-sm mb-3.5 focus:outline-2 focus:outline-accent focus:outline-offset-1"
            />
          </div>
          <div>
            <label className="block text-[13px] text-text-muted mb-1.5">Дата последних чаевых</label>
            <input
              type="date"
              value={fLastDate}
              onChange={e => setFLastDate(e.target.value)}
              className="w-full bg-surface-2 border border-border text-text py-2.5 px-3 rounded-lg text-sm mb-3.5 focus:outline-2 focus:outline-accent focus:outline-offset-1"
            />
          </div>
          <div>
            <label className="block text-[13px] text-text-muted mb-1.5">Всего потрачено ($)</label>
            <input
              type="number"
              min="0"
              value={fTotal}
              onChange={e => setFTotal(e.target.value)}
              className="w-full bg-surface-2 border border-border text-text py-2.5 px-3 rounded-lg text-sm mb-3.5 focus:outline-2 focus:outline-accent focus:outline-offset-1"
            />
          </div>
          <div>
            <label className="block text-[13px] text-text-muted mb-1.5">Заметка (необязательно)</label>
            <input
              type="text"
              value={fNote}
              onChange={e => setFNote(e.target.value)}
              placeholder="предпочтения, стиль общения..."
              className="w-full bg-surface-2 border border-border text-text py-2.5 px-3 rounded-lg text-sm mb-3.5 focus:outline-2 focus:outline-accent focus:outline-offset-1"
            />
          </div>
        </div>

        <button
          onClick={handleAddFan}
          className="bg-accent text-white border-none py-2.5 px-5 rounded-lg text-sm font-medium cursor-pointer"
        >
          Добавить
        </button>
      </div>

      {/* Fans list */}
      {fans.length === 0 ? (
        <div className="bg-surface border border-border rounded-[10px] p-5">
          <div className="text-center py-10 px-5 text-text-muted text-sm">
            <strong className="block text-text font-[Fraunces] text-[18px] font-medium mb-1.5">
              Список пуст
            </strong>
            Добавь первого фаната выше, чтобы начать отслеживать, кому пора написать
          </div>
        </div>
      ) : (
        <div className="space-y-2.5">
          {sorted.map(f => {
            const isPriority = f.ds !== null && f.ds >= 7 && f.total >= medianTotal;
            const draft = drafts[f.id];
            return (
              <div
                key={f.id}
                className={`bg-surface border border-border rounded-lg p-4 ${isPriority ? 'border-l-[3px] border-l-gold' : 'border-l-[3px] border-l-border'}`}
              >
                <div className="flex justify-between items-baseline flex-wrap gap-2">
                  <span className="font-semibold text-[15px]">{f.name}</span>
                  <span className="text-[13px] text-text-muted">{f.platform} · всего ${f.total}</span>
                </div>
                <div className={`text-[13px] ${isPriority ? 'text-gold' : ''}`}>
                  {f.ds !== null ? `${f.ds} дн. с последних чаевых ($${f.lastAmount})` : 'дата не указана'}
                </div>
                {f.note && (
                  <div className="text-[13px] text-text-muted mt-1">{f.note}</div>
                )}
                <div className="mt-2.5 flex gap-2 flex-wrap">
                  <button
                    onClick={() => handleGenerateDraft(f)}
                    disabled={draft?.loading}
                    className="bg-accent text-white border-none py-1.5 px-3 rounded-lg text-[13px] cursor-pointer disabled:opacity-50"
                  >
                    {draft?.loading ? 'Генерирую...' : 'Черновик сообщения'}
                  </button>
                  <button
                    onClick={() => handleDeleteFan(f.id)}
                    className="bg-transparent border border-border text-text py-1.5 px-3 rounded-lg text-[13px] cursor-pointer hover:bg-surface-2 transition-colors"
                  >
                    Удалить
                  </button>
                </div>
                {draft && !draft.loading && (
                  <div className="mt-3 bg-surface-2 border border-border rounded-lg py-3 px-3.5 text-sm leading-relaxed">
                    {draft.text}
                    <button
                      onClick={() => copyText(draft.text)}
                      className="block mt-2 bg-transparent border border-border text-text py-1.5 px-3 rounded-lg text-[13px] cursor-pointer hover:bg-surface transition-colors"
                    >
                      Копировать
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* Toast */}
      {toast && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 bg-surface-2 border border-accent text-text py-2.5 px-4.5 rounded-lg text-[13px] z-50">
          {toast}
        </div>
      )}
    </div>
  );
}
