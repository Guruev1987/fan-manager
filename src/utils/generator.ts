// Local text generator — no API needed
// Uses randomized templates to produce varied, natural-sounding copy

function pick<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function chance(pct: number): boolean {
  return Math.random() * 100 < pct;
}

// ============================================================
// TODAY: LIVE / WORK MODE
// ============================================================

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
  "Showtime, baby",
  "Camera's on and I'm feeling it",
  "Just logged on — who's gonna keep me company?",
  "Live and lonely (not for long, I hope)",
  "The show's starting and you're not here yet",
  "Online, undressed, and unbothered",
  "Just hit the 'go live' button",
  "I'm here. You should be too.",
  "Live session just dropped",
  "Nobody's in my room yet... fix that?",
  "Went live 2 minutes ago, already having fun",
  "My room, my rules, come watch",
  "Broadcasting live and feeling reckless",
  "Hey babe, I'm on",
  "Just started and the energy is already 🔥",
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
  "trying out that new thing you wanted",
  "wearing your favorite color on me",
  "feeling extra bratty tonight",
  "got the lighting just right",
  "new playlist, new mood, new outfit",
  "feeling like your favorite distraction",
  "about to do something I shouldn't",
  "the energy in here is unreal",
  "wearing almost nothing, honestly",
  "in a very playful mood tonight",
  "about to make someone's night",
  "feeling like trouble",
  "the music's perfect, the mood is perfect",
  "just changed into something special",
  "got a new toy I want to show off",
  "feeling like a brat tonight, who's gonna handle me?",
  "the view is *really* good from this angle",
  "already blushing and we just started",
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
  "hop in, I saved you a spot",
  "come entertain me",
  "I'm not gonna last long without attention",
  "who's gonna make me laugh first?",
  "link's in bio, don't overthink it",
  "come say hi or I'll start without you",
  "I'm way more fun in person (well, on camera)",
  "come say hi and I might do that thing you like",
  "stop scrolling and come find me",
  "I'll make it worth your while",
  "the longer you wait, the more I charge 😈",
  "come say hi and I'll say your name",
  "I'm taking requests",
  "first person to tip gets a surprise",
  "come watch before I change my mind",
  "I'm not gonna beg... okay maybe a little",
];

const liveExtras = ["🔥", "💋", "✨", "🖤", "💜", "😈", "👀", "💅", "🫦", "", "", "", ""];

// Alternate full-post structures for variety
const liveShortPunchy = [
  "live. now. come. 🔥",
  "I'm on. You should be watching.",
  "stop what you're doing. I'm live.",
  "online and feeling like your problem 💋",
  "if you're not here in 5 minutes you're missing out",
  "live right now — no spoilers, just come see",
  "broadcasting. thoughts? none. just vibes.",
  "on camera and on your mind, probably",
  "the show's live and so am I ✨",
  "currently: live, loose, and looking for trouble",
  "you scrolling? stop. come watch me instead.",
  "live and in full brat mode tonight 😈",
  "your attention please 🖤 I'm live",
  "live now, don't make me repeat myself",
  "online and already causing problems",
];

const liveQuestionStyle = [
  "who's gonna keep me company tonight? I'm live 💋",
  "guess what I'm wearing? come find out — I'm live",
  "who's first? I'm live and taking requests 🔥",
  "bored and live — who's gonna fix that?",
  "wanna see something fun? I'm already live ✨",
  "who's gonna make me smile first tonight? I'm on 🖤",
  "should I do that thing you all like? I'm live...",
  "guess who's live and feeling reckless? 🫦",
  "who's watching? I'm live and lonely 😈",
  "should I keep this outfit on? come tell me — I'm live",
];

const liveStoryStyle = [
  "just changed into something I shouldn't show on camera... too late, I'm live 💋",
  "my neighbor just knocked and I pretended I wasn't home. I'm live. 🔥",
  "poured myself a glass of wine, hit 'go live', and here we are ✨",
  "spent 20 minutes on this outfit and now I'm live. appreciate me.",
  "just caught my reflection on camera and wow — I'm live, come see why 🖤",
  "my cat just walked across the keyboard and I'm live. chaos energy tonight 😈",
  "lit a candle, put on that playlist, went live. the mood is set 💜",
  "just told myself 'one hour max' and went live. we'll see how that goes 👀",
];

