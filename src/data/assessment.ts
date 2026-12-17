/* ============================================================
   The Evangellos Protocol — Resonance & Class Assessment
   Механика и тексты перенесены дословно из методики
   (S. Evangellos, 2011). Оси: p=projection, r=permeability,
   c=control, a=autonomy; s=shadow, m=mask (validity).
   ============================================================ */

export type Axis = "p" | "r" | "c" | "a" | "s" | "m";
export type QRow = [Axis, string, string, string, string, string];

export interface Scores {
  p: number; r: number; c: number; a: number; shadow: number; mask: number;
}

export const MAX = 54;       // 18 questions \u00d7 3
export const MAX_MASK = 30;  // 10 questions \u00d7 3

export const CLASS_VECTORS: Record<string, { p: number; r: number; c: number; a: number }> = {
  emitter:   { p: 0.85, r: 0.40, c: 0.35, a: 0.35 },
  receptor:  { p: 0.30, r: 0.90, c: 0.35, a: 0.30 },
  modulator: { p: 0.45, r: 0.55, c: 0.85, a: 0.45 },
  isolate:   { p: 0.25, r: 0.20, c: 0.35, a: 0.90 },
};

export const CLASS_COLOR: Record<string, string> = {
  emitter: "#ff8ad8",
  receptor: "#7de3ff",
  modulator: "#ffd23f",
  isolate: "#c9a8ff",
};

export const RESONANCE_MOD: Record<string, number> = {
  emitter: 0.05, receptor: 0.10, modulator: -0.10, isolate: -0.15, unclassified: 0,
};

export const T = {
  flat: 0.15,
  mask: 0.70,
  hybrid: 0.12,
  unclass: 0.52,
  clear: 0.20,
  resHigh: 0.65,
  resInert: 0.35,
  shadowMod: 0.40,
  shadowHigh: 0.65,
  shadowVeryHigh: 0.80,
};

export const LOR = {
  classes: {
    emitter: {
      title: "Emitter", tagline: "You don\u2019t ask permission to fill a room.",
      text: "Your internal state projects outward with almost no filter. You set the tone before anyone realizes the tone has been set. People warm to you easily, and the warmth is real \u2014 but it burns fuel, and you can spend more of yourself than you noticed.",
    },
    receptor: {
      title: "Receptor", tagline: "You are an antenna that cannot be switched off.",
      text: "You read other people\u2019s states before they name them. Emotions cross into you without knocking, and sometimes you cannot tell where you end and another person begins. Your sensitivity is rare \u2014 and it drains you in ways most people will never understand.",
    },
    modulator: {
      title: "Modulator", tagline: "You do not just feel the signal \u2014 you edit it.",
      text: "You intercept, shield, redirect, or amplify the signals around you. You read people fast and understand how to move them, often without anyone noticing, sometimes without admitting it to yourself. The control keeps you safe. It can also keep you alone.",
    },
    isolate: {
      title: "Isolate", tagline: "A closed system that does not need topping up.",
      text: "You are autonomous. Other people\u2019s emotions do not leak into you easily, and pressure does not move you. You are not cold \u2014 you simply do not let the noise through. The walls that protect you can also become the only thing left.",
    },
  } as Record<string, { title: string; tagline: string; text: string }>,
  subtypes: {
    emitter_atmospheric: "Atmospheric \u2014 you shift the whole room\u2019s background.",
    emitter_targeted:    "Targeted \u2014 you hit one person point-blank.",
    receptor_empathic:   "Empathic \u2014 you feel other people\u2019s live states.",
    receptor_cognitive:  "Cognitive \u2014 you read traces, patterns, memories.",
    modulator_stabilizer:"Stabilizer \u2014 you dampen noise and level the ground.",
    modulator_editor:    "Editor \u2014 you mask, redirect, or rewrite the signal.",
    modulator_amplifier: "Amplifier \u2014 you return the signal louder than you received it.",
    isolate_hermetic:    "Hermetic \u2014 total internal silence.",
    isolate_reflective:  "Reflective \u2014 you don\u2019t absorb, but you bounce the signal back.",
  } as Record<string, string>,
  resonance: {
    high: "High resonance potential. Coupling comes easily to you \u2014 even with a weak class, you can accidentally trigger a powerful resonance with a strong partner.",
    threshold: "Threshold resonance. It triggers only in rare crisis points, and only with one person you are deeply bonded to.",
    inert: "Resonance-inert. Your nervous system does not couple with other people\u2019s breakdowns. This is not coldness \u2014 it is a rare stability, and crisis professionals are built from exactly this.",
  } as Record<string, string>,
  pairing: {
    luminous_lake: "Luminous Lake \u2014 you need a shore that can hold your amplitude. Paired with another lake, you risk drowning each other.",
    quiet_shore: "Quiet Shore \u2014 you hold steady and stabilize. Paired with another shore, you risk stagnation.",
  } as Record<string, string>,
  shadow: {
    low: "Shadow: low. Your pragmatism is not weaponized.",
    moderate: "Shadow: moderate. You know how to protect yourself.",
    high: "Shadow: high. You keep levers on people and use them selectively.",
    very_high: "Shadow: very high. Instrumental calculation is a primary mode.",
  } as Record<string, string>,
  unclassified: {
    title: "Unclassified / Rudimentary Drift",
    text: "A weak, unspecialized profile. No marketable talent \u2014 but that is precisely what keeps you off corporate shortlists, out of cult recruitment pipelines, and free of lifelong MF-3 dependence.",
  },
  invalid: {
    flat: "Protocol invalid. Flat-profile signature detected \u2014 subject deflected all reactive prompts. Consistent with conscious signal-blocking or MF-3 suppression.",
    mask: "Protocol invalid. Mask index exceeds tolerance. Responses are socially-desirability weighted and cannot be scored.",
  },
};

