import { useState } from 'react';
import { copyToClipboard } from '../utils/clipboard';

interface QuickReply {
  id: string;
  category: string;
  title: string;
  text: string;
}

const defaultReplies: QuickReply[] = [
  // Greetings
  { id: '1', category: 'Приветствия', title: 'Тёплое приветствие', text: 'Hey babe! So good to see you 💋 How are you?' },
  { id: '2', category: 'Приветствия', title: 'Игривое', text: 'Well well well, look who decided to show up 😈 Missed me?' },
  { id: '3', category: 'Приветствия', title: 'Для новых', text: 'Hi there! Welcome to my world ✨ What brings you here?' },
  { id: '4', category: 'Приветствия', title: 'Для вернувшихся', text: 'There you are! I was wondering when you\'d come back 💜' },
  
  // Compliments
  { id: '5', category: 'Комплименты', title: 'На комплимент внешности', text: 'Aww you\'re making me blush 🙈 Thank you babe 💋' },
  { id: '6', category: 'Комплименты', title: 'На "ты красивая"', text: 'You always know what to say 💜 That means a lot' },
  { id: '7', category: 'Комплименты', title: 'Игривый ответ', text: 'Stop it, you\'re going to make me confident 😈💋' },
  { id: '8', category: 'Комплименты', title: 'С благодарностью', text: 'You\'re too sweet ✨ Come say hi properly' },
  
  // Questions
  { id: '9', category: 'Вопросы', title: 'Что делаешь?', text: 'Just relaxing, thinking about you 💜 What about you?' },
  { id: '10', category: 'Вопросы', title: 'Когда будешь онлайн?', text: 'Planning to go live soon! Stay close ✨' },
  { id: '11', category: 'Вопросы', title: 'Можно custom?', text: 'I do take customs! What did you have in mind? 💋' },
  { id: '12', category: 'Вопросы', title: 'Сколько стоит?', text: 'Depends on what you\'re looking for! Tell me more 💜' },
  
  // Farewells
  { id: '13', category: 'Прощания', title: 'Тёплое прощание', text: 'Talk soon babe 💜 Don\'t be a stranger ✨' },
  { id: '14', category: 'Прощания', title: 'Игривое', text: 'Leaving already? Fine, but come back soon 😈💋' },
  { id: '15', category: 'Прощания', title: 'С обещанием', text: 'Catch you later! I\'ll be here when you\'re ready 🖤' },
  { id: '16', category: 'Прощания', title: 'Благодарность', text: 'Thanks for chatting! You made my day 💜' },
  
  // Boundaries
  { id: '17', category: 'Границы', title: 'Отказ в бесплатном', text: 'I appreciate the interest! But I don\'t do free stuff 💋 Check my menu ✨' },
  { id: '18', category: 'Границы', title: 'Отказ в custom', text: 'That\'s not something I do, sorry! But I have other things you might like 💜' },
  { id: '19', category: 'Границы', title: 'Слишком далеко', text: 'Hey, that\'s a bit much for me 🖤 Let\'s keep it fun and light ✨' },
  { id: '20', category: 'Границы', title: 'Не тот контент', text: 'I don\'t do that type of content, but I have plenty else! 💋' },
  
  // Sales
  { id: '21', category: 'Продажи', title: 'Предложение PPV', text: 'I just made something special... want a peek? 😈💋' },
  { id: '22', category: 'Продажи', title: 'Скидка', text: 'For you? 20% off tonight only 💜 Don\'t tell anyone ✨' },
  { id: '23', category: 'Продажи', title: 'Эксклюзив', text: 'This is only for my favorites... and you\'re one of them 💋' },
  { id: '24', category: 'Продажи', title: 'Срочность', text: 'Only available for the next hour! Don\'t miss out ⏰💜' },
  
  // Re-engagement
  { id: '25', category: 'Возвращение', title: 'Давно не виделись', text: 'Hey stranger! It\'s been a while 💜 Missed you' },
  { id: '26', category: 'Возвращение', title: 'Ностальгия', text: 'Remember when we chatted? I was thinking about you ✨' },
  { id: '27', category: 'Возвращение', title: 'Приглашение', text: 'I\'ve got something new you\'d love 💋 Come see?' },
  { id: '28', category: 'Возвращение', title: 'Эксклюзив', text: 'Made something just for my OGs... that includes you 💜' },
];

