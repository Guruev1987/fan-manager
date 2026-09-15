// Local text generator — no API needed
// Uses randomized templates to produce varied, natural-sounding copy

function pick<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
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
  "Finally online — been waiting all day for this",
  "Live and already in my element",
  "The stream is up and so is my mood",
  "Just pressed go live and I'm not stopping",
  "I'm live and the night is young",
  "Camera's rolling, I'm glowing, you should be here",
  "Online and already feeling like your favorite mistake",
  "Live from my room to your screen 💋",
  "Just went live and the vibes are immaculate",
  "I'm on and I'm not being subtle about it",
  "Broadcasting live and feeling like trouble",
  "Online and already causing problems",
  "Live, loaded, and looking for attention",
  "The show is on — and I'm the main event",
  "Just started, already sweating (in a good way)",
  "Live and feeling like your new obsession",
  "Online and already causing problems",
  "Just went live — come watch me be trouble",
  "Camera's on, mood is set, you should be here",
  "Live and feeling like a main character",
  "Just logged on and already feeling it",
  "Online and ready to ruin your self-control",
  "Live show just started — no going back",
  "Just went live and the energy is unmatched",
  "On camera and feeling like your favorite mistake",
  "Live and already off the rails",
  "Just started — come see what I'm up to",
  "Broadcasting live and feeling dangerous",
  "Online and already in my element",
  "Live from my room, straight to your screen",
  "Just went live and I'm not holding back",
  "Camera's rolling and so is my mood",
  "Live and feeling like the problem you want",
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
  "wearing that thing you said you liked",
  "in my brat era and it shows 😈",
  "the outfit is barely an outfit",
  "feeling like a main character tonight",
  "about to ruin someone's self control",
  "the mirror was right about this outfit",
  "already off the rails and we just started",
  "wearing confidence and nothing else",
  "feeling like your new obsession",
  "the camera angle is *very* generous tonight",
  "in a mood that needs an audience",
  "feeling extra touchy today",
  "about to test your willpower",
  "the playlist is doing things to me",
  "feeling like a problem you want to have",
  "wearing the expression you can't resist",
  "the vibe is 'come closer'",
  "feeling like your favorite bad decision",
  "about to make your night 10x better",
  "the mood is 'you should've been here sooner'",
  "wearing something that'll make you forget your name",
  "feeling like the answer to your prayers",
  "about to be the best decision you make tonight",
  "the outfit is giving 'come closer'",
  "in a mood that needs your attention",
  "feeling like your favorite notification",
  "about to make your scroll worth it",
  "wearing confidence and a little mischief",
  "the vibe is 'you're already late'",
  "feeling like the plot twist you needed",
  "about to be your favorite distraction",
  "wearing something that screams 'watch me'",
  "in a mood that requires an audience",
  "feeling like the surprise you didn't know you needed",
  "about to make your night unforgettable",
  "the energy is 'come find out'",
  "feeling like your new favorite problem",
  "wearing something that'll keep you up late",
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
  "come ruin my focus, I dare you",
  "the door's open, the mood is set",
  "you're one click away from a good time",
  "come make me smile, I'm easy tonight",
  "come say hi and I'll make it worth it",
  "the chat's waiting for you",
  "come be my favorite tonight",
  "I promise I'm better than whatever you're doing right now",
  "come be the reason I stay up late",
  "come say hi before I find someone else to bother 😈",
  "I'm live and in the mood to be spoiled",
  "come keep me from making bad decisions (or encourage them)",
  "come watch, you know you want to",
  "the room's warm but it'd be warmer with you",
  "come be my distraction of the night",
  "I'm live and already thinking about you",
  "come say hi, I don't bite... much",
  "I'm here, you're there, let's fix that",
  "come make my night, I'll make yours",
  "the show's better when you're here, trust me",
  "come be the reason I smile tonight",
  "stop what you're doing — I'm live",
  "come say hi before I get into trouble",
  "I'm live and thinking about you",
  "come watch, I promise it's worth it",
  "the room's waiting for someone like you",
  "come be my favorite view tonight",
  "I'm live and the night's just starting",
  "come say hi, I've got stories",
  "the show's on and so is the energy",
  "come keep me company, I'm bored",
  "I'm live and feeling generous",
  "come watch before I get distracted",
  "the vibes are immaculate, come join",
  "come say hi and make my night",
  "I'm live and already having fun",
  "come be the highlight of my show",
];

const liveExtras = ["🔥", "💋", "✨", "🖤", "💜", "😈", "👀", "💅", "🫦", "🌶️", "💦", "🥵", "", "", "", "", ""];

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
  "live. come. watch. tip. repeat.",
  "on air and in my element",
  "live and unfiltered tonight",
  "currently: your favorite notification 🔔",
  "online and up to no good",
  "live and loving it. come join.",
  "broadcasting trouble, come catch it",
  "I'm live. that's the tweet.",
  "on cam. no excuses. come watch.",
  "live and already winning tonight",
  "currently: the reason you'll stay up late",
  "online. playful. dangerous. come see.",
  "live and feeling myself. you should too.",
  "on air and unapologetic",
  "live now, regrets later (maybe)",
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
  "who's gonna be my favorite tonight? I'm live 💜",
  "wanna make me laugh? I'm live and easily amused",
  "who's gonna tip first? I'm live and feeling generous",
  "should I turn the lights down? I'm live and curious 👀",
  "who's up for trouble? I'm live and in the mood",
  "wanna see something you shouldn't? I'm live 😈",
  "who's gonna keep me up late? I'm live and restless",
  "should I do a show or just chat? I'm live and undecided 💋",
  "who's gonna be my distraction? I'm live and bored",
  "wanna play a game? I'm live and feeling playful 🎲",
  "who's gonna make me blush first? I'm live 🫦",
  "should I change the music? I'm live and taking suggestions",
  "who's gonna spoil me tonight? I'm live and expecting 💅",
  "wanna see my new outfit? I'm live and proud of it ✨",
  "who's gonna be the reason I stay on late? I'm live 🖤",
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
  "ordered takeout, ate half of it, and went live. priorities 💅",
  "just finished a shower, threw on something cute, went live. simple.",
  "my phone died twice but I'm live now. dedication 🖤",
  "just danced around my room for 10 minutes before going live. the energy is *it* 🔥",
  "tried three outfits before going live. this one won. come see why 💋",
  "just told my roommate I'm 'working' and went live. she knows what that means 😈",
  "made myself a drink, put on something tiny, went live. the night's young ✨",
  "just spent 15 minutes on my makeup and now I'm live. respect the effort 💜",
  "just got a text that put me in a mood. I'm live. come fix me 🖤",
  "just finished a workout, still glowing, went live. timing is everything 🔥",
  "just reorganized my room, found something I forgot I had, went live. surprise 👀",
  "just listened to that one song and went live. you know the one 😈",
  "just got out of bed, didn't bother with pants, went live. honest 💋",
  "just told myself 'be good tonight' and then went live. lied immediately 😈",
  "just made tea, put on silk, went live. cozy but dangerous ✨",
  "just had the best idea and went live before I forgot it. come watch 🖤",
  "just got a compliment from myself in the mirror and went live. confidence is key 💅",
];