const norm = (v: number, m: number) => v / m;
const dist = (a: { p: number; r: number; c: number; a: number }, b: { p: number; r: number; c: number; a: number }) =>
  Math.sqrt((a.p - b.p) ** 2 + (a.r - b.r) ** 2 + (a.c - b.c) ** 2 + (a.a - b.a) ** 2);

export function computeProtocol(s: Scores) {
  const vals = [s.p, s.r, s.c, s.a];
  const flatness = (Math.max(...vals) - Math.min(...vals)) / MAX;
  if (flatness < T.flat) return { status: "invalid", reason: "flat", flatness } as const;
  if (norm(s.mask, MAX_MASK) > T.mask) return { status: "invalid", reason: "mask", flatness } as const;
  return { status: "valid", reason: null, flatness } as const;
}

function computeSubtype(key: string, u: { p: number; r: number; c: number; a: number }, shadow: number): string | null {
  switch (key) {
    case "emitter":   return u.r > 0.55 ? "emitter_targeted" : "emitter_atmospheric";
    case "receptor":  return u.c > 0.55 ? "receptor_cognitive" : "receptor_empathic";
    case "modulator":
      if (u.r > 0.60 && shadow < 0.50) return "modulator_amplifier";
      return shadow > 0.55 ? "modulator_editor" : "modulator_stabilizer";
    case "isolate":   return u.r > 0.35 ? "isolate_reflective" : "isolate_hermetic";
    default: return null;
  }
}

export function computeClass(s: Scores) {
  const user = {
    p: norm(s.p, MAX), r: norm(s.r, MAX),
    c: norm(s.c, MAX), a: norm(s.a, MAX),
  };
  const ranked = Object.keys(CLASS_VECTORS)
    .map((k) => ({ key: k, dist: dist(user, CLASS_VECTORS[k]) }))
    .sort((a, b) => a.dist - b.dist);
  const best = ranked[0];
  const second = ranked[1];
  const diff = second.dist - best.dist;

  if (best.dist > T.unclass) {
    return { key: null, status: "unclassified", subtype: null,
      bestDist: best.dist, secondDist: second.dist, secondKey: second.key } as const;
  }
  const isHybrid = diff < T.hybrid;
  const status = isHybrid ? "hybrid" : best.dist < T.clear ? "clear" : "moderate";
  return {
    key: best.key, status, subtype: computeSubtype(best.key, user, norm(s.shadow, MAX)),
    bestDist: best.dist, secondDist: second.dist, secondKey: second.key,
  };
}