function generateLivePost(theme?: string): string {
  const style = pick(['combo', 'combo', 'combo', 'short', 'question', 'story']);

  let post: string;

  switch (style) {
    case 'short':
      post = pick(liveShortPunchy);
      break;
    case 'question':
      post = pick(liveQuestionStyle);
      break;
    case 'story':
      post = pick(liveStoryStyle);
      break;
    default: {
      const opener = pick(liveOpeners);
      const teaser = pick(liveTeasers);
      const cta = pick(liveCTAs);
      const extra = pick(liveExtras);
      post = `${opener} — ${teaser}. ${cta} ${extra}`.trim();
    }
  }

  if (theme) {
    const themeIntros = [
      `Tonight's vibe: ${theme}. `,
      `Goal for tonight — ${theme}. `,
      `Feeling ${theme.toLowerCase()} energy rn. `,
      `${theme} mode: activated. `,
      `tonight's theme: ${theme.toLowerCase()} 🖤 `,
      `${theme} — that's the energy tonight. `,
    ];
    post = pick(themeIntros) + post;
  }

  if (post.length > 200) {
    post = `${pick(liveOpeners)} — ${pick(liveCTAs)} ${pick(liveExtras)}`;
  }

  return post.slice(0, 200).trim();
}

// ============================================================
// TODAY: REST MODE
// ============================================================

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
  "Not live, but I'm in a mood",
  "Day off and feeling lazy (but cute)",
  "Offline from the camera, not from you",
  "Not on tonight but I'm still your problem 💋",
  "Resting but not gone",
  "No show, but I'm still thinking about what to do tomorrow",
  "Off duty and in my cozy era 🖤",
  "Not live, but still the best notification you'll get today",
  "Skipping the show but not skipping you",
  "Rest day, but I'm still online somewhere",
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
  "resting now, ruling tomorrow",
  "I've got ideas for next time",
  "the break is temporary, the obsession isn't",
  "I'm recharging so I can ruin you properly next time 😈",
  "thinking about what to wear next",
  "I'm offline but I'm still on your mind, admit it",
  "the absence makes the heart want to tip more 💋",
  "use this time to save up for me",
  "I'm resting but my standards aren't",
  "I'll be back before you can handle it",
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
  "go rewatch my last show, I don't mind",
  "leave a tip and I'll know you're thinking of me",
  "send me something sweet, I'll read it tomorrow",
  "don't forget about me just because I'm off",
  "tell me your plans for when I'm back",
  "I'll be watching who stays loyal tonight",
  "go follow me so you don't miss the next one",
  "miss me a little, okay?",
  "use this time to think about what you owe me 💅",
  "write me something nice, I'll need the motivation",
];

const restExtras = ["💌", "🖤", "✨", "💜", "🌙", "😴", "🫦", "", "", "", ""];

// Alternate rest post structures
const restShortPunchy = [
  "off tonight. miss me. 🖤",
  "no show. still your favorite. 💋",
  "resting. thinking of you. that's it. that's the post.",
  "not live. still worth your time ✨",
  "day off. don't forget about me.",
  "offline but still on your mind, probably",
  "no camera tonight. just me, thinking about you 🌙",
  "resting up. you should too. (but think about me first)",
  "not on. but never really off your mind 💜",
  "off duty. still dangerous.",
];

const restQuestionStyle = [
  "not live tonight — but what would you do if I was? 💋",
  "day off. what should I do tomorrow? tell me everything 🖤",
  "not streaming. but if I was, what would you want to see? 👀",
  "I'm off tonight — who's gonna miss me the most?",
  "rest day. but hypothetically... what would you tip for? 😈",
  "not live. but what's your fantasy for when I come back? 💌",
  "off tonight — are you gonna behave or should I worry? 💜",
];

const restStoryStyle = [
  "just got out of the shower, no plans tonight, and I'm thinking about you 🌙",
  "ordered takeout, put on something comfy, and I'm still thinking about tomorrow's show 💋",
  "laying in bed, no camera, but still feeling playful ✨",
  "spent all day planning tomorrow's outfit. you're going to love it 🖤",
  "just canceled my show and now I feel guilty. come make me feel better 💌",
  "made myself tea, lit a candle, and I'm still your problem tonight 💜",
  "not on camera but still checking my phone for you. don't make it weird 😈",
];

function generateRestPost(theme?: string): string {
  const style = pick(['combo', 'combo', 'combo', 'short', 'question', 'story']);

  let post: string;

  switch (style) {
    case 'short':
      post = pick(restShortPunchy);
      break;
    case 'question':
      post = pick(restQuestionStyle);
      break;
    case 'story':
      post = pick(restStoryStyle);
      break;
    default: {
      const opener = pick(restOpeners);
      const teaser = pick(restTeasers);
      const cta = pick(restCTAs);
      const extra = pick(restExtras);
      post = `${opener} — ${teaser}. ${cta} ${extra}`.trim();
    }
  }

  if (theme) {
    const themeIntros = [
      `Thinking about: ${theme}. `,
      `Even on my day off: ${theme.toLowerCase()}. `,
      `Resting, but dreaming about ${theme.toLowerCase()}. `,
      `tomorrow's plan: ${theme.toLowerCase()} 🖤 `,
      `even off the clock, I'm focused on ${theme.toLowerCase()}. `,
    ];
    post = pick(themeIntros) + post;
  }

  if (post.length > 200) {
    post = `${pick(restOpeners)}. ${pick(restCTAs)} ${pick(restExtras)}`;
  }

  return post.slice(0, 200).trim();
}