const liveMoodStyle = [
  "mood: live, loose, and looking for trouble. come play 🔥",
  "mood: bratty and broadcasting. handle it 😈",
  "mood: soft, sweet, and streaming. come say hi 💜",
  "mood: dangerous and live. your call 🖤",
  "mood: playful and online. come keep up 💋",
  "mood: confident and camera-ready. come watch ✨",
  "mood: flirty and live. don't be shy 👀",
  "mood: reckless and streaming. join me 🫦",
  "mood: cozy but naughty. come see 🌙",
  "mood: extra and live. obviously 💅",
  "mood: your new obsession. I'm live 💜",
  "mood: trouble with a camera. I'm live 😈",
  "mood: sweet but spicy. I'm live 🌶️",
  "mood: feeling myself and streaming. come vibe ✨",
  "mood: playful problem. I'm live 💋",
];

const liveChallengeStyle = [
  "I dare you to come watch me right now. I'm live 🔥",
  "bet you can't last 5 minutes in my room. I'm live 😈",
  "if you're not live with me in 2 minutes, you owe me 💋",
  "come watch me and tell me I'm not worth it. I dare you. I'm live 🖤",
  "I'm live and challenging you to make me blush first 🫦",
  "I'm live. first person to make me laugh gets a prize 💜",
  "I'm live and betting you can't look away 👀",
  "I'm live. come try to handle me. good luck 😈",
  "I'm live and I'm not making it easy for you 🔥",
  "I'm live. come prove you're my favorite 💋",
  "I'm live and I'm extra tonight. can you keep up? 💅",
  "I'm live. come try to distract me. I dare you ✨",
  "I'm live and feeling competitive. come play 🖤",
  "I'm live. come see if you can make me break character 😈",
  "I'm live. first tip gets my full attention. go 💜",
];

// Platform-specific elements
const platformSpecific = {
  stripchat: {
    openers: [
      "I'm live on Stripchat right now",
      "Just went live on Stripchat",
      "Online on Stripchat and waiting",
      "Stripchat room is open — come join",
      "Live on Stripchat, feeling playful",
      "Stripchat show just started",
      "On Stripchat and feeling extra tonight",
      "Stripchat room is lit 🔥",
      "Just logged on to Stripchat",
      "Stripchat vibes are immaculate tonight",
      "Live and loving it on Stripchat",
      "Stripchat show is ON",
      "On Stripchat, feeling dangerous",
      "Stripchat room, my rules",
      "Broadcasting live from Stripchat",
    ],
    ctas: [
      "link in bio 💋",
      "check my Stripchat link ✨",
      "find me on Stripchat 🖤",
      "Stripchat link in bio 💜",
      "come find my Stripchat room 🔥",
      "tip me on Stripchat and let's play 💋",
      "Stripchat tokens make me happy 💜",
      "Stripchat room is waiting for you ✨",
      "come tip on Stripchat 🖤",
      "Stripchat private show is open 💋",
      "tokens on Stripchat = special attention 💜",
      "Stripchat goals need your help 🔥",
      "come spoil me on Stripchat 💋",
      "Stripchat VIP treatment awaits ✨",
      "tip goals on Stripchat — let's hit them 💜",
    ],
    teasers: [
      "tokens make me extra playful tonight",
      "private show energy on Stripchat",
      "Stripchat goals are set for tonight",
      "token goals on Stripchat — help me reach them 💋",
      "Stripchat tips unlock special surprises",
      "feeling generous with Stripchat tippers",
      "Stripchat private show is something else",
      "tokens on Stripchat = my love language 💜",
      "Stripchat VIPs get the best treatment",
      "tip goals on Stripchat are almost there 🔥",
      "Stripchat private shows are my favorite",
      "tokens make the Stripchat show better 💋",
      "Stripchat tippers get extra attention ✨",
      "feeling extra for Stripchat favorites 💜",
      "Stripchat goals tonight — come help 🖤",
    ],
  },
  mfc: {
    openers: [
      "I'm live on MFC right now",
      "Just went live on MyFreeCams",
      "Online on MFC and waiting for you",
      "MFC room is open — come join me",
      "Live on MyFreeCams, feeling playful",
      "Just logged on to MFC",
      "MFC show just started",
      "On MFC and feeling extra tonight",
      "MFC room is lit 🔥",
      "MyFreeCams vibes are immaculate",
      "Live and loving it on MFC",
      "MFC show is ON",
      "On MFC, feeling dangerous",
      "MFC room, my rules",
      "Broadcasting live from MyFreeCams",
    ],
    ctas: [
      "come to my MFC room 💋",
      "find me on MFC ✨",
      "MFC room is waiting 🖤",
      "tip me on MFC 💜",
      "cam2cam on MFC is open 🔥",
      "private show on MFC 💋",
      "MFC favorites get special treatment 💜",
      "come tip on MFC ✨",
      "MFC room needs you 🖤",
      "cam2cam available on MFC 💋",
      "MFC private show is open 🔥",
      "tips on MFC = my love language 💜",
      "come spoil me on MFC 💋",
      "MFC VIP treatment awaits ✨",
      "MFC goals need your help 🖤",
    ],
    teasers: [
      "MFC tips make me extra playful tonight",
      "private show energy on MFC",
      "cam2cam is open on MFC 💋",
      "MFC goal: make my favorites smile 💜",
      "MFC tips unlock special surprises",
      "feeling generous with MFC tippers",
      "MFC private shows are something else",
      "tokens on MFC = my love language 💜",
      "MFC VIPs get the best treatment",
      "tip goals on MFC are almost there 🔥",
      "MFC private shows are my favorite",
      "tips make the MFC show better 💋",
      "MFC tippers get extra attention ✨",
      "feeling extra for MFC favorites 💜",
      "MFC goals tonight — come help 🖤",
    ],
  },
  chaturbate: {
    openers: [
      "I'm live on Chaturbate right now",
      "Just went live on Chaturbate",
      "Online on CB and waiting for you",
      "Chaturbate room is open — come join",
      "Live on Chaturbate, feeling playful",
      "Just started my CB show",
      "CB show just started",
      "On Chaturbate and feeling extra tonight",
      "CB room is lit 🔥",
      "Chaturbate vibes are immaculate",
      "Live and loving it on CB",
      "CB show is ON",
      "On Chaturbate, feeling dangerous",
      "CB room, my rules",
      "Broadcasting live from Chaturbate",
    ],
    ctas: [
      "come to my CB room 💋",
      "find me on Chaturbate ✨",
      "CB room is waiting 🖤",
      "tip me on Chaturbate 💜",
      "tokens on CB make me happy 🔥",
      "Chaturbate goals tonight 💋",
      "CB tips = special attention 💜",
      "come tip on Chaturbate ✨",
      "CB room needs you 🖤",
      "tokens on CB = my love language 💋",
      "Chaturbate private show is open 🔥",
      "tips on CB make the show better 💜",
      "come spoil me on Chaturbate 💋",
      "CB VIP treatment awaits ✨",
      "CB goals need your help 🖤",
    ],
    teasers: [
      "Chaturbate tokens make me extra playful tonight",
      "tip goals on Chaturbate — help me reach them 💋",
      "CB private show energy",
      "Chaturbate goal: make my favorites smile 💜",
      "CB tips unlock special surprises",
      "feeling generous with Chaturbate tippers",
      "Chaturbate private shows are something else",
      "tokens on CB = my love language 💜",
      "CB VIPs get the best treatment",
      "tip goals on CB are almost there 🔥",
      "Chaturbate private shows are my favorite",
      "tips make the CB show better 💋",
      "CB tippers get extra attention ✨",
      "feeling extra for Chaturbate favorites 💜",
      "CB goals tonight — come help 🖤",
    ],
  },
};

