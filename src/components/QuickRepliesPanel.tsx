import { useState } from 'react';
import { copyToClipboard } from '../utils/clipboard';

interface QuickReply {
  id: string;
  category: string;
  title: string;
  text: string;
}

const defaultReplies: QuickReply[] = [
  // Приветствия (10)
  { id: '1', category: 'Приветствия', title: 'Тёплое приветствие', text: 'Hey babe! So good to see you 💋 How are you?' },
  { id: '2', category: 'Приветствия', title: 'Игривое', text: 'Well well well, look who decided to show up 😈 Missed me?' },
  { id: '3', category: 'Приветствия', title: 'Для новых', text: 'Hi there! Welcome to my world ✨ What brings you here?' },
  { id: '4', category: 'Приветствия', title: 'Для вернувшихся', text: 'There you are! I was wondering when you\'d come back 💜' },
  { id: '5', category: 'Приветствия', title: 'Энергичное', text: 'Hey gorgeous! Ready to have some fun? 😈✨' },
  { id: '6', category: 'Приветствия', title: 'Загадочное', text: 'Hey you... I was just thinking about you 💋' },
  { id: '7', category: 'Приветствия', title: 'Кокетливое', text: 'Look who it is! My favorite distraction 😏💜' },
  { id: '8', category: 'Приветствия', title: 'Дружелюбное', text: 'Hey babe! How\'s your day going? Tell me everything 💋' },
  { id: '9', category: 'Приветствия', title: 'С интригой', text: 'Hey... I\'ve got something to show you later 😈✨' },
  { id: '10', category: 'Приветствия', title: 'Простое', text: 'Hi babe! Good to see you 💜' },
  
  // Комплименты (10)
  { id: '11', category: 'Комплименты', title: 'На комплимент внешности', text: 'Aww you\'re making me blush 🙈 Thank you babe 💋' },
  { id: '12', category: 'Комплименты', title: 'На "ты красивая"', text: 'You always know what to say 💜 That means a lot' },
  { id: '13', category: 'Комплименты', title: 'Игривый ответ', text: 'Stop it, you\'re going to make me confident 😈💋' },
  { id: '14', category: 'Комплименты', title: 'С благодарностью', text: 'You\'re too sweet ✨ Come say hi properly' },
  { id: '15', category: 'Комплименты', title: 'Скромное', text: 'Oh stop it 🙈 You\'re making me smile though 💜' },
  { id: '16', category: 'Комплименты', title: 'Взаимное', text: 'Takes one to know one 😏💋 You\'re not so bad yourself' },
  { id: '17', category: 'Комплименты', title: 'Игриво-дерзкое', text: 'I know right? 😈 Just kidding... but thank you 💜' },
  { id: '18', category: 'Комплименты', title: 'С кокетством', text: 'You really think so? 🙈 Come closer and see for yourself ✨' },
  { id: '19', category: 'Комплименты', title: 'Благодарное', text: 'That\'s so sweet of you 💜 You just made my day ✨' },
  { id: '20', category: 'Комплименты', title: 'С юмором', text: 'Must be my good lighting 😏💋 But thank you babe' },
  
  // Вопросы (10)
  { id: '21', category: 'Вопросы', title: 'Что делаешь?', text: 'Just relaxing, thinking about you 💜 What about you?' },
  { id: '22', category: 'Вопросы', title: 'Когда будешь онлайн?', text: 'Planning to go live soon! Stay close ✨' },
  { id: '23', category: 'Вопросы', title: 'Можно custom?', text: 'I do take customs! What did you have in mind? 💋' },
  { id: '24', category: 'Вопросы', title: 'Сколько стоит?', text: 'Depends on what you\'re looking for! Tell me more 💜' },
  { id: '25', category: 'Вопросы', title: 'Откуда ты?', text: 'I\'m from [city]! Where are you from babe? 💋' },
  { id: '26', category: 'Вопросы', title: 'Сколько тебе лет?', text: 'Old enough to know better, young enough to do it anyway 😏💜' },
  { id: '27', category: 'Вопросы', title: 'Что любишь?', text: 'I love [hobby]! What about you? Tell me your interests 💋' },
  { id: '28', category: 'Вопросы', title: 'Можно фото?', text: 'I have plenty of those... for my supporters 😈✨ Check my menu' },
  { id: '29', category: 'Вопросы', title: 'Расписание', text: 'I\'m usually online [schedule]! Come find me then 💜' },
  { id: '30', category: 'Вопросы', title: 'Соцсети', text: 'You can find me on [platforms]! Link in bio 💋✨' },
  
  // Прощания (10)
  { id: '31', category: 'Прощания', title: 'Тёплое прощание', text: 'Talk soon babe 💜 Don\'t be a stranger ✨' },
  { id: '32', category: 'Прощания', title: 'Игривое', text: 'Leaving already? Fine, but come back soon 😈💋' },
  { id: '33', category: 'Прощания', title: 'С обещанием', text: 'Catch you later! I\'ll be here when you\'re ready 🖤' },
  { id: '34', category: 'Прощания', title: 'Благодарность', text: 'Thanks for chatting! You made my day 💜' },
  { id: '35', category: 'Прощания', title: 'С интригой', text: 'Bye for now... but I\'ll be thinking about you 😏💋' },
  { id: '36', category: 'Прощания', title: 'Короткое', text: 'Later babe! Come back soon 💜✨' },
  { id: '37', category: 'Прощания', title: 'С намеком', text: 'Gotta go? Okay... but I\'ll be waiting 😈💋' },
  { id: '38', category: 'Прощания', title: 'Дружелюбное', text: 'Take care babe! Hope to see you again soon 💜' },
  { id: '39', category: 'Прощания', title: 'С обещанием вернуться', text: 'I\'ll be back online later! Don\'t miss me too much 😏✨' },
  { id: '40', category: 'Прощания', title: 'Благодарное', text: 'Loved chatting with you! Come back anytime 💜💋' },
  
  // Границы (12)
  { id: '41', category: 'Границы', title: 'Отказ в бесплатном', text: 'I appreciate the interest! But I don\'t do free stuff 💋 Check my menu ✨' },
  { id: '42', category: 'Границы', title: 'Отказ в custom', text: 'That\'s not something I do, sorry! But I have other things you might like 💜' },
  { id: '43', category: 'Границы', title: 'Слишком далеко', text: 'Hey, that\'s a bit much for me 🖤 Let\'s keep it fun and light ✨' },
  { id: '44', category: 'Границы', title: 'Не тот контент', text: 'I don\'t do that type of content, but I have plenty else! 💋' },
  { id: '45', category: 'Границы', title: 'Мягкий отказ', text: 'I\'m flattered, but that\'s not something I\'m comfortable with 💜' },
  { id: '46', category: 'Границы', title: 'Перенаправление', text: 'I can\'t do that, but check out my PPV content instead 😈✨' },
  { id: '47', category: 'Границы', title: 'С альтернативой', text: 'Not that, but I can do [alternative]! Interested? 💋' },
  { id: '48', category: 'Границы', title: 'Твердое нет', text: 'Sorry babe, that\'s a hard no from me 🖤 But thanks for asking' },
  { id: '49', category: 'Границы', title: 'С юмором', text: 'Haha nice try 😏 But that\'s not on the menu 💋✨' },
  { id: '50', category: 'Границы', title: 'С объяснением', text: 'I don\'t do that for personal reasons 💜 But I appreciate you asking' },
  { id: '51', category: 'Границы', title: 'С предложением', text: 'Can\'t do that, but I have something similar! Want to see? 😈' },
  { id: '52', category: 'Границы', title: 'Краткое', text: 'Not available babe 💋 Check my menu for what I do offer ✨' },
  
  // Продажи (12)
  { id: '53', category: 'Продажи', title: 'Предложение PPV', text: 'I just made something special... want a peek? 😈💋' },
  { id: '54', category: 'Продажи', title: 'Скидка', text: 'For you? 20% off tonight only 💜 Don\'t tell anyone ✨' },
  { id: '55', category: 'Продажи', title: 'Эксклюзив', text: 'This is only for my favorites... and you\'re one of them 💋' },
  { id: '56', category: 'Продажи', title: 'Срочность', text: 'Only available for the next hour! Don\'t miss out ⏰💜' },
  { id: '57', category: 'Продажи', title: 'Новинка', text: 'Just uploaded something new! You\'ll love it 😈✨' },
  { id: '58', category: 'Продажи', title: 'Ограниченное', text: 'Only 5 spots left for this custom! Want one? 💋' },
  { id: '59', category: 'Продажи', title: 'Пакетное предложение', text: 'Buy 3 get 1 free! Best deal I\'ve got 😏💜' },
  { id: '60', category: 'Продажи', title: 'Персональное', text: 'Made this thinking of you... want to see? 😈✨' },
  { id: '61', category: 'Продажи', title: 'С интригой', text: 'You won\'t believe what I just filmed... want a sneak peek? 😏💋' },
  { id: '62', category: 'Продажи', title: 'Для VIP', text: 'Special offer just for my VIPs! You in? 💜✨' },
  { id: '63', category: 'Продажи', title: 'Последний шанс', text: 'Last chance to get this! Going offline soon 😈💋' },
  { id: '64', category: 'Продажи', title: 'Бонус', text: 'Tip $20 and I\'ll send you a bonus surprise! 😏✨' },
  
  // Возвращение (10)
  { id: '65', category: 'Возвращение', title: 'Давно не виделись', text: 'Hey stranger! It\'s been a while 💜 Missed you' },
  { id: '66', category: 'Возвращение', title: 'Ностальгия', text: 'Remember when we chatted? I was thinking about you ✨' },
  { id: '67', category: 'Возвращение', title: 'Приглашение', text: 'I\'ve got something new you\'d love 💋 Come see?' },
  { id: '68', category: 'Возвращение', title: 'Эксклюзив', text: 'Made something just for my OGs... that includes you 💜' },
  { id: '69', category: 'Возвращение', title: 'С обновлением', text: 'So much has changed since you were here! Come catch up 😈✨' },
  { id: '70', category: 'Возвращение', title: 'С вопросом', text: 'Where have you been? I was getting worried 💜💋' },
  { id: '71', category: 'Возвращение', title: 'С предложением', text: 'Welcome back! I\'ve got a welcome back gift for you 😏✨' },
  { id: '72', category: 'Возвращение', title: 'Простое', text: 'Hey! Good to see you again 💜 Come say hi properly' },
  { id: '73', category: 'Возвращение', title: 'С интригой', text: 'You\'ll never guess what I\'ve been up to... come find out 😈💋' },
  { id: '74', category: 'Возвращение', title: 'Теплое', text: 'There you are! I was wondering when you\'d come back ✨💜' },
  
  // Благодарности (8) - НОВАЯ КАТЕГОРИЯ
  { id: '75', category: 'Благодарности', title: 'За щедрые чаевые', text: 'OMG thank you so much! You just made my day 💜💋✨' },
  { id: '76', category: 'Благодарности', title: 'За подписку', text: 'Thanks for subscribing! You won\'t regret it 😈💜' },
  { id: '77', category: 'Благодарности', title: 'За покупку PPV', text: 'Thank you babe! Hope you enjoy it 😏💋✨' },
  { id: '78', category: 'Благодарности', title: 'За custom', text: 'Thanks for the custom! I\'ll make it special for you 💜' },
  { id: '79', category: 'Благодарности', title: 'За поддержку', text: 'Your support means the world to me 💜 Thank you babe ✨' },
  { id: '80', category: 'Благодарности', title: 'За комплимент', text: 'Aww thank you! You\'re too sweet 💋✨' },
  { id: '81', category: 'Благодарности', title: 'За визит', text: 'Thanks for stopping by! Come back soon 💜💋' },
  { id: '82', category: 'Благодарности', title: 'За совет', text: 'Thanks for the tip babe! I\'ll definitely try that 💋✨' },
  
  // Мотивация к tipping (10) - НОВАЯ КАТЕГОРИЯ
  { id: '83', category: 'Мотивация', title: 'Цель чаевых', text: 'Help me reach my tip goal and I\'ll do something special 😈💜' },
  { id: '84', category: 'Мотивация', title: 'Награда за tip', text: 'Tip $10 and I\'ll send you a surprise 😏💋✨' },
  { id: '85', category: 'Мотивация', title: 'Конкурс', text: 'Top tipper tonight gets a custom video! You in? 😈💜' },
  { id: '86', category: 'Мотивация', title: 'Лимитированное', text: 'Only 3 spots left for this offer! Don\'t miss out 💋✨' },
  { id: '87', category: 'Мотивация', title: 'С интригой', text: 'Tip and I\'ll show you something I don\'t show everyone 😏💜' },
  { id: '88', category: 'Мотивация', title: 'Взаимность', text: 'You tip, I give back... win-win right? 😈💋✨' },
  { id: '89', category: 'Мотивация', title: 'Эксклюзив', text: 'Tippers get access to my secret content... interested? 😏💜' },
  { id: '90', category: 'Мотивация', title: 'Срочность', text: 'Special offer ends in 30 minutes! Don\'t miss it ⏰💋' },
  { id: '91', category: 'Мотивация', title: 'Личное', text: 'I made this thinking of you... tip to unlock 😈💜✨' },
  { id: '92', category: 'Мотивация', title: 'Бонус', text: 'Tip $50 and get a free custom! Limited spots 😏💋' },
  
  // Ответы на грубость (8) - НОВАЯ КАТЕГОРИЯ
  { id: '93', category: 'Негатив', title: 'Мягкое пресечение', text: 'Hey, let\'s keep things respectful here 💜✨' },
  { id: '94', category: 'Негатив', title: 'С юмором', text: 'Someone woke up on the wrong side of the bed 😏💋' },
  { id: '95', category: 'Негатив', title: 'Игнорирование', text: 'Anyway... want to see what I\'ve got for you? 😈✨' },
  { id: '96', category: 'Негатив', title: 'Твердое', text: 'I don\'t tolerate disrespect here 💜 Please be respectful' },
  { id: '97', category: 'Негатив', title: 'С границей', text: 'That\'s not okay 💜 Let\'s start over with some respect ✨' },
  { id: '98', category: 'Негатив', title: 'Перенаправление', text: 'If you\'re not here to have fun, there\'s the door 💋✨' },
  { id: '99', category: 'Негатив', title: 'С достоинством', text: 'I deserve better than that 💜 And so do you' },
  { id: '100', category: 'Негатив', title: 'Краткое', text: 'Not cool babe 💜 Let\'s keep it positive ✨' },
  
  // Флирт (10) - НОВАЯ КАТЕГОРИЯ
  { id: '101', category: 'Флирт', title: 'Кокетливое', text: 'You\'re making it hard to focus 😏💋' },
  { id: '102', category: 'Флирт', title: 'С намеком', text: 'If you only knew what I\'m thinking right now... 😈💜' },
  { id: '103', category: 'Флирт', title: 'Игривое', text: 'Come a little closer... I want to tell you something 😏✨' },
  { id: '104', category: 'Флирт', title: 'Загадочное', text: 'I have a secret... want to hear it? 😈💋' },
  { id: '105', category: 'Флирт', title: 'Дерзкое', text: 'You think you can handle me? 😏💜✨' },
  { id: '106', category: 'Флирт', title: 'С интригой', text: 'I\'ve been bad today... want to know what I did? 😈💋' },
  { id: '107', category: 'Флирт', title: 'Прямое', text: 'You\'re cute... want to do something about it? 😏💜' },
  { id: '108', category: 'Флирт', title: 'С вызовом', text: 'Bet you can\'t make me blush 😏💋✨' },
  { id: '109', category: 'Флирт', title: 'Соблазнительное', text: 'I\'m feeling dangerous tonight... join me? 😈💜' },
  { id: '110', category: 'Флирт', title: 'С обещанием', text: 'Stay with me and I\'ll make it worth your while 😏💋✨' },
  
  // Ответы на личные вопросы (8) - НОВАЯ КАТЕГОРИЯ
  { id: '111', category: 'Личное', title: 'О возрасте', text: 'Old enough to know better, young enough to do it anyway 😏💋' },
  { id: '112', category: 'Личное', title: 'Об отношениях', text: 'I\'m here to have fun with you! That\'s what matters 💜✨' },
  { id: '113', category: 'Личное', title: 'О встрече', text: 'I don\'t meet up, but I can make it feel real here 😈💋' },
  { id: '114', category: 'Личное', title: 'О телефоне', text: 'I don\'t share my personal number, but we can chat here 💜✨' },
  { id: '115', category: 'Личное', title: 'О соцсетях', text: 'You can find me on [platforms]! Link in bio 💋' },
  { id: '116', category: 'Личное', title: 'О хобби', text: 'I love [hobby]! What about you? Tell me 💜✨' },
  { id: '117', category: 'Личное', title: 'О прошлом', text: 'Let\'s focus on the present... and have some fun 😏💋' },
  { id: '118', category: 'Личное', title: 'О планах', text: 'My plans? To have a good time with you 😈💜✨' },
  
  // Расписание (6) - НОВАЯ КАТЕГОРИЯ
  { id: '119', category: 'Расписание', title: 'Обычное', text: 'I\'m usually online [schedule]! Come find me 💜' },
  { id: '120', category: 'Расписание', title: 'Сегодня', text: 'I\'ll be online tonight at [time]! Don\'t miss it 😈✨' },
  { id: '121', category: 'Расписание', title: 'Завтра', text: 'Tomorrow I\'ll be on at [time]! Set a reminder 💋💜' },
  { id: '122', category: 'Расписание', title: 'Выходные', text: 'Weekends are my favorite! I\'ll be on [schedule] 😏✨' },
  { id: '123', category: 'Расписание', title: 'Перерыв', text: 'Taking a short break! Back at [time] 💜💋' },
  { id: '124', category: 'Расписание', title: 'Спонтанное', text: 'I go live when the mood strikes... stay tuned 😈✨' },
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
    'Благодарности': '🙏',
    'Мотивация': '🎯',
    'Негатив': '🛡️',
    'Флирт': '😏',
    'Личное': '🔒',
    'Расписание': '📅',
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