export function computeResonance(s: Scores, cls: { key: string | null }) {
  const p = norm(s.r, MAX), c = norm(s.c, MAX), a = norm(s.a, MAX);
  const base = 0.55 * p + 0.25 * (1 - a) + 0.20 * (1 - c);
  const mod = RESONANCE_MOD[cls.key || "unclassified"];
  const value = Math.max(0, Math.min(1, base + mod));
  const level = value >= T.resHigh ? "high" : value >= T.resInert ? "threshold" : "inert";
  return { level, value };
}

export function computeShadow(s: Scores) {
  const v = norm(s.shadow, MAX);
  const level = v >= T.shadowVeryHigh ? "very_high" : v >= T.shadowHigh ? "high"
    : v >= T.shadowMod ? "moderate" : "low";
  return { level, value: v };
}

// Шкала пары (Lavigne) — часть архивной методики; по решению автора
// в результат не выводится (совместимость = наука Элоди Лавинь, OpenRoot).
export function computePairing(s: Scores) {
  const p = norm(s.p, MAX), r = norm(s.r, MAX);
  return Math.min(p, r) > 0.50 ? "luminous_lake" : "quiet_shore";
}

export interface Report {
  protocol: ReturnType<typeof computeProtocol>;
  cls: ReturnType<typeof computeClass>;
  res: ReturnType<typeof computeResonance>;
  shadow: ReturnType<typeof computeShadow>;
  pairing: string;
  profile: { p: number; r: number; c: number; a: number; shadow: number; mask: number };
}

export function buildReport(s: Scores): Report {
  const protocol = computeProtocol(s);
  let cls = computeClass(s);
  if (protocol.status === "invalid") {
    cls = { ...cls, key: null, status: "unclassified", subtype: null };
  }
  return {
    protocol, cls,
    res: computeResonance(s, cls),
    shadow: computeShadow(s),
    pairing: computePairing(s),
    profile: {
      p: norm(s.p, MAX), r: norm(s.r, MAX),
      c: norm(s.c, MAX), a: norm(s.a, MAX),
      shadow: norm(s.shadow, MAX), mask: norm(s.mask, MAX_MASK),
    },
  };
}