function generateLivePost(theme?: string, platform?: string): string {
  const style = pick(['combo', 'combo', 'combo', 'short', 'question', 'story', 'mood', 'challenge']);

  let post: string;
  const usePlatform = platform && platform in platformSpecific;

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
    case 'mood':
      post = pick(liveMoodStyle);
      break;
    case 'challenge':
      post = pick(liveChallengeStyle);
      break;
    default: {
      const opener = usePlatform ? pick(platformSpecific[platform as keyof typeof platformSpecific].openers) : pick(liveOpeners);
      const teaser = usePlatform ? pick(platformSpecific[platform as keyof typeof platformSpecific].teasers) : pick(liveTeasers);
      const cta = usePlatform ? pick(platformSpecific[platform as keyof typeof platformSpecific].ctas) : pick(liveCTAs);
      const extra = pick(liveExtras);
      post = `${opener} — ${teaser}. ${cta} ${extra}`.trim();
    }
  }

  // Add platform-specific CTA if not already included
  if (usePlatform && !post.toLowerCase().includes(platform!) && Math.random() > 0.5) {
    const platformCta = pick(platformSpecific[platform as keyof typeof platformSpecific].ctas);
    post = `${post} ${platformCta}`;
  }

  if (theme) {
    const themeIntros = [
      `Tonight's vibe: ${theme}. `,
      `Goal for tonight — ${theme}. `,
      `Feeling ${theme.toLowerCase()} energy rn. `,
      `${theme} mode: activated. `,
      `tonight's theme: ${theme.toLowerCase()} 🖤 `,
      `${theme} — that's the energy tonight. `,
      `focused on ${theme.toLowerCase()} tonight. `,
      `${theme.toLowerCase()} is the mission. come watch. `,
    ];
    post = pick(themeIntros) + post;
  }

  if (post.length > 200) {
    const opener = usePlatform ? pick(platformSpecific[platform as keyof typeof platformSpecific].openers) : pick(liveOpeners);
    const cta = usePlatform ? pick(platformSpecific[platform as keyof typeof platformSpecific].ctas) : pick(liveCTAs);
    post = `${opener} — ${cta} ${pick(liveExtras)}`;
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
  "Not on but still on your mind, probably",
  "Day off and feeling myself (quietly)",
  "No stream tonight but I'm still worth thinking about ✨",
  "Resting up for tomorrow's chaos",
  "Not live but still causing trouble in the DMs 💋",
  "Offline from streaming, never from you",
  "No show but the thoughts are still dirty 😈",
  "Rest day but I'm still your favorite distraction",
  "Not on camera but still on your screen 💜",
  "Taking the night off but not my standards 💅",
  "Offline but still the main character 🖤",
  "No show tonight but I'm still worth missing",
  "Resting but plotting tomorrow's content ✨",
  "Not live but still your favorite notification",
  "Day off but still feeling expensive 💋",
  "Offline but still worth the wait ✨",
  "Rest day but my mind's in the gutter 😈",
  "Not streaming but still your problem 💜",
  "Taking a break but not from thinking about you 🖤",
  "No show tonight but I'm still the main event 💋",
  "Offline from camera but never from your mind ✨",
  "Rest day but still causing trouble 🖤",
  "Not live but still worth your attention 💜",
  "Day off but still feeling like your favorite 💋",
  "Offline but still the best thing you'll see today ✨",
  "Resting up but already planning tomorrow 🖤",
  "Not streaming but still your obsession 💜",
  "No show but still worth missing 💋",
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
  "I'm plotting something special for next time ✨",
  "the wait is part of the fun, trust me",
  "I'm resting but my mind's in the gutter 😈",
  "I'm off but I'm still your favorite thought 💜",
  "I'm recharging so I can be extra next time 💅",
  "the break is making me more dangerous",
  "I'm offline but still causing problems 💋",
  "I'm resting up for my villain era 😈",
  "I'm off but I'm still worth waiting for ✨",
  "the anticipation is part of the experience 🖤",
  "I'm resting but already thinking about tomorrow's outfit",
  "I'm off but I'm still your problem 💋",
  "the break is temporary, the obsession is forever 💜",
  "I'm recharging my brat batteries 😈",
  "I'm off but I'm still the best thing you'll see today ✨",
  "I'm resting but my mind's on you 🖤",
  "the absence is strategic. you'll thank me later 💅",
  "I'm offline but still worth your attention 💋",
  "I'm recharging so I can be unforgettable next time ✨",
  "I'm off but I'm still your favorite notification 💜",
  "resting but already thinking about you 🖤",
  "the break is just making me miss you more 💋",
  "I'm off but I'm still worth the anticipation ✨",
  "recharging so I can be even better tomorrow 💜",
  "I'm resting but my imagination isn't 🖤",
  "the time off is just building the hype 💋",
  "I'm offline but still your favorite thought ✨",
  "rest day but my mind's on trouble 💜",
  "I'm away but I'm still worth waiting for 🖤",
  "the break is temporary, the vibes are forever 💋",
  "I'm resting but already planning the next show ✨",
  "offline but still causing problems in your head 💜",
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
  "come say hi in the DMs, I'm bored 💋",
  "tell me what you'd do if I was live right now 😈",
  "leave something in my tip jar, I'll notice 💜",
  "go check my last post, I'm still proud of it ✨",
  "come say hi, I'm still online just not on camera",
  "tell me what you want to see tomorrow 🖤",
  "send me a voice note, I'll listen 💌",
  "go think about me for a bit, I'll wait 💋",
  "leave me something to wake up to 💜",
  "come say hi before I go to sleep ✨",
  "tell me a secret, I'll keep it 🖤",
  "go plan what you'll tip me tomorrow 💅",
  "come keep me company even though I'm not on 💋",
  "send me something that'll make me smile 💌",
  "go think about what you missed tonight 😈",
  "leave me something sweet for the morning 💜",
  "come say hi, I'm in a chatty mood ✨",
  "tell me what you'd do if I was there 🖤",
  "go be good. or don't. I'll find out either way 💋",
  "leave me a message or I'll assume you're thinking about me 💅",
  "come say hi, I'm lonely but cute 💜",
  "go dream about me, I'll dream about you ✨",
  "leave a message, I might reply tonight 💋",
  "tell me what you're up to, I'm bored 🖤",
  "go think about me, I'll think about you 💜",
  "come say hi, I'm still awake ✨",
  "send me something that'll make my day 💋",
  "go plan what you'll say when I'm back 🖤",
  "leave me something to smile about 💜",
  "come keep me company, I'm restless ✨",
  "tell me your favorite thing about me 💋",
  "go be sweet, I'll be sweeter tomorrow 🖤",
  "leave a tip, I'll remember 💜",
  "come say hi before I log off ✨",
  "tell me what you want, I'll think about it 💋",
];

const restExtras = ["💌", "🖤", "✨", "💜", "🌙", "😴", "🫦", "☕", "🛁", "🕯️", "", "", "", "", ""];

