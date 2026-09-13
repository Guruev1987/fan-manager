// Local text generator — no API needed
// Uses randomized templates to produce varied, natural-sounding copy

function pick<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function pickN<T>(arr: T[], n: number): T[] {
  const shuffled = [...arr].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, n);
}

// ========== TODAY: LIVE / WORK MODE ==========

const liveOpeners = [
  "I'm live right now",
  "Just went live",
  "Online and waiting",
  "I'm here, come find me",
  "Just started my show",
  "Live and feeling playful",
  "Hey you — I'm live",
  "Currently live and bored without you",
  "Online and thinking about you",
  "Just went live, already missing my favorites",
];

const liveTeasers = [
  "wearing something you'll love 👀",
  "got a surprise waiting for you",
  "the vibe is *very* good tonight",
  "feeling extra generous with attention",
  "new outfit, who dis?",
  "the camera loves me tonight",
  "something fun planned for the first tipper 💋",
  "in the mood to spoil someone",
  "feeling dangerous tonight",
  "that look you like? I'm wearing it",
];

const liveCTAs = [
  "come say hi before I get distracted",
  "don't make me wait alone",
  "you know where to find me ✨",
  "your seat is getting cold",
  "I behave better with an audience",
  "the room's too quiet without you",
  "come keep me company",
  "tip me something cute and let's play",
  "I'll remember who shows up first",
];

const liveExtras = [
  "🔥",
  "💋",
  "✨",
  "🖤",
  "💜",
  "",
  "",
  "",
];

function generateLivePost(theme?: string): string {
  const opener = pick(liveOpeners);
  const teaser = pick(liveTeasers);
  const cta = pick(liveCTAs);
  const extra = pick(liveExtras);

  let post = `${opener} — ${teaser}. ${cta} ${extra}`.trim();

  if (theme) {
    const themeIntros = [
      `Tonight's vibe: ${theme}. `,
      `Goal for tonight — ${theme}. `,
      `Feeling ${theme.toLowerCase()} energy rn. `,
      `${theme} mode: activated. `,
    ];
    post = pick(themeIntros) + post;
  }

  if (post.length > 200) {
    post = `${opener} — ${teaser}. ${cta}`;
  }
  if (post.length > 200) {
    post = `${opener} — ${cta} ${extra}`;
  }

  return post.slice(0, 200);
}

// ========== TODAY: REST MODE ==========

const restOpeners = [
  "Taking a breather today",
  "Off duty, but not off your mind",
  "Resting up, but thinking about you",
  "Not live today, but still here",
  "Day off, but I'm not going far",
  "Recharging tonight",
  "Not streaming, but I'm around",
  "Off the camera today",
  "Rest day, but my mind's on you",
  "No show tonight, but don't disappear",
];

const restTeasers = [
  "saving up all my energy for you",
  "you'll want to see what I have planned",
  "tomorrow's going to be worth the wait",
  "I'll make it up to you",
  "good things take time, right?",
  "the next show will be special",
  "building anticipation is half the fun",
  "I promise the comeback is worth it",
  "patience looks good on you",
  "I'm already planning something fun",
];

const restCTAs = [
  "leave me a message, I'll see it 💌",
  "slide into my DMs, I'm still reading",
  "come say hi anyway, I'm online",
  "drop a 🖤 if you'll be back tomorrow",
  "who's going to be first in line?",
  "tell me what you want to see next",
  "I read everything, you know",
  "stay close, I won't be gone long",
];

const restExtras = ["💌", "🖤", "✨", "💜", "🌙", "", "", ""];

function generateRestPost(theme?: string): string {
  const opener = pick(restOpeners);
  const teaser = pick(restTeasers);
  const cta = pick(restCTAs);
  const extra = pick(restExtras);

  let post = `${opener} — ${teaser}. ${cta} ${extra}`.trim();

  if (theme) {
    const themeIntros = [
      `Thinking about: ${theme}. `,
      `Even on my day off: ${theme.toLowerCase()}. `,
      `Resting, but dreaming about ${theme.toLowerCase()}. `,
    ];
    post = pick(themeIntros) + post;
  }

  if (post.length > 200) {
    post = `${opener} — ${teaser}. ${cta}`;
  }
  if (post.length > 200) {
    post = `${opener}. ${cta} ${extra}`;
  }

  return post.slice(0, 200);
}