const QS: QRow[] = [
  // ---- PROJECTION (18) ----
  ['p', 'You\'re at a party. Within the first ten minutes —',
    'You\'re still finding your bearings.',
    'You\'ve said hello to the host.',
    'You\'re in a real conversation.',
    'You\'ve met five new people and one wants to stay in touch.'],
  ['p', 'You come home in a bad mood. Your partner —',
    'Doesn\'t notice.',
    'Asks if you\'re okay.',
    'Moves more quietly around the flat.',
    'Is tense fifteen minutes later, without being able to say why.'],
  ['p', 'You take the floor at a team meeting. The room —',
    'Listens politely, nothing more.',
    'Stays attentive, as usual.',
    'Goes quiet.',
    'Reshapes itself around the point you\'re making.'],
  ['p', 'You\'re arguing with someone and raise your voice. Your voice —',
    'Barely changes.',
    'Is noticed, but the other person holds their ground.',
    'Makes the whole flat feel heavier.',
    'Is felt by everyone in the building, not just the person you\'re arguing with.'],
  ['p', 'You\'re nervous before something important. People around you —',
    'Don\'t notice.',
    'Notice, but don\'t catch it.',
    'Start getting nervous with you.',
    'Are already on edge — and the only reason is you.'],
  ['p', 'Your morning usually —',
    'Starts slowly. You don\'t touch the room.',
    'Starts normally. You don\'t set the tone.',
    'Sets the tone for the flat.',
    'Decides what kind of day everyone else is going to have.'],
  ['p', 'Being alone, for you, is —',
    'A way to disappear.',
    'A way to rest.',
    'A rare thing you don\'t love.',
    'Heavy — you don\'t do well when there\'s nobody to broadcast to.'],
  ['p', 'You\'re standing in a queue. The people around you —',
    'Don\'t notice you.',
    'Notice you, but don\'t react.',
    'Someone starts talking to you.',
    'The queue is now part of a conversation you started.'],
  ['p', 'You get good news at work. You —',
    'Process it quietly.',
    'Tell one or two people.',
    'Share it with anyone nearby.',
    'Have half the office celebrating with you within twenty minutes.'],
  ['p', 'You\'re excited about something. Your excitement —',
    'Stays inside.',
    'Comes out in words, mostly to one person.',
    'Fills the room.',
    'Pulls everyone within range into your energy, whether they wanted to be or not.'],
  ['p', 'A real crisis happens and you\'re in the room. People —',
    'Keep functioning exactly as before.',
    'Notice you, but keep their heads.',
    'Look to you first.',
    'Move the way you move. The room is yours.'],
  ['p', 'You walk into a café you go to often. The staff —',
    'Treat you like any other customer.',
    'Nod at you.',
    'Brighten a little when they see you.',
    'Shift the whole vibe of the counter without trying.'],
  ['p', 'You\'re tired and it shows. Your team —',
    'Doesn\'t register it.',
    'Notices your energy is low.',
    'Slows down with you.',
    'Is suddenly dragging, and they don\'t know why.'],
  ['p', 'A stranger sits next to you on a long train ride. By the end —',
    'You haven\'t spoken.',
    'You exchanged one polite sentence.',
    'You\'ve had a real conversation.',
    'You know their life story, and you didn\'t ask.'],
  ['p', 'You and your partner are in a good mood together. The flat —',
    'Feels normal.',
    'Feels warm.',
    'Feels noticeably lighter.',
    'Feels like a different place than it was an hour ago.'],
  ['p', 'When you\'re alone for a long time, the silence —',
    'Is welcome.',
    'Is fine.',
    'Gets loud.',
    'Is unbearable — something in you needs to be witnessed.'],
  ['p', 'You\'re in a tense group conversation. Your presence —',
    'Is neutral.',
    'Is noted.',
    'Raises the temperature.',
    'Is what everyone is responding to, even when you\'re silent.'],
  ['p', 'Something goes badly wrong and you\'re overwhelmed. The people closest to you —',
    'Are unaffected.',
    'Ask what\'s wrong.',
    'Start worrying too.',
    'Are visibly shaken, and cannot explain it.'],

  // ---- PERMEABILITY (18) ----
  ['r', 'Two people go silent the second you enter. You —',
    'Carry on with your business.',
    'Notice the pause, but don\'t push.',
    'Immediately feel that something just happened.',
    'Are flooded by their tension. You can\'t think about anything else.'],
  ['r', 'Your partner says "I\'m fine." You —',
    'Believe them.',
    'Doubt it slightly.',
    'Sense that they are not.',
    'Know they are not — and they see it on your face.'],
  ['r', 'A colleague walks in looking wrecked. You —',
    'Don\'t register it.',
    'Notice, but stay out of it.',
    'Feel their state in your body.',
    'Start working worse because you\'ve absorbed their mood.'],
  ['r', 'Two people are arguing in front of you. You feel —',
    'Nothing much.',
    'Mild discomfort.',
    'Physically tense.',
    'You cannot stay in the room. You need out.'],
  ['r', 'In a crowd, you —',
    'Feel normal.',
    'Get tired sometimes.',
    'Often get overloaded.',
    'Almost always get overloaded and want to leave.'],
  ['r', 'You read about a distant disaster. You —',
    'Analyze the facts.',
    'Sympathize, then move on.',
    'Can\'t shake it for hours.',
    'Can\'t sleep — you feel like you were there.'],
  ['r', 'You sense your close friend\'s mood —',
    'Only when they tell you.',
    'When their behavior clearly changes.',
    'Almost immediately.',
    'Before they\'ve realized it themselves.'],
  ['r', 'You\'re on the metro. It\'s crowded. You —',
    'Feel nothing.',
    'Catch the general hum.',
    'Feel individual people\'s states.',
    'Need to get off at the next stop — too many signals.'],
  ['r', 'A stranger near you starts crying. You —',
    'Walk past.',
    'Notice, but don\'t approach.',
    'Feel uneasy.',
    'Can\'t not approach. Something in you pulls.'],
  ['r', 'You and your partner have a fight. Hours later, you —',
    'Are already fine.',
    'Are mostly fine.',
    'Are still carrying it.',
    'Are still inside their feelings, not just your own.'],
  ['r', 'Your manager is stressed. By lunch, you —',
    'Haven\'t noticed.',
    'Have noticed, but stayed steady.',
    'Are tense too.',
    'Are as stressed as they are, maybe more.'],
  ['r', 'A friend is in a crisis. For the next few days —',
    'You check in occasionally.',
    'You help when asked.',
    'You\'re thinking about them most of the day.',
    'You can\'t eat or sleep properly until they\'re okay.'],
  ['r', 'You walk into a room where people are laughing. You —',
    'Stay neutral.',
    'Smile a little.',
    'Feel the lift.',
    'Are instantly inside their laughter.'],
  ['r', 'You can tell what your partner is feeling —',
    'Almost never.',
    'When it\'s obvious.',
    'Most of the time.',
    'Before they\'ve said a word, and sometimes before they\'ve felt it.'],
  ['r', 'In a hospital waiting room, you —',
    'Are bored.',
    'Are uneasy.',
    'Feel the weight of everyone.',
    'Are physically heavy and want to leave the building.'],
  ['r', 'Someone raises their voice at you. Your body —',
    'Doesn\'t react.',
    'Tenses mildly.',
    'Tenses hard.',
    'Is shaking before your mind catches up.'],
  ['r', 'Being alone after a socially heavy day —',
    'Doesn\'t help much.',
    'Helps a little.',
    'Is how you reset.',
    'Is the only way you can tell which feelings are actually yours.'],
  ['r', 'When someone near you breaks down —',
    'You stay calm and practical.',
    'You manage, but it costs you.',
    'You go into it with them.',
    'You are already gone — their breakdown becomes yours.'],

  // ---- CONTROL (18) ----
  ['c', 'Someone is shouting at you. You —',
    'Lose your train of thought.',
    'Try to calm things down, but not always successfully.',
    'Keep your tone level.',
    'Quietly steer the conversation where you want it to go.'],
  ['c', 'Someone derails the meeting. You —',
    'Say nothing.',
    'Wait for it to come back on its own.',
    'Carefully return to the agenda.',
    'Bring the room back to your point without raising your voice.'],
  ['c', 'Your partner dumps their emotions on you. You —',
    'Take all of it.',
    'Listen, but tire quickly.',
    'Stop them if it\'s too much.',
    'Hold it without absorbing it, and they feel the difference.'],
  ['c', 'You need to leave a noisy party. You —',
    'Just disappear.',
    'Tell one person.',
    'Announce your exit.',
    'Slip out so smoothly nobody notices a change in the mood.'],
  ['c', 'You\'re panicking. You —',
    'Can\'t hide it.',
    'Hide it badly.',
    'Hide it, but it\'s boiling under the surface.',
    'Are calm on the outside. You\'ll deal with it later.'],
  ['c', 'Telling a white lie to protect someone\'s feelings —',
    'You can\'t do it.',
    'You can, but it eats at you.',
    'You can, if it\'s the right call.',
    'You can do it so cleanly nobody notices the seam.'],
  ['c', 'You made a mistake at work. You —',
    'Admit it immediately.',
    'Admit it if asked.',
    'Fix it quietly first.',
    'Construct a version where the mistake doesn\'t exist.'],
  ['c', 'Someone tries to embarrass you in public. You —',
    'React.',
    'Pretend not to notice.',
    'Parry calmly.',
    'Respond so precisely they won\'t try again.'],
  ['c', 'When you\'re alone, you —',
    'Just exist.',
    'Rest.',
    'Sort through what piled up.',
    'Do mental housekeeping — sorting emotions as if they were papers.'],
  ['c', 'Your partner asks what you\'re thinking. You —',
    'Tell them everything.',
    'Tell them most of it.',
    'Tell them the tidy version.',
    'Tell them what they need to hear, and keep the rest.'],
  ['c', 'You\'re being blamed for something that wasn\'t entirely your fault. You —',
    'Take it.',
    'Say it wasn\'t only me.',
    'Explain the full picture calmly.',
    'Redirect the room\'s attention before it settles on you.'],
  ['c', 'The room is in chaos. You —',
    'Freeze.',
    'Wait for someone else to lead.',
    'Step into a stabilizing role.',
    'Take over — and everyone follows, without being asked.'],
  ['c', 'In a group of strangers, you —',
    'Say very little.',
    'Join in when it feels natural.',
    'Keep an eye on the room.',
    'Are quietly tracking who matters and who doesn\'t.'],
  ['c', 'On a bad day, people around you —',
    'Can read you immediately.',
    'Can tell something\'s off.',
    'See the surface, not the rest.',
    'See exactly what you decide they should see.'],
  ['c', 'You\'ve been hurt. You —',
    'Show it openly.',
    'Show it eventually.',
    'Show it to one person, then close it.',
    'Pack it away until it\'s useful.'],
  ['c', 'When someone tries to get a reaction out of you —',
    'They usually succeed.',
    'Sometimes succeed.',
    'Rarely succeed.',
    'Never succeed. You decide when to react.'],
  ['c', 'A coworker is undermining you quietly. You —',
    'Don\'t notice.',
    'Notice, but don\'t act.',
    'Address it directly.',
    'Handle it without ever letting them know you noticed.'],
  ['c', 'After a bad day, you —',
    'Show it to everyone.',
    'Let the people closest to you see.',
    'Keep most of it inside.',
    'Put it away and deal with it in private, later.'],

  // ---- AUTONOMY (18) ----
  ['a', 'Your partner is pushing you to agree to something. You —',
    'Give in.',
    'Push back, but not for long.',
    'Hold your position.',
    'Are immovable. You are a wall.'],
  ['a', 'A group is pushing a decision you don\'t want. You —',
    'Agree.',
    'Argue, but might give in.',
    'Stay with your position.',
    'Calmly do what you were going to do anyway.'],
  ['a', 'Being alone for a long stretch is —',
    'Unbearable.',
    'Hard.',
    'Fine.',
    'The best state you know.'],
  ['a', 'After a fight, you —',
    'Go to make peace first.',
    'Wait for them to come to you.',
    'Wait calmly for things to settle.',
    'Assume that if they want you, they\'ll find you.'],
  ['a', 'You\'re offered a prestigious project you don\'t actually want. You —',
    'Accept.',
    'Think about it for a long time.',
    'Decline, with hesitation.',
    'Decline without hesitation.'],
  ['a', 'Your phone dies for a whole day. You —',
    'Panic.',
    'Get anxious.',
    'Are fine.',
    'Enjoy it.'],
  ['a', 'Someone you love says they need space. You —',
    'Are deeply hurt.',
    'Are a bit hurt.',
    'Take it calmly.',
    'Understand it better than anyone — you\'re the same.'],
  ['a', 'When everything collapses, you —',
    'Look for someone to call.',
    'Look for support.',
    'Handle it yourself, but not refuse help.',
    'Close the door and deal with it alone.'],
  ['a', 'Colleagues are talking about you behind your back. You —',
    'Are very upset.',
    'Are upset, but hide it.',
    'Are calm about it.',
    'Don\'t care.'],
  ['a', 'In a group, you —',
    'Need to feel included.',
    'Like being part of it, mostly.',
    'Are fine being on the edge.',
    'Are fine not being there at all.'],
  ['a', 'In relationships, you —',
    'Need a lot of contact.',
    'Like regular contact.',
    'Need your own time.',
    'Need your own life, and you keep it separate.'],
  ['a', 'Making decisions without asking anyone —',
    'Is very hard for you.',
    'Takes effort.',
    'Is normal.',
    'Is how you do everything.'],
  ['a', 'Someone tries to make you feel guilty. You —',
    'Feel guilty.',
    'Feel it, but fight it.',
    'Recognize the move and don\'t take it on.',
    'Don\'t even register it.'],
  ['a', 'You\'re being pressured to work late. You —',
    'Stay.',
    'Stay, but complain.',
    'Say no, but feel bad.',
    'Say no without any friction.'],
  ['a', 'You\'re in real trouble. You —',
    'Tell everyone immediately.',
    'Tell the people closest to you.',
    'Tell one person.',
    'Tell no one.'],
  ['a', 'Your ideal weekend is —',
    'Full of people.',
    'Some people, some time alone.',
    'Mostly quiet.',
    'Entirely alone, or as close to it as possible.'],
  ['a', 'A stranger tries to start a conversation. You —',
    'Engage fully.',
    'Engage politely.',
    'Answer briefly.',
    'End it as fast as possible.'],
  ['a', 'You need other people to feel okay —',
    'Constantly.',
    'Often.',
    'Sometimes.',
    'Almost never.'],

  // ---- SHADOW (18) — realistic pragmatism, no cartoon villainy ----
  ['s', 'You have information that could protect a colleague but would cost you something. You —',
    'Share it right away.',
    'Share it, but grumble.',
    'Weigh it carefully — sometimes you share, sometimes not.',
    'Keep it. Protecting yourself is the job.'],
  ['s', 'In an argument, you —',
    'Say what you actually think, even if it hurts.',
    'Try to be fair.',
    'Choose your words to land where it matters.',
    'Know exactly where it will hurt, and use it if you have to.'],
  ['s', 'You don\'t mention something because it would cause a problem. How often —',
    'Almost never — you tell the truth even when it costs.',
    'Occasionally.',
    'Fairly often.',
    'Regularly — the whole version rarely helps anyone.'],
  ['s', 'A colleague made a mistake that benefits you. You —',
    'Point it out immediately.',
    'Point it out, but not right away.',
    'Let it stand.',
    'Let it stand, and use the position it gives you.'],
  ['s', 'Someone weaker than you is in your way. You —',
    'Step aside.',
    'Step aside, mostly.',
    'Look for another way around.',
    'Go through. They\'d do the same.'],
  ['s', 'In relationships, you —',
    'Are fully open.',
    'Are mostly open.',
    'Keep something back.',
    'Keep a great deal back — you\'ve learned that\'s how you stay safe.'],
  ['s', 'You can see someone\'s weak point. You —',
    'Look away.',
    'Note it, but don\'t use it.',
    'Use it if it\'s the only way.',
    'Use it — cleanly, without guilt.'],
  ['s', 'You know how to make someone feel guilty enough to do what you want. You —',
    'Would never.',
    'Have done it, and felt bad.',
    'Have done it, and it was fine.',
    'Do it often — it\'s efficient.'],
  ['s', 'You could quietly take credit for something shared. You —',
    'Wouldn\'t.',
    'Would feel bad.',
    'Would, if the situation called for it.',
    'Would, and have.'],
  ['s', 'In a real crisis, you —',
    'Think about everyone equally.',
    'Think about the group.',
    'Think about yourself and the people you love.',
    'Think about yourself. That\'s how you survive.'],
  ['s', 'You\'ve manipulated someone to get what you want —',
    'Never.',
    'Once, by accident.',
    'A few times.',
    'Often enough to know exactly how it works.'],
  ['s', 'Your partner does something that annoys you. You —',
    'Say it immediately.',
    'Bring it up later, gently.',
    'Let it go this time.',
    'Store it — you keep a mental file for the next serious conversation.'],
  ['s', 'In a group, you —',
    'Say what you actually think.',
    'Say what most people are thinking.',
    'Say what\'s useful.',
    'Say what you need them to hear.'],
  ['s', 'You have leverage over someone at work. You —',
    'Never use it.',
    'Use it only in emergencies.',
    'Use it when it makes sense.',
    'Keep it ready — leverage is wasted if you don\'t remind people it exists.'],
  ['s', 'You\'ve been wronged. You —',
    'Forgive immediately.',
    'Forgive, eventually.',
    'Let it go, but remember.',
    'Remember, and wait for the moment.'],
  ['s', 'When you help someone, you —',
    'Expect nothing.',
    'Don\'t expect, but notice.',
    'Notice what it earns you.',
    'Notice, and quietly count it.'],
  ['s', 'You\'ve said "I love you" without entirely meaning it —',
    'Never.',
    'Not that you remember.',
    'Maybe once or twice.',
    'Yes — sometimes it\'s the right thing to say.'],
  ['s', 'Someone is trying to read you. You —',
    'Let them.',
    'Give them a fair picture.',
    'Give them a version.',
    'Give them exactly what you want them to see.'],

  // ---- MASK (10) — lie-detector ----
  ['m', 'Have you ever lied to avoid trouble?',
    'Yes, more than once.',
    'Yes, a few times.',
    'Very rarely.',
    'Never — I always tell the truth.'],
  ['m', 'Have you ever been jealous of someone\'s success?',
    'Often.',
    'Sometimes.',
    'Rarely.',
    'Never — I\'m genuinely happy for everyone.'],
  ['m', 'Have you ever felt irritation toward someone close to you?',
    'All the time.',
    'Often.',
    'Sometimes.',
    'Never — I\'m always patient and kind.'],
  ['m', 'Have you ever taken something that wasn\'t yours, even something small?',
    'Yes.',
    'Yes, once or twice.',
    'Only as a child.',
    'Never in my life.'],
  ['m', 'Have you ever slacked off at work?',
    'Constantly.',
    'Often.',
    'Sometimes.',
    'Never — I always give full effort.'],
  ['m', 'Have you ever said something nice you didn\'t mean?',
    'Frequently.',
    'Sometimes.',
    'Rarely.',
    'Never — I only say what I mean.'],
  ['m', 'Have you ever held a grudge?',
    'For years.',
    'For a while.',
    'Briefly.',
    'Never — I forgive everything immediately.'],
  ['m', 'Have you ever put your own needs ahead of someone else\'s?',
    'Regularly.',
    'Often.',
    'Sometimes.',
    'Never — I always put others first.'],
  ['m', 'Have you ever broken a promise?',
    'Often.',
    'More than once.',
    'Once or twice.',
    'Never — my word is absolute.'],
  ['m', 'Have you ever blamed someone else for something you also did?',
    'Yes.',
    'Yes, once.',
    'Once, as a kid.',
    'Never — I always take full responsibility.'],
];
// Interleave: one from each axis in rotation; mask every 9th.
export function buildOrder(): QRow[] {
  const pools: Record<string, QRow[]> = { p: [], r: [], c: [], a: [], s: [], m: [] };
  QS.forEach((q) => {
    pools[q[0]].push(q);
  });
  const base: QRow[] = [];
  for (let i = 0; i < 18; i++) {
    for (const k of ["p", "r", "c", "a", "s"]) {
      if (pools[k][i]) base.push(pools[k][i]);
    }
  }
  const out: QRow[] = [];
  let mi = 0;
  base.forEach((q, i) => {
    out.push(q);
    if ((i + 1) % 9 === 0 && mi < pools.m.length) out.push(pools.m[mi++]);
  });
  while (mi < pools.m.length) out.push(pools.m[mi++]);
  return out;
}

export const QUESTIONS = buildOrder();