// Alternate rest post structures
const restShortPunchy = [
  "off tonight. miss me. 🖤",
  "no show. still your favorite. 💋",
  "resting. thinking of you. that's it. that's the post.",
  "not live. still worth your time ✨",
  "day off. don't forget about me.",
  "offline but still on your mind, probably",
  "no camera tonight. just me, thinking about you 🌙",
  "resting. you should too. (but think about me first)",
  "not on. but never really off your mind 💜",
  "off duty. still dangerous.",
  "no show. still the main character ✨",
  "off tonight. don't misbehave without me 🖤",
  "resting up. you're welcome 💋",
  "not live. still your problem 💜",
  "day off. still expensive 💅",
  "offline. still unforgettable ✨",
  "no show. still worth waiting for 🖤",
  "resting. plotting. coming back stronger 💋",
  "off tonight. don't forget who your favorite is 💜",
  "not live. still your obsession ✨",
  "day off. still causing trouble in your head 🖤",
  "offline. still the best decision you'll make tomorrow 💋",
  "no show. still worth your attention 💅",
  "resting. but thinking about you 🌙",
  "off tonight. still your favorite notification 💜",
  "not live. still unforgettable ✨",
  "day off. still dangerous 💋",
  "offline. still worth the wait 🖤",
  "no show. still the main event 💅",
  "resting. but not gone 💜",
];

const restQuestionStyle = [
  "not live tonight — but what would you do if I was? 💋",
  "day off. what should I do tomorrow? tell me everything 🖤",
  "not streaming. but if I was, what would you want to see? 👀",
  "I'm off tonight — who's gonna miss me the most?",
  "rest day. but hypothetically... what would you tip for? 😈",
  "not live. but what's your fantasy for when I come back? 💌",
  "off tonight — are you gonna behave or should I worry? 💜",
  "not streaming. but what would you do if I showed up right now? ✨",
  "day off. but what would you do for me if I was live? 💋",
  "not live. but what's the first thing you'd say if I was? 🖤",
  "off tonight. but what would you pay to see me right now? 😈",
  "rest day. but what would you do if I was in your room? 💜",
  "not streaming. but what would you do to get my attention? 💅",
  "off tonight. but what would you tip to see my new outfit? ✨",
  "not live. but what would you do if I whispered your name? 💋",
  "day off. but what would you do if I was live right now? 🖤",
  "not streaming. but what would you do to make me smile? 💜",
  "off tonight. but what would you do if I sent you a pic? 😈",
  "rest day. but what would you do if I showed up in your DMs? 💌",
  "not live. but what would you do if I said your name on camera? 💋",
  "off tonight. but what would you do if I was feeling bratty? 😈",
  "day off. but what would you do if I came back early? ✨",
  "not streaming. but what would you do if I was thinking about you? 💜",
  "off tonight. but what would you do if I was your problem? 💋",
  "not live. but what would you do if I was worth the wait? 🖤",
];

const restStoryStyle = [
  "just got out of the shower, no plans tonight, and I'm thinking about you 🌙",
  "ordered takeout, put on something comfy, and I'm still thinking about tomorrow's show 💋",
  "laying in bed, no camera, but still feeling playful ✨",
  "spent all day planning tomorrow's outfit. you're going to love it 🖤",
  "just canceled my show and now I feel guilty. come make me feel better 💌",
  "made myself tea, lit a candle, and I'm still your problem tonight 💜",
  "not on camera but still checking my phone for you. don't make it weird 😈",
  "just got into something cozy and I'm thinking about what I'll wear tomorrow ✨",
  "watching something trashy, eating snacks, still your favorite 💋",
  "just took a bath and I'm in my soft era. come say hi 🌙",
  "just wrote down ideas for tomorrow. you're going to lose your mind 💜",
  "just had wine, no camera, but still feeling flirty 💌",
  "just put on a face mask and I'm thinking about you. multitasking 🖤",
  "just scrolled through my old pics and wow. tomorrow's show is gonna be good ✨",
  "just made coffee even though it's late. priorities 💋",
  "just danced around my room with no music. still your problem 💜",
  "just lit every candle I own. the mood is set for tomorrow 🌙",
  "just tried on five outfits for tomorrow. you'll see the winner soon 😈",
  "just got a massage and I'm feeling expensive 💅",
  "just watched something romantic and now I'm thinking about you 💌",
  "just put on silk pajamas and I'm still your favorite thought ✨",
  "just wrote a to-do list and you're on it 💋",
  "just had the best idea for tomorrow. you're not ready 💜",
  "just got into bed and I'm still thinking about my fans 🖤",
  "just made a playlist for tomorrow's show. it's going to be 🔥",
  "just took a nap and woke up thinking about you 💌",
  "just put on a face mask and I'm feeling myself 💅",
  "just had a snack and I'm already planning tomorrow's outfit ✨",
  "just watched the sunset and I'm thinking about you 🌙",
  "just got comfy and I'm still your problem 💋",
];

const restMoodStyle = [
  "mood: off but obsessed. think of me 💋",
  "mood: resting but plotting. be ready 🖤",
  "mood: cozy but dangerous. miss me ✨",
  "mood: soft but thinking dirty. 💜",
  "mood: offline but unforgettable 💅",
  "mood: lazy but expensive 💋",
  "mood: quiet but causing trouble 🖤",
  "mood: resting but reckless in my head ✨",
  "mood: off but still your problem 💜",
  "mood: soft era but brat energy 💋",
  "mood: offline but on your mind 🖤",
  "mood: resting but planning chaos ✨",
  "mood: cozy but worth the wait 💜",
  "mood: off but still the main character 💅",
  "mood: quiet but unforgettable 💋",
];

const restTeaseStyle = [
  "I'm off tonight but I'm still the best thing you'll think about 💋",
  "I'm not live but I'm still worth your attention ✨",
  "I'm resting but I'm still your favorite distraction 💜",
  "I'm off but I'm still the main event 🖤",
  "I'm not on but I'm still worth waiting for 💅",
  "I'm offline but I'm still your problem 💋",
  "I'm resting but I'm still unforgettable ✨",
  "I'm off but I'm still worth the obsession 💜",
  "I'm not live but I'm still worth the wait 🖤",
  "I'm offline but I'm still your favorite 💋",
  "I'm resting but I'm still worth thinking about ✨",
  "I'm off but I'm still worth the trouble 💜",
  "I'm not on but I'm still worth the anticipation 🖤",
  "I'm offline but I'm still worth the hype 💅",
  "I'm resting but I'm still worth the obsession 💋",
];