// ============================================================
// MAIN EXPORT: generate 3 unique posts
// ============================================================

export function generateTodayPosts(mode: 'work' | 'rest', theme?: string): string[] {
  const gen = mode === 'work' ? generateLivePost : generateRestPost;
  const results: string[] = [];
  const seen = new Set<string>();

  let attempts = 0;
  while (results.length < 3 && attempts < 30) {
    const post = gen(theme);
    if (!seen.has(post)) {
      seen.add(post);
      results.push(post);
    }
    attempts++;
  }

  while (results.length < 3) {
    results.push(gen(theme));
  }

  return results;
}

// ============================================================
// FAN RE-ENGAGEMENT MESSAGES
// ============================================================

const greetingWarm = [
  "Hey {name},",
  "{name}! There you are.",
  "Well well well — {name}.",
  "Hey stranger,",
  "Look who it is — {name}!",
  "Hi {name} 💋",
  "There's my favorite — {name}.",
  "{name}, I was just thinking about you.",
  "Oh hey {name}, long time no see 🖤",
  "{name}... I was hoping you'd come back.",
  "There you are, {name}. I missed that name in my notifications.",
  "Hey {name}, it's been a minute ✨",
  "{name}! I was literally just talking about you.",
  "Well if it isn't {name} 💜",
  "Oh {name}, there you are. I was getting worried.",
];

const recallConnection = [
  "It's been a minute since I saw you around.",
  "Missed seeing your name pop up.",
  "Feels like forever since we last chatted.",
  "Your absence has been noticed.",
  "The room just isn't the same without you.",
  "I noticed you haven't been around lately.",
  "It's been too long since your last visit.",
  "I've been wondering where you went.",
  "My favorites list felt incomplete without you.",
  "I keep checking if you've been around.",
  "The chat wasn't the same without your messages.",
  "I noticed you disappeared and I'm not going to pretend I didn't.",
  "Something felt off without you there.",
  "I've been saving some attention just for you.",
  "You've been on my mind lately.",
];

const teaseOrFlirt = [
  "I've been looking especially good lately — you'd approve.",
  "I have a new favorite thing and I want to show you.",
  "There's something I've been dying to show my favorites.",
  "I've been extra fun lately, you're missing out.",
  "New vibes, new looks, same obsession with you.",
  "I saved something special for when you come back.",
  "Things have been getting interesting without you here.",
  "I've been trying out new things and I need your opinion.",
  "The shows have been insane lately. You'd love it.",
  "I got a new outfit that made me think of you.",
  "I've been in such a playful mood lately, you'd love this version of me.",
  "I've been waiting for the right moment to show you something.",
  "My last few shows were *something else*. You should've been there.",
  "I've been feeling so confident lately — it's almost unfair.",
  "I've got a new side I've been showing my favorites. You should see it.",
  "I keep almost going live just hoping you'd show up.",
  "I've been extra bratty lately. You'd either love it or fear it 😈",
  "The things I've been up to... you're not ready.",
  "I've been having so much fun, it's almost rude you're not here.",
  "I'm basically a different person now — the good kind.",
];

const findomConfidence = [
  "You know where to find me when you're ready to show some love 💅",
  "My tip jar misses you almost as much as I do.",
  "I don't chase, but I do notice who shows up.",
  "Generosity looks really good on you, just saying.",
  "I remember my favorites. Don't make me forget.",
  "I know you've been thinking about it. Just do it 💋",
  "You know the way. I'll be waiting.",
  "I don't need to remind you what you owe my attention, do I? 😈",
  "The best way to say 'I missed you' is through the screen 💜",
  "I'm not saying you owe me... but you kind of do 💅",
  "A certain someone hasn't shown their appreciation lately...",
  "I notice who comes back. And who doesn't.",
  "You know how to get my attention. You've done it before.",
  "I'm not keeping score... okay I am. Come fix your number 🖤",
];

const softClose = [
  "Come back soon, okay?",
  "I'll be here when you're ready.",
  "Don't be a stranger.",
  "Miss you already.",
  "Hope to see you soon 💜",
  "Come find me when you're free.",
  "Waiting for you, as always.",
  "You know I'm always worth the visit.",
  "I'll be thinking about you.",
  "Don't keep me waiting too long 💋",
  "See you soon? 🖤",
  "I'll save you a spot.",
  "Come back before I start charging for missing me 😈",
  "Until next time, babe ✨",
  "I'm not going anywhere. But you should come back.",
];