export function generateTodayPosts(mode: 'work' | 'rest', theme?: string): string[] {
  const gen = mode === 'work' ? generateLivePost : generateRestPost;
  const results: string[] = [];
  const seen = new Set<string>();

  // Generate 3 unique posts
  let attempts = 0;
  while (results.length < 3 && attempts < 20) {
    const post = gen(theme);
    if (!seen.has(post)) {
      seen.add(post);
      results.push(post);
    }
    attempts++;
  }

  // Fallback if somehow we got duplicates
  while (results.length < 3) {
    results.push(gen(theme));
  }

  return results;
}

// ========== FAN RE-ENGAGEMENT MESSAGES ==========

const greetingWarm = [
  "Hey {name},",
  "{name}! There you are.",
  "Well well well — {name}.",
  "Hey stranger,",
  "Look who it is — {name}!",
  "Hi {name} 💋",
  "There's my favorite — {name}.",
  "{name}, I was just thinking about you.",
];

const recallConnection = [
  "It's been a minute since I saw you around.",
  "Missed seeing your name pop up.",
  "Feels like forever since we last chatted.",
  "Your absence has been noticed.",
  "The room just isn't the same without you.",
  "I noticed you haven't been around lately.",
  "It's been too long since your last visit.",
];

const teaseOrFlirt = [
  "I've been looking especially good lately — you'd approve.",
  "I have a new favorite thing and I want to show you.",
  "There's something I've been dying to show my favorites.",
  "I've been extra fun lately, you're missing out.",
  "New vibes, new looks, same obsession with you.",
  "I saved something special for when you come back.",
  "Things have been getting interesting without you here.",
  "I've had so many fun shows lately — yours should be next.",
];

const findomConfidence = [
  "You know where to find me when you're ready to show some love 💅",
  "My tip jar misses you almost as much as I do.",
  "I don't chase, but I do notice who shows up.",
  "Generosity looks really good on you, just saying.",
  "I remember my favorites. Don't make me forget.",
];

const softClose = [
  "Come back soon, okay?",
  "I'll be here when you're ready.",
  "Don't be a stranger.",
  "Miss you already.",
  "Hope to see you soon 💜",
  "Come find me when you're free.",
  "Waiting for you, as always.",
];

function fillTemplate(template: string, name: string): string {
  return template.replace(/\{name\}/g, name);
}

export function generateFanMessage(
  fanName: string,
  _platform: string,
  totalSpent: number,
  daysSinceLastTip: number | null,
  note: string
): string {
  const greeting = fillTemplate(pick(greetingWarm), fanName);
  const recall = pick(recallConnection);
  const tease = pick(teaseOrFlirt);

  // More generous fans get a warmer tone
  const isHighValue = totalSpent >= 200;
  const isLongGone = daysSinceLastTip !== null && daysSinceLastTip >= 14;

  let middle: string;
  if (isHighValue && isLongGone) {
    middle = `${tease} ${pick(findomConfidence)}`;
  } else if (isHighValue) {
    middle = tease;
  } else if (isLongGone) {
    middle = `${recall} ${tease}`;
  } else {
    middle = tease;
  }

  // Add note-based personalization
  let personalTouch = '';
  if (note) {
    const noteLower = note.toLowerCase();
    if (noteLower.includes('shy') || noteLower.includes('тих')) {
      personalTouch = " I promise I don't bite (unless you ask nicely).";
    } else if (noteLower.includes('funny') || noteLower.includes('humor') || noteLower.includes('смеш')) {
      personalTouch = " I've got new jokes, I promise.";
    } else if (noteLower.includes('chat') || noteLower.includes('talk') || noteLower.includes('разговор')) {
      personalTouch = " I'd love to actually talk with you for once.";
    } else if (noteLower.includes('tip') || noteLower.includes('generous') || noteLower.includes('щедр')) {
      personalTouch = " You always know how to make me smile.";
    } else {
      personalTouch = ` I remember you mentioned ${note.slice(0, 30)} — still thinking about it.`;
    }
  }

  const close = pick(softClose);

  const message = `${greeting}\n\n${recall}${personalTouch} ${middle}\n\n${close}`;

  return message.trim();
}