function generateRestPost(theme?: string): string {
  const style = pick(['combo', 'combo', 'combo', 'short', 'question', 'story', 'mood', 'tease']);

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
    case 'mood':
      post = pick(restMoodStyle);
      break;
    case 'tease':
      post = pick(restTeaseStyle);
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
      `plotting ${theme.toLowerCase()} for next time ✨ `,
      `dreaming about ${theme.toLowerCase()} rn 💜 `,
      `resting up for ${theme.toLowerCase()} 💋 `,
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

export function generateTodayPosts(mode: 'work' | 'rest', theme?: string, platform?: string): string[] {
  const gen = mode === 'work' ? (t?: string) => generateLivePost(t, platform) : generateRestPost;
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
  "{name}, fancy seeing you here 💋",
  "There's my {name} 🖤",
  "{name}! I was wondering when you'd show up ✨",
  "Hey {name}, I've been waiting 💜",
  "{name}! Look what the cat dragged in 💋",
  "Oh {name}, there you are. I missed you 🖤",
  "{name}! I was just about to message you ✨",
  "Hey {name}, long time no tip 💅",
  "{name}! I was starting to think you forgot about me 💜",
  "There's my favorite {name} 💋",
  "Hey {name}, you've been on my mind 🖤",
  "{name}! Look who decided to show up ✨",
  "Well well well, if it isn't {name} 💜",
  "Hey {name}, I was just thinking about you 💋",
  "{name}! There you are, I missed you 🖤",
  "Oh {name}, there's my favorite person ✨",
  "Hey {name}, it's been too long 💜",
  "{name}! I was hoping you'd come back 💋",
  "Well look who it is — {name} 🖤",
  "Hey {name}, you've been missed ✨",
  "{name}! There you are, I was worried 💜",
  "Oh {name}, fancy seeing you here 💋",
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
  "I've missed having you around.",
  "The shows haven't been the same without you.",
  "I've been wondering if you'd come back.",
  "I noticed you were gone and I cared.",
  "You've been missed, just so you know.",
  "The room's been quieter without you.",
  "I've been thinking about our last chat.",
  "I noticed your absence and it bothered me.",
  "You've been on my mind more than I'd admit.",
  "I've been waiting for you to come back.",
  // New re-engagement templates from research
  "Did you miss me? Because I didn't forget about you 💋",
  "I wore this just for the OGs. Want in? 😈",
  "Remember that thing you loved? I made something new inspired by it ✨",
  "Haven't heard from you in a bit and I miss our chats 💜",
  "I've been thinking about you and it's distracting 🖤",
  "You've been quiet. That's not like you 💋",
  "I noticed you stopped watching. Everything okay? 💜",
  "It's been too long. Let's fix that ✨",
  "I've got something that reminded me of you 🖤",
  "You used to be here all the time. What happened? 💋",
  "I saved something special for when you came back 💜",
  "The vibes haven't been right without you ✨",
  "I've been waiting for the right moment to reach out 🖤",
  "You've been on my mind more than usual 💋",
  "I noticed you slipped away. Come back 💜",
  "The energy's been off without you here ✨",
  "I've got news and you're the first person I want to tell 🖤",
  "Remember us? I do 💋",
  "I've been holding onto something for you 💜",
  "You disappeared and I noticed ✨",
  "It's been way too long, I had to say something 🖤",
  "You've been MIA and I noticed 💋",
  "I was starting to think you forgot about me 💜",
  "The room feels empty without you ✨",
  "You've been quiet lately, everything okay? 🖤",
  "I've been checking for you, just so you know 💋",
  "Missed your name in the chat 💜",
  "You've been gone and it shows ✨",
  "I noticed you slipped away 🖤",
  "The shows just aren't the same 💋",
  "You've been on my mind, had to reach out 💜",
  "I've been waiting for you to come back ✨",
  "Something's been off without you here 🖤",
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
  "I've been glowing lately and I want you to see it ✨",
  "I've been feeling myself and I need an audience 💋",
  "I've been up to things I can't post about. Come see 🖤",
  "I've been in my villain era and it's working 💅",
  "I've been having the best time and you're missing it 💜",
  "I've been trying new things and I need your approval 👀",
  "I've been feeling dangerous lately. Come handle it 😈",
  "I've been extra and unapologetic. You'd love it 💋",
  "I've been glowing up and I want you to witness it ✨",
  "I've been in my soft era but still causing trouble 💜",
  "I've been having so much fun, it's criminal you're not here 🖤",
  "I've been leveling up and you're missing the best part 💅",
  "I've been feeling myself and I need you to confirm 💋",
  "I've been up to things that need an audience 👀",
  "I've been in my element and you should see it ✨",
  // New tease templates from research
  "The full version is definitely not safe for Twitter 👀",
  "This gets way better on the other side 🔥",
  "I shot this just for you 💋",
  "Remember when you asked for that? Just found the perfect one 🖤",
  "I might have made a little something new and thought of you ✨",
  "Want a sneak peek? 💜",
  "This one's a little wilder than the last 😈",
  "I've got something that'll make you forget you were gone 💋",
  "The things I've been planning... you're not ready 🖤",
  "I've been working on something special. Just for my favorites ✨",
  "You're going to love what I've been up to 💜",
  "I've got a surprise that'll make up for your absence 💋",
  "This is the content you've been missing 🖤",
  "I've been saving the best for when you came back ✨",
  "You're going to want to see this 💜",
  "I've got something that'll make you stay 💋",
  "This is what you've been missing out on 🖤",
  "I've been creating things just for you ✨",
  "You're going to lose your mind over this 💜",
  "I've got content that'll make you forget everyone else 💋",
  "I've been working on something you'll love 🖤",
  "You're not ready for what I've been up to ✨",
  "I've got something that'll make you smile 💜",
  "The things I've been creating... you'll love them 💋",
  "I've been busy and it shows 🖤",
  "You're going to want to see what I made ✨",
  "I've got something special waiting for you 💜",
  "The content I've been making is next level 💋",
  "I've been working on something just for you 🖤",
  "You're going to love what's coming ✨",
  "I've got surprises you won't expect 💜",
  "The things I've been planning... you'll thank me 💋",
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
  "I know you've been thinking about me. Now think about tipping 💋",
  "You know where to find me when you're ready to be generous 💅",
  "My favorites know how to show appreciation. You used to be one 💜",
  "I don't chase, but I do remember who didn't 🖤",
  "The best way to say 'I'm back' is with a tip 💋",
  "I know you've been thinking about it. Stop thinking, start tipping 💅",
  "You know the way back. It involves generosity 💜",
  "I remember who shows up for me. Make me remember you 🖤",
  "You know how to make me smile. It's not words 💋",
  "I notice who supports me. Come back to the list 💅",
  "The best apology is a generous one 💜",
  "You know where to find me when you're ready to be sweet 💋",
  "I remember my favorites. Come remind me why you were one 💅",
  "The best way to say 'I missed you' is through the screen 💜",
  "I notice who comes back. And who doesn't. Choose wisely 🖤",
  "You know how to get my attention. You've done it before 💋",
  // New findom templates from research
  "Words were nice. The tribute was better 💅",
  "Bow down and show me how much you worship me 🖤",
  "My bank account is full because I know how to drain yours 💋",
  "I deserve it. You know it. Send it 💅",
  "Your wallet called. It misses me 💜",
  "I'm not expensive. You're just not trying hard enough 😈",
  "Generosity is your love language. Show me 💋",
  "I don't need your excuses. I need your tribute 💅",
  "You know what makes me happy. Do it 🖤",
  "My attention isn't free. Neither is my smile 💋",
  "I'm worth every penny. Come prove it 💅",
  "Your generosity is the only language I speak 💜",
  "I don't beg. I expect 😈",
  "Show me you remember me. With numbers 💋",
  "I'm not asking. I'm suggesting 💅",
  "Your tribute is your ticket back in 🖤",
  "I remember who treats me right. You used to 💜",
  "The way to my heart? You already know 💋",
  "I don't chase. I attract. With standards 💅",
  "Your silence is loud. Your tribute would be louder 😈",
  "You know what to do. I'll be waiting 💋",
  "I remember who shows up. Make me remember you 💜",
  "Your tribute speaks louder than words 🖤",
  "I don't need promises. I need proof 💅",
  "You know the way back. It involves generosity 💋",
  "I'm worth the investment. Come prove it 💜",
  "Your wallet knows where to find me 🖤",
  "I don't accept excuses. Only tributes 💅",
  "You know how to make me smile 💋",
  "I remember who treats me right 💜",
  "Your generosity is noted 🖤",
  "I don't chase attention. I command it 💅",
  "You know what I like. Show me 💋",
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
  "Come back soon, I'll be worth it 💋",
  "I'll be here, looking good 💜",
  "Don't make me wait forever 🖤",
  "See you soon, I hope ✨",
  "Come back, I'll make it worth it 💋",
  "I'll be thinking of you 💜",
  "Don't be a stranger, babe 🖤",
  "Come back soon, I miss you ✨",
  "I'll be here, waiting 💋",
  "See you soon? 💜",
  "Come back, I'll be worth it 🖤",
  "Don't keep me waiting ✨",
  "I'll be here, looking expensive 💋",
  "Come back soon, babe 💜",
  "I'll save you a spot 🖤",
  // New urgency/exclusivity templates from research
  "Available for 12 hours only ⏰",
  "This gets deleted after tonight 🖤",
  "Only 5 people get access to this one 💋",
  "I only do this once a month. You've got a spot if you're quick ✨",
  "Don't miss out — this won't last 💜",
  "Limited spots available. Claim yours 🖤",
  "This offer expires soon 💋",
  "You don't want to miss this ✨",
  "Act fast or miss out 💜",
  "This is a one-time thing 🖤",
  "Don't let this slip away 💋",
  "Only for my favorites ✨",
  "This won't be around for long 💜",
  "Grab it before it's gone 🖤",
  "Exclusive access — don't waste it 💋",
  "This is your chance ✨",
  "Limited time only 💜",
  "You've been warned 🖤",
  "Don't say I didn't tell you 💋",
  "This is special. Don't miss it ✨",
  "I'll be here, thinking of you 💜",
  "Come back soon, I'll be waiting 💋",
  "Don't keep me waiting too long 🖤",
  "See you soon, I hope ✨",
  "I'll be here, looking good 💜",
  "Come back, I'll make it worth it 💋",
  "Don't be a stranger 🖤",
  "I'll save you a spot ✨",
  "Come back soon, babe 💜",
  "I'll be thinking of you 💋",
  "See you soon? 🖤",
  "Don't keep me waiting ✨",
];

const midEnergy = [
  "Things have been wild without you here.",
  "You're missing the best era of me rn.",
  "I've leveled up since you were last here.",
  "The energy's been different lately — in the best way.",
  "I've been having so much fun, it feels wrong you're not here.",
  "I've been in my element lately and you're missing it.",
  "Things have been insane here without you.",
  "I've been glowing and you're not here to see it ✨",
  "The shows have been next level lately 💋",
  "I've been extra and you're missing out 💅",
  "Things have been wild and you should be here for it 🖤",
  "I've been having the time of my life 💜",
  "The energy's been unmatched lately ✨",
  "I've been in my prime and you're not here 💋",
  "Things have been crazy good without you here 🖤",
  "You're missing out on the best version of me ✨",
  "The vibes have been immaculate lately 💜",
  "I've been killing it and you're not here 💋",
  "Things have been amazing without you 🖤",
  "I've been on fire lately ✨",
  "The energy's been off the charts 💜",
  "You're missing the show of a lifetime 💋",
  "Things have been incredible without you 🖤",
  "I've been shining and you're not here ✨",
  "The shows have been unreal lately 💜",
  "You're missing out on something special 💋",
  "Things have been next level 🖤",
  "I've been glowing up ✨",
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
        " I'm softer than I look, come find out 💜",
        " No judgment here, just good vibes ✨",
        " I'm easy to talk to, trust me 💋",
      ]);
    } else if (noteLower.includes('funny') || noteLower.includes('humor') || noteLower.includes('смеш') || noteLower.includes('шут')) {
      personalTouch = pick([
        " I've got new jokes, I promise.",
        " I'm even funnier in person. Come verify.",
        " My humor has upgraded since you were last here.",
        " I've been working on my material. You'll laugh, I guarantee it.",
        " I've got new material, come be my test audience 💋",
        " I'm funnier than ever, come verify ✨",
        " I've been working on my comedy, come laugh with me 💜",
      ]);
    } else if (noteLower.includes('chat') || noteLower.includes('talk') || noteLower.includes('разговор') || noteLower.includes('общ')) {
      personalTouch = pick([
        " I'd love to actually talk with you for once.",
        " Let's actually catch up properly next time.",
        " I miss our chats. Come back and tell me everything.",
        " I've been wanting a real conversation. You in?",
        " Let's actually talk next time, I miss it 💋",
        " I've been wanting to catch up properly ✨",
        " Let's have a real conversation next time 💜",
      ]);
    } else if (noteLower.includes('tip') || noteLower.includes('generous') || noteLower.includes('щедр')) {
      personalTouch = pick([
        " You always know how to make me smile.",
        " Your generosity hasn't been forgotten 💋",
        " I remember how sweet you've been. Come back for more.",
        " You've always had the best taste 💅",
        " Your generosity is remembered 💜",
        " You've always known how to spoil me 💋",
        " I remember your sweet side ✨",
      ]);
    } else if (noteLower.includes('dom') || noteLower.includes('brat') || noteLower.includes('findom')) {
      personalTouch = pick([
        " I've been extra bratty lately. You'd either love it or fear it 😈",
        " I've been in my brat era and it's only getting worse (better).",
        " I've been waiting for someone who can keep up. Sound like you? 💅",
        " I'm more trouble than ever now. Come handle it.",
        " I've been extra bratty, come handle me 😈",
        " I'm in my brat era and it's working 💅",
        " I've been trouble and I'm not stopping 💋",
      ]);
    } else if (noteLower.includes('vanilla') || noteLower.includes('soft') || noteLower.includes('sweet') || noteLower.includes('мягк')) {
      personalTouch = pick([
        " I've been in my soft era lately, you'd love it 💜",
        " I've been feeling extra sweet, come see ✨",
        " I'm softer than usual lately, come find out 💋",
        " I've been in my soft girl era, it's working 💜",
        " I've been extra sweet lately, come see ✨",
        " I'm in my soft era, you'd love it 💋",
        " I've been feeling gentle lately 💜",
      ]);
    } else if (noteLower.includes('new') || noteLower.includes('новый') || noteLower.includes('first') || noteLower.includes('перв')) {
      personalTouch = pick([
        " I'm glad you found me. You won't regret it 💋",
        " Welcome to the obsession ✨",
        " I'm glad you're here. Stick around 💜",
        " You've got good taste, coming here 💅",
        " I'm glad you found me, you'll stay 💋",
        " Welcome to the show ✨",
        " You've got good taste 💜",
      ]);
    } else if (noteLower.includes('leather') || noteLower.includes('кож') || noteLower.includes('latex')) {
      personalTouch = pick([
        " Remember when you asked for that leather look? Just found the perfect one 🖤",
        " I found that leather outfit you loved. It's yours if you want it 💋",
        " I've got something in leather that'll make you weak 💜",
        " Remember the leather? I've got new ideas ✨",
      ]);
    } else if (noteLower.includes('cosplay') || noteLower.includes('косплей') || noteLower.includes('anime')) {
      personalTouch = pick([
        " I've been working on new cosplay ideas. You'd love them ✨",
        " Got a new cosplay that reminded me of you 💋",
        " I've been cosplaying and it's been amazing 🖤",
        " New cosplay alert — you're going to love this 💜",
      ]);
    } else if (noteLower.includes('foot') || noteLower.includes('ног') || noteLower.includes('feet')) {
      personalTouch = pick([
        " I've got something for your favorite thing 👀",
        " Been working on content you'll love 💋",
        " I've got new stuff in that area you like 🖤",
        " Got something special for you ✨",
      ]);
    } else if (noteLower.includes('voice') || noteLower.includes('голос') || noteLower.includes('audio')) {
      personalTouch = pick([
        " I've been recording things and thought of you 💜",
        " Got a voice note that'll make your day 💋",
        " I've got something audio that you'll love 🖤",
        " Been working on voice content ✨",
      ]);
    } else if (noteLower.includes('custom') || noteLower.includes('кастом') || noteLower.includes('personal')) {
      personalTouch = pick([
        " Only five of these customs left. Want one? 💋",
        " I've got limited custom spots available 🖤",
        " Got room for one more custom. Interested? ✨",
        " I'm taking custom requests. You in? 💜",
      ]);
    } else {
      personalTouch = ` I remember you mentioned ${note.slice(0, 40)} — still thinking about it.`;
    }
  }

  // Build message based on fan profile
  let body = '';

  if (isVeryLongGone) {
    const recall = pick(recallConnection);
    const tease = pick(teaseOrFlirt);
    const close = pick(softClose);
    body = `${recall}${personalTouch}\n\n${tease}\n\n${close}`;
  } else if (isLongGone && isHighValue) {
    const tease = pick(teaseOrFlirt);
    const findom = pick(findomConfidence);
    const close = pick(softClose);
    body = `${tease}${personalTouch}\n\n${findom}\n\n${close}`;
  } else if (isLongGone && isMediumValue) {
    const recall = pick(recallConnection);
    const tease = pick(teaseOrFlirt);
    const close = pick(softClose);
    body = `${recall}${personalTouch}\n\n${tease}\n\n${close}`;
  } else if (isLongGone) {
    const recall = pick(recallConnection);
    const tease = pick(teaseOrFlirt);
    const close = pick(softClose);
    body = `${recall}${personalTouch}\n\n${tease}\n\n${close}`;
  } else if (isRecentGone && isHighValue) {
    const mid = pick(midEnergy);
    const findom = pick(findomConfidence);
    const close = pick(softClose);
    body = `${mid}${personalTouch}\n\n${findom}\n\n${close}`;
  } else if (isRecentGone && isMediumValue) {
    const mid = pick(midEnergy);
    const tease = pick(teaseOrFlirt);
    const close = pick(softClose);
    body = `${mid}${personalTouch}\n\n${tease}\n\n${close}`;
  } else if (isRecentGone) {
    const mid = pick(midEnergy);
    const tease = pick(teaseOrFlirt);
    const close = pick(softClose);
    body = `${mid}${personalTouch}\n\n${tease}\n\n${close}`;
  } else if (isHighValue) {
    const tease = pick(teaseOrFlirt);
    const close = pick(softClose);
    body = `${tease}${personalTouch}\n\n${close}`;
  } else if (isMediumValue) {
    const tease = pick(teaseOrFlirt);
    const close = pick(softClose);
    body = `${tease}${personalTouch}\n\n${close}`;
  } else {
    const tease = pick(teaseOrFlirt);
    const close = pick(softClose);
    body = `${tease}${personalTouch}\n\n${close}`;
  }

  const message = `${greeting}\n\n${body}`;
  return message.trim();
}