const midEnergy = [
  "Things have been wild without you here.",
  "You're missing the best era of me rn.",
  "I've leveled up since you were last here.",
  "The energy's been different lately — in the best way.",
  "I've been having so much fun, it feels wrong you're not here.",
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
  const isHighValue = totalSpent >= 200;
  const isMediumValue = totalSpent >= 50 && totalSpent < 200;
  const isLongGone = daysSinceLastTip !== null && daysSinceLastTip >= 14;
  const isVeryLongGone = daysSinceLastTip !== null && daysSinceLastTip >= 30;
  const isRecentGone = daysSinceLastTip !== null && daysSinceLastTip >= 7 && daysSinceLastTip < 14;

  // Personal touch based on note
  let personalTouch = '';
  if (note) {
    const noteLower = note.toLowerCase();
    if (noteLower.includes('shy') || noteLower.includes('тих') || noteLower.includes('стесн')) {
      personalTouch = pick([
        " I promise I don't bite (unless you ask nicely).",
        " No pressure, just vibes. Come as you are.",
        " I'm actually really easy to talk to, I promise.",
        " Don't be shy — I love a quiet one 🖤",
      ]);
    } else if (noteLower.includes('funny') || noteLower.includes('humor') || noteLower.includes('смеш') || noteLower.includes('шут')) {
      personalTouch = pick([
        " I've got new jokes, I promise.",
        " I'm even funnier in person. Come verify.",
        " My humor has upgraded since you were last here.",
        " I've been working on my material. You'll laugh, I guarantee it.",
      ]);
    } else if (noteLower.includes('chat') || noteLower.includes('talk') || noteLower.includes('разговор') || noteLower.includes('общ')) {
      personalTouch = pick([
        " I'd love to actually talk with you for once.",
        " I've been wanting a real conversation. You in?",
        " Let's actually catch up properly next time.",
        " I miss our chats. Come back and tell me everything.",
      ]);
    } else if (noteLower.includes('tip') || noteLower.includes('generous') || noteLower.includes('щедр')) {
      personalTouch = pick([
        " You always know how to make me smile.",
        " Your generosity hasn't been forgotten 💋",
        " I remember how sweet you've been. Come back for more.",
        " You've always had the best taste 💅",
      ]);
    } else if (noteLower.includes('dom') || noteLower.includes('brat') || noteLower.includes('findom')) {
      personalTouch = pick([
        " I've been extra bratty lately. You'd either love it or fear it 😈",
        " I've been in my brat era and it's only getting worse (better).",
        " I'm more trouble than ever now. Come handle it.",
        " I've been waiting for someone who can keep up. Sound like you? 💅",
      ]);
    } else {
      personalTouch = ` I remember you mentioned ${note.slice(0, 40)} — still thinking about it.`;
    }
  }

  // Build message based on fan profile
  let body = '';

  if (isVeryLongGone) {
    // Very long gone — warm but confident
    const recall = pick(recallConnection);
    const tease = pick(teaseOrFlirt);
    const close = pick(softClose);
    body = `${recall}${personalTouch}\n\n${tease}\n\n${close}`;
  } else if (isLongGone && isHighValue) {
    // Long gone + high value — findom energy
    const tease = pick(teaseOrFlirt);
    const findom = pick(findomConfidence);
    const close = pick(softClose);
    body = `${tease}${personalTouch}\n\n${findom}\n\n${close}`;
  } else if (isLongGone) {
    // Long gone, regular fan
    const recall = pick(recallConnection);
    const tease = pick(teaseOrFlirt);
    const close = pick(softClose);
    body = `${recall}${personalTouch}\n\n${tease}\n\n${close}`;
  } else if (isRecentGone && isHighValue) {
    // Recently gone, high value — playful nudge
    const mid = pick(midEnergy);
    const findom = pick(findomConfidence);
    const close = pick(softClose);
    body = `${mid}${personalTouch}\n\n${findom}\n\n${close}`;
  } else if (isRecentGone && isMediumValue) {
    // Recently gone, medium value — warm tease
    const mid = pick(midEnergy);
    const tease = pick(teaseOrFlirt);
    const close = pick(softClose);
    body = `${mid}${personalTouch}\n\n${tease}\n\n${close}`;
  } else if (isHighValue) {
    // High value, recently active — keep it warm
    const tease = pick(teaseOrFlirt);
    const close = pick(softClose);
    body = `${tease}${personalTouch}\n\n${close}`;
  } else {
    // Default / newer fan
    const tease = pick(teaseOrFlirt);
    const close = pick(softClose);
    body = `${tease}${personalTouch}\n\n${close}`;
  }

  const message = `${greeting}\n\n${body}`;
  return message.trim();
}