export default function QuickRepliesPanel() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [toast, setToast] = useState('');

  const categories = ['all', ...Array.from(new Set(defaultReplies.map(r => r.category)))];

  const filteredReplies = selectedCategory === 'all' 
    ? defaultReplies 
    : defaultReplies.filter(r => r.category === selectedCategory);

  async function handleCopy(text: string) {
    const ok = await copyToClipboard(text);
    setToast(ok ? '✓ Скопировано' : 'Не удалось скопировать');
    setTimeout(() => setToast(''), 1800);
  }

  const categoryIcons: Record<string, string> = {
    'Приветствия': '👋',
    'Комплименты': '💕',
    'Вопросы': '❓',
    'Прощания': '👋',
    'Границы': '🚧',
    'Продажи': '💰',
    'Возвращение': '💜',
  };

  return (
    <div className="relative">
      <div className="card-hover" style={{ 
        background: 'var(--color-surface)', 
        border: '1px solid var(--color-border)', 
        borderRadius: '12px', 
        padding: '24px',
        marginBottom: '20px'
      }}>
        <h2 className="font-display" style={{ fontStyle: 'italic', fontWeight: 500, fontSize: '20px', margin: '0 0 20px' }}>
          💬 Шаблоны быстрых ответов
        </h2>

        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className="tag"
              style={{
                padding: '8px 16px',
                borderRadius: '20px',
                fontSize: '13px',
                cursor: 'pointer',
                border: selectedCategory === cat ? '2px solid var(--color-accent)' : '1px solid var(--color-border)',
                color: selectedCategory === cat ? 'var(--color-fg)' : 'var(--color-fg-muted)',
                background: selectedCategory === cat ? 'rgba(199,87,123,0.12)' : 'var(--color-surface2)',
                fontWeight: selectedCategory === cat ? 600 : 400,
              }}
            >
              {cat === 'all' ? '📋 Все' : `${categoryIcons[cat] || '📝'} ${cat}`}
            </button>
          ))}
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '14px' }}>
        {filteredReplies.map((reply, i) => (
          <div key={reply.id} className="card-hover fade-in" style={{
            background: 'var(--color-surface)',
            border: '1px solid var(--color-border)',
            borderRadius: '12px',
            padding: '18px 20px',
            animationDelay: `${i * 0.03}s`,
          }}>
            <div style={{ marginBottom: '12px' }}>
              <div style={{ fontSize: '15px', fontWeight: 600, marginBottom: '6px' }}>
                {reply.title}
              </div>
              <div style={{ 
                fontSize: '11px', 
                color: 'var(--color-fg-muted)',
                display: 'inline-block',
                padding: '2px 10px',
                borderRadius: '20px',
                background: 'var(--color-surface2)',
              }}>
                {categoryIcons[reply.category] || '📝'} {reply.category}
              </div>
            </div>
            <div style={{ 
              fontSize: '14px', 
              lineHeight: 1.6, 
              color: 'var(--color-fg)',
              marginBottom: '14px',
              fontStyle: 'italic',
              padding: '12px 14px',
              background: 'var(--color-surface2)',
              borderRadius: '8px',
              borderLeft: '3px solid var(--color-accent)',
            }}>
              "{reply.text}"
            </div>
            <button
              onClick={() => handleCopy(reply.text)}
              style={{
                background: 'transparent',
                border: '1px solid var(--color-border)',
                color: 'var(--color-fg)',
                padding: '8px 16px',
                borderRadius: '8px',
                fontSize: '13px',
                cursor: 'pointer',
                width: '100%',
                fontWeight: 500,
              }}
            >
              📋 Копировать
            </button>
          </div>
        ))}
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