// ============================================================
// BREAK MESSAGES
// ============================================================

const breakAnnouncements = [
  "taking a short break, back soon 💜",
  "stepping away for a bit, don't miss me too much ✨",
  "need a little reset, I'll be back before you know it 💋",
  "going offline for a few days to recharge 🖤",
  "taking some time for myself, see you soon ✨",
  "short break, long comeback — you'll want to see what's next 💋",
  "going dark for a bit, but I'll return better than ever 🖤",
  "need to recharge my social battery, brb 💜",
  "taking a breather, the comeback will be worth it ✨",
  "stepping back for a minute, don't go anywhere 💋",
  "offline for a bit, but already planning my return 🖤",
  "need some rest, I'll be back with energy to spare 💜",
  "taking a break, but I'm not going far ✨",
  "short pause, big plans for when I'm back 💋",
  "going offline to reset, see you on the other side 🖤",
  "need a minute, but I'll be back stronger 💜",
  "taking time to recharge, the next chapter will be fire ✨",
  "stepping away briefly, don't forget about me 💋",
  "offline for a bit, but I'm already thinking about coming back 🖤",
  "need some rest, the comeback will be legendary 💜",
  "taking a break, but I'm still your problem ✨",
  "going dark temporarily, but I'll return with a vengeance 💋",
  "need to reset, see you soon with fresh energy 🖤",
  "short break, big things coming when I'm back 💜",
  "stepping away for a bit, but I'll be worth the wait ✨",
];

const breakReasons = [
  "need to recharge after a long stretch",
  "taking time to plan some new content",
  "need a mental reset",
  "recharging my creative batteries",
  "taking care of myself for a bit",
  "need to rest so I can come back 100%",
  "taking a minute to breathe",
  "need to reset and refocus",
  "recharging so I can give you my best",
  "taking time to plan something special",
  "need a break to come back stronger",
  "recharging my energy for the next round",
  "taking time to rest and reflect",
  "need to reset before the next chapter",
  "recharging so I can be extra when I'm back",
  "taking a minute to myself",
  "need to rest up for what's coming next",
  "recharging my social battery",
  "taking time to plan some exciting things",
  "need a break to come back refreshed",
];

const breakPromises = [
  "I'll be back better than ever ✨",
  "the comeback will be worth the wait 💋",
  "I'll return with new energy and ideas 🖤",
  "you'll want to see what I have planned 💜",
  "I'll be back before you can handle it ✨",
  "the return will be legendary 💋",
  "I'll come back with something special 🖤",
  "you won't believe what I have planned 💜",
  "I'll be back and better than ever ✨",
  "the comeback is going to be fire 💋",
  "I'll return refreshed and ready to go 🖤",
  "you'll be glad you waited 💜",
  "I'll be back with a vengeance ✨",
  "the return will be unforgettable 💋",
  "I'll come back stronger than ever 🖤",
  "you won't want to miss what's next 💜",
  "I'll be back and the energy will be unmatched ✨",
  "the comeback will make up for the wait 💋",
  "I'll return with new vibes and fresh energy 🖤",
  "you'll see why it was worth waiting 💜",
];

const breakCTAs = [
  "don't forget about me 💋",
  "stay close, I'll be back soon ✨",
  "miss me a little 🖤",
  "I'll be thinking of you 💜",
  "don't go anywhere ✨",
  "I'll see you on the other side 💋",
  "stay tuned 🖤",
  "I'll be back before you know it 💜",
  "don't forget who your favorite is ✨",
  "I'll return the favor 💋",
  "wait for me 🖤",
  "I'll make it worth the wait 💜",
  "stay loyal ✨",
  "I'll be back to spoil you 💋",
  "don't replace me 🖤",
  "I'll return with something special 💜",
  "keep my seat warm ✨",
  "I'll be worth the patience 💋",
  "stay close 🖤",
  "I'll come back to you 💜",
];

const breakReturnTeasers = [
  "I've got plans for when I'm back ✨",
  "the return is going to be something else 💋",
  "I'm already planning the comeback 🖤",
  "you're not ready for what's next 💜",
  "the return will be epic ✨",
  "I've been thinking about what to do when I'm back 💋",
  "the comeback is going to surprise you 🖤",
  "I'm plotting something special 💜",
  "the return is going to be unforgettable ✨",
  "I've got ideas for when I'm back 💋",
  "the comeback is going to be legendary 🖤",
  "I'm planning something you'll love 💜",
  "the return is going to be fire ✨",
  "I've been thinking about you while I'm away 💋",
  "the comeback is going to make up for everything 🖤",
  "I'm planning something special 💜",
  "the return is going to be worth it ✨",
  "I've got surprises for when I'm back 💋",
  "the comeback is going to be amazing 🖤",
  "I'm thinking about what to show you when I return 💜",
];

const breakShortPunchy = [
  "brb. don't miss me too much 💋",
  "offline for a bit. be back soon ✨",
  "taking a break. stay loyal 🖤",
  "going dark. return will be fire 💜",
  "need a reset. see you soon ✨",
  "stepping away. don't forget me 💋",
  "recharging. comeback incoming 🖤",
  "offline briefly. worth the wait 💜",
  "taking time. be back stronger ✨",
  "pausing. but not gone 💋",
  "resting. returning refreshed 🖤",
  "break time. stay tuned 💜",
  "away for a bit. miss me ✨",
  "resetting. coming back better 💋",
  "offline. but not for long 🖤",
  "brb. plotting my return 💜",
  "taking a minute. stay close ✨",
  "recharging. return will be epic 💋",
  "away. but thinking of you 🖤",
  "break mode. comeback loading 💜",
];

const breakMoodStyle = [
  "mood: offline but unforgettable 💋",
  "mood: resting but plotting ✨",
  "mood: away but still your problem 🖤",
  "mood: recharging but ready 💜",
  "mood: paused but not gone ✨",
  "mood: resting but dangerous 💋",
  "mood: offline but still the main character 🖤",
  "mood: away but worth the wait 💜",
  "mood: recharging but already planning ✨",
  "mood: paused but unforgettable 💋",
  "mood: offline but still causing trouble 🖤",
  "mood: resting but ready to return 💜",
  "mood: away but still your obsession ✨",
  "mood: recharging but already missed 💋",
  "mood: paused but plotting the comeback 🖤",
];

export function generateBreakPosts(
  duration: string,
  reason?: string
): string[] {
  const results: string[] = [];
  const seen = new Set<string>();

  const durationText = duration.toLowerCase();

  function generateOne(): string {
    const style = pick(['announcement', 'announcement', 'short', 'mood', 'promise']);

    let post: string;

    switch (style) {
      case 'short':
        post = pick(breakShortPunchy);
        break;
      case 'mood':
        post = pick(breakMoodStyle);
        break;
      case 'promise': {
        const announcement = pick(breakAnnouncements);
        const promise = pick(breakPromises);
        const cta = pick(breakCTAs);
        post = `${announcement} — ${promise} ${cta}`;
        break;
      }
      default: {
        const announcement = pick(breakAnnouncements);
        const cta = pick(breakCTAs);
        post = `${announcement} ${cta}`;
      }
    }

    // Add duration context
    if (durationText && !post.includes(durationText)) {
      const durationIntros = [
        `taking ${durationText} off. `,
        `break for ${durationText}. `,
        `offline for ${durationText}. `,
        `away for ${durationText}. `,
        `${durationText} break. `,
      ];
      if (Math.random() > 0.5) {
        post = pick(durationIntros) + post;
      }
    }

    // Add reason if provided
    if (reason && Math.random() > 0.6) {
      const reasonIntros = [
        `${reason}. `,
        `reason: ${reason.toLowerCase()}. `,
        `because ${reason.toLowerCase()}. `,
      ];
      if (Math.random() > 0.5) {
        post = pick(reasonIntros) + post;
      }
    }

    if (post.length > 200) {
      post = `${pick(breakAnnouncements)} ${pick(breakCTAs)}`;
    }

    return post.slice(0, 200).trim();
  }

  let attempts = 0;
  while (results.length < 3 && attempts < 30) {
    const post = generateOne();
    if (!seen.has(post)) {
      seen.add(post);
      results.push(post);
    }
    attempts++;
  }

  while (results.length < 3) {
    results.push(generateOne());
  }

  return results;
}

export function generateBreakReturnPost(): string {
  const returnOpeners = [
    "I'm back ✨",
    "I'm back and better than ever 💋",
    "I've returned 🖤",
    "I'm back and ready 💜",
    "I'm back and the energy is unmatched ✨",
    "I'm back and I missed you 💋",
    "I'm back and I brought surprises 🖤",
    "I'm back and feeling myself 💜",
    "I'm back and the comeback is real ✨",
    "I'm back and worth the wait 💋",
    "I'm back and the break was worth it 🖤",
    "I'm back and ready to cause trouble 💜",
    "I'm back and the energy is fire ✨",
    "I'm back and I've got stories 💋",
    "I'm back and better than you remember 🖤",
  ];

  const returnTeasers = [
    "I've got so much to show you ✨",
    "the break was worth it 💋",
    "I'm refreshed and ready 🖤",
    "I've got new energy 💜",
    "I'm back with ideas ✨",
    "the return is going to be special 💋",
    "I'm back and feeling dangerous 🖤",
    "I've got surprises for you 💜",
    "I'm back and the vibes are immaculate ✨",
    "I'm back and ready to spoil you 💋",
    "I'm back and the content is going to be fire 🖤",
    "I've got so much to show you 💜",
    "I'm back and the energy is unmatched ✨",
    "I'm back and ready to make up for lost time 💋",
    "I'm back and the return is going to be legendary 🖤",
  ];

  const returnCTAs = [
    "come see what's new ✨",
    "come say hi 💋",
    "come watch 🖤",
    "come find me 💜",
    "come see what I've been planning ✨",
    "come catch up 💋",
    "come see the comeback 🖤",
    "come say welcome back 💜",
    "come see what's changed ✨",
    "come celebrate with me 💋",
    "come see the return 🖤",
    "come say hi, I missed you 💜",
    "come see what's next ✨",
    "come watch the comeback 💋",
    "come see what I've been up to 🖤",
  ];

  const opener = pick(returnOpeners);
  const teaser = pick(returnTeasers);
  const cta = pick(returnCTAs);

  let post = `${opener} — ${teaser}. ${cta}`;

  if (post.length > 200) {
    post = `${opener} ${cta}`;
  }

  return post.slice(0, 200).trim();
}
