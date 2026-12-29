// Content for the free web test on purposebased.app. Questions, type names and texts come from the
// PurposeBased iPhone app (Resources/questions.json "starter", readings.json, engine.en.json, themes.json),
// so the web picture and the app's first picture are scored the same way. Edit the texts in the app repo first, then here.
export interface TestOption { t: string; g: Record<string, number>; v?: string; d?: string; c?: string; p?: string }
export interface TestQuestion { id: string; p: string; sub: string; multi: number; o: TestOption[] }
export interface TestType { key: string; slug: string; name: string; line: string; art: string; insight: string }
export interface TestText { t: string; d: string; use: string }

export const TEST_QUESTIONS: TestQuestion[] = [
 {
  "id": "s1",
  "p": "Which afternoon would fly by?",
  "sub": "Pick up to three that feel like you.",
  "multi": 3,
  "o": [
   {
    "t": "Untangling a hard puzzle",
    "g": {
     "analyse": 2,
     "research": 1
    }
   },
   {
    "t": "Building or fixing something real",
    "g": {
     "build": 2,
     "fix": 1
    }
   },
   {
    "t": "A long talk with someone who needed it",
    "g": {
     "care": 2,
     "connect": 1
    }
   },
   {
    "t": "Sketching an idea nobody has tried",
    "g": {
     "create": 2,
     "persuade": 0.5
    }
   },
   {
    "t": "Getting a group behind one plan",
    "g": {
     "lead": 2,
     "organise": 1
    }
   },
   {
    "t": "Explaining something until it clicks",
    "g": {
     "teach": 2,
     "persuade": 1
    }
   }
  ]
 },
 {
  "id": "s2",
  "p": "What problem do you notice that others walk past?",
  "sub": "Pick up to three. This points at where your work could matter.",
  "multi": 3,
  "o": [
   {
    "t": "Things that are broken or wasteful",
    "c": "broken",
    "g": {}
   },
   {
    "t": "People who never get a chance to learn and grow",
    "c": "direction",
    "g": {}
   },
   {
    "t": "Rules and systems that are unfair",
    "c": "unfair",
    "g": {}
   },
   {
    "t": "The health of bodies and minds",
    "c": "health",
    "g": {}
   },
   {
    "t": "Damage to nature",
    "c": "nature",
    "g": {}
   },
   {
    "t": "People who feel lost or unseen",
    "c": "lost",
    "g": {}
   }
  ]
 },
 {
  "id": "s3",
  "p": "What would make an ordinary Tuesday feel worth it?",
  "sub": "Pick up to three.",
  "multi": 3,
  "o": [
   {
    "t": "Someone is better off because of me",
    "v": "meaning",
    "g": {}
   },
   {
    "t": "I got better at something that matters to me",
    "v": "mastery",
    "g": {}
   },
   {
    "t": "I did it my own way",
    "v": "freedom",
    "g": {}
   },
   {
    "t": "I spent it with people I like",
    "v": "belonging",
    "g": {}
   },
   {
    "t": "I know the money is steady",
    "v": "security",
    "g": {}
   },
   {
    "t": "Someone noticed the work I did",
    "v": "recognition",
    "g": {}
   }
  ]
 },
 {
  "id": "s4",
  "p": "What would hurt most at work?",
  "sub": "Pick up to three. The answer shows what drives you.",
  "multi": 3,
  "o": [
   {
    "t": "Feeling unneeded",
    "g": {}
   },
   {
    "t": "Being controlled or boxed in",
    "g": {}
   },
   {
    "t": "Being ordinary, and not original",
    "g": {}
   },
   {
    "t": "Not being good enough",
    "g": {}
   },
   {
    "t": "Being stuck in the same thing",
    "g": {}
   },
   {
    "t": "Being left without support",
    "g": {}
   }
  ]
 },
 {
  "id": "s5",
  "p": "At work, what drains you faster?",
  "sub": "Pick up to three. Knowing this saves years.",
  "multi": 3,
  "o": [
   {
    "t": "Doing the same thing again and again",
    "d": "drain:repetition",
    "g": {}
   },
   {
    "t": "Long stretches with nobody around",
    "d": "drain:isolated",
    "g": {}
   },
   {
    "t": "Back to back meetings and people",
    "d": "drain:meetings",
    "g": {}
   },
   {
    "t": "No clear plan and shifting priorities",
    "d": "drain:vague",
    "g": {}
   },
   {
    "t": "Being watched while I work",
    "d": "drain:watched",
    "g": {}
   },
   {
    "t": "Rules nobody can explain",
    "d": "drain:rules",
    "g": {}
   }
  ]
 },
 {
  "id": "s6",
  "p": "Who do you do your best work beside?",
  "sub": "Pick up to three.",
  "multi": 3,
  "o": [
   {
    "t": "People who decide fast",
    "p": "fast",
    "g": {}
   },
   {
    "t": "People who think deeply",
    "p": "deep",
    "g": {}
   },
   {
    "t": "People who are warm and open",
    "p": "warm",
    "g": {}
   },
   {
    "t": "People who are blunt and honest",
    "p": "blunt",
    "g": {}
   },
   {
    "t": "People who are wildly creative",
    "p": "wild",
    "g": {}
   },
   {
    "t": "People who leave me alone to get on",
    "p": "alone",
    "g": {}
   }
  ]
 }
];

// Order matters: on a tie the first type wins.
export const TEST_TYPES: TestType[] = [
 {
  "key": "analyse",
  "slug": "clarifier",
  "name": "The Clarifier",
  "line": "You find the signal in the noise.",
  "art": "teal",
  "insight": "People bring you their mess because you hand it back with a shape. Work that gives you complexity and asks for clarity will feel natural, not tiring."
 },
 {
  "key": "research",
  "slug": "seeker",
  "name": "The Seeker",
  "line": "You keep going until it makes sense.",
  "art": "night",
  "insight": "Depth is your speed. Places that reward getting it right will suit you better than places that reward getting it fast."
 },
 {
  "key": "build",
  "slug": "maker",
  "name": "The Maker",
  "line": "You turn ideas into something solid.",
  "art": "walkers",
  "insight": "You feel most alive when you can point at what you made. Roles made only of meetings may leave you restless, even when they pay well."
 },
 {
  "key": "fix",
  "slug": "fixer",
  "name": "The Fixer",
  "line": "You find what is broken and make it work.",
  "art": "trail",
  "insight": "A clear problem with a real cause gives you energy. Look for work where something stops working and you are the one who finds out why."
 },
 {
  "key": "care",
  "slug": "keeper",
  "name": "The Keeper",
  "line": "You stay steady when others cannot.",
  "art": "night",
  "insight": "Your calm is a skill, not only a trait. Work where hard moments are part of the job will use it, as long as you also have a place to recover."
 },
 {
  "key": "connect",
  "slug": "connector",
  "name": "The Connector",
  "line": "People open up around you.",
  "art": "dawn",
  "insight": "Trust forms quickly around you. Work where relationships are the material, not a side effect, will feel the most like you."
 },
 {
  "key": "teach",
  "slug": "lightkeeper",
  "name": "The Lightkeeper",
  "line": "You make things clear for others.",
  "art": "night",
  "insight": "You light up when someone else finally understands. That fits inside many fields, so pick the field you care about and bring the explaining with you."
 },
 {
  "key": "lead",
  "slug": "pathmaker",
  "name": "The Pathmaker",
  "line": "You give a group its direction.",
  "art": "trail",
  "insight": "When there is no plan, you start one. Small chances to lead now will tell you more than any title later."
 },
 {
  "key": "create",
  "slug": "inventor",
  "name": "The Inventor",
  "line": "You see options others miss.",
  "art": "dawn",
  "insight": "Ideas are your raw material. You will do best where you are allowed to try things that might not work the first time."
 },
 {
  "key": "organise",
  "slug": "architect",
  "name": "The Architect",
  "line": "You bring order to chaos.",
  "art": "teal",
  "insight": "You build the systems other people rely on. Work where reliability is noticed and rewarded will feel fair to you."
 },
 {
  "key": "persuade",
  "slug": "storyteller",
  "name": "The Storyteller",
  "line": "You make ideas land.",
  "art": "summit",
  "insight": "People follow your story. You will do your best work when you represent something you truly believe in."
 }
];

export const TEST_STRENGTHS: (TestText & { key: string })[] = [
 {
  "key": "analyse",
  "t": "Making sense of complexity",
  "d": "You find the few things that matter inside a mess of detail.",
  "use": "Look for work where someone hands you the mess and wants clarity back."
 },
 {
  "key": "build",
  "t": "Making things real",
  "d": "You are happiest when an idea becomes something solid you can point at.",
  "use": "Choose work with a visible finished result, not only meetings about one."
 },
 {
  "key": "connect",
  "t": "Reading and trusting people",
  "d": "People open up to you quickly, and you notice what they are not saying.",
  "use": "Look for work where relationships are the material, not a side effect."
 },
 {
  "key": "teach",
  "t": "Making things clear for others",
  "d": "You explain so that people leave understanding more than they came with.",
  "use": "Look for roles where explaining is part of the job, in any field you care about."
 },
 {
  "key": "lead",
  "t": "Setting direction",
  "d": "In a group with no plan, you are the one who starts shaping one.",
  "use": "Try small leadership first: a project, a group, a week of coordinating."
 },
 {
  "key": "create",
  "t": "Coming up with what is new",
  "d": "You see options other people do not, and you like putting them on the table.",
  "use": "Protect time for making and trying. Ideas are your raw material."
 },
 {
  "key": "organise",
  "t": "Turning chaos into order",
  "d": "You build the system, the checklist or the routine that makes things run.",
  "use": "Look for work where reliability is valued and rewarded."
 },
 {
  "key": "persuade",
  "t": "Moving people with a story",
  "d": "You can make an idea land, and people tend to follow when you tell it.",
  "use": "Try work where you represent an idea you believe in."
 },
 {
  "key": "care",
  "t": "Staying steady with people",
  "d": "You stay patient and present with people when things are hard.",
  "use": "Look for work where the hard moments are part of the value."
 },
 {
  "key": "research",
  "t": "Digging until it makes sense",
  "d": "You keep going after others stop, until the thing is understood.",
  "use": "Work that rewards depth over speed fits you."
 },
 {
  "key": "fix",
  "t": "Finding what is broken",
  "d": "You like a problem with a cause, and you enjoy the moment it clicks.",
  "use": "Look for practical roles with real faults to find and fix."
 }
];

export const TEST_VALUES: Record<string, TestText> = {
 "meaning": {
  "t": "Meaning and impact",
  "d": "Work that matters to someone beyond you.",
  "use": "Weigh every option by who is better off because of it."
 },
 "freedom": {
  "t": "Freedom",
  "d": "Control over your time, place and way of working.",
  "use": "Count independence and flexibility as real pay."
 },
 "mastery": {
  "t": "Mastery",
  "d": "Getting really good at something hard.",
  "use": "Choose places with a craft and people better than you."
 },
 "belonging": {
  "t": "Belonging",
  "d": "Being part of a team that has your back.",
  "use": "Pick the team as carefully as the job."
 },
 "security": {
  "t": "Security",
  "d": "A steady income and a future you can plan.",
  "use": "Be honest about how much risk you can carry right now."
 },
 "money": {
  "t": "Money",
  "d": "A comfortable life, and room to say yes to things.",
  "use": "Work out the number you need. It is usually lower than the number you fear."
 },
 "recognition": {
  "t": "Recognition",
  "d": "Being seen and respected for what you do.",
  "use": "Look for places where good work gets noticed."
 }
};

export const TEST_DRAINS: Record<string, TestText> = {
 "drain:meetings": {
  "t": "Back to back meetings",
  "d": "Too many people in a row empties you, even when each one is fine.",
  "use": "Look for roles with long blocks between conversations."
 },
 "drain:repetition": {
  "t": "Repetition",
  "d": "The same task again and again drains you faster than hard work.",
  "use": "Avoid roles that are mostly one repeated task."
 },
 "drain:conflict": {
  "t": "Conflict and tension",
  "d": "Friction takes more from you than most.",
  "use": "Notice how much conflict a role carries before you take it."
 },
 "drain:vague": {
  "t": "No clear plan",
  "d": "Unclear priorities cost you energy every hour.",
  "use": "Ask how priorities are set. Look for clear ones."
 },
 "drain:watched": {
  "t": "Being watched while you work",
  "d": "You do your best work unobserved, and show it when it is ready.",
  "use": "Look for outcome based work, not presence based work."
 },
 "drain:admin": {
  "t": "Admin and forms",
  "d": "Paperwork can sink your whole day.",
  "use": "Count the admin in any independent path. It is more than people think."
 },
 "drain:selling": {
  "t": "Selling and pushing",
  "d": "Pushing for a yes costs you more than the work itself.",
  "use": "Look for roles where the work speaks first."
 },
 "drain:isolated": {
  "t": "Working with no one around",
  "d": "Long stretches alone leave you flat.",
  "use": "Look for shared spaces, teams or regular contact."
 },
 "drain:noise": {
  "t": "Noise and interruptions",
  "d": "Constant interruption breaks your focus and your mood.",
  "use": "Ask about the working space before you accept a role."
 },
 "drain:pressure": {
  "t": "Pressure and tight deadlines",
  "d": "Constant urgency wears you down.",
  "use": "Prefer steady roles, or work with clear seasons."
 },
 "drain:rules": {
  "t": "Rules with no reason",
  "d": "You lose energy fast when nobody can explain why.",
  "use": "Look for places that explain their reasons."
 },
 "drain:money": {
  "t": "Uncertain money",
  "d": "Not knowing where income comes from takes a lot from you.",
  "use": "Build a cushion before you try independent work."
 },
 "drain:travel": {
  "t": "Constant travel",
  "d": "Being on the move wears you out.",
  "use": "Look for work with a home base."
 },
 "drain:desk": {
  "t": "Long hours alone at a desk",
  "d": "Hours of screen time without people drain you.",
  "use": "Look for work that moves you through the day."
 }
};

export const TEST_PEOPLE: Record<string, string> = {
 "fast": "Quick deciders keep you moving. Say early what you need, so speed does not run over you.",
 "deep": "Deep thinkers give your ideas weight. Give them time, and they will give you clarity.",
 "warm": "Open, warm people let you do your best work without bracing. Look for teams that feel like this.",
 "blunt": "Honest people save you years. Their directness is a gift when you ask for it.",
 "wild": "Creative people stretch what you think is possible. Pair them with someone who finishes things.",
 "alone": "You work best with room. Look for colleagues who trust you and check in only when it helps."
};

export const TEST_CAUSES: Record<string, string> = {
 "lost": "people who feel lost or unseen",
 "broken": "things that are broken or wasteful",
 "direction": "people who never get a chance to learn and grow",
 "unfair": "rules and systems that treat people unfairly",
 "health": "the health of bodies and minds",
 "nature": "damage to nature and the places we live"
};

// What each strength key is good at, used in the "people like you" line.
export const TEST_GAPS: Record<string, string> = {
 "analyse": "makes sense of complexity",
 "research": "goes deep on the facts",
 "build": "turns plans into real things",
 "fix": "finds and solves what is broken",
 "care": "looks after people steadily",
 "connect": "builds trust quickly",
 "teach": "explains things clearly",
 "lead": "sets direction and rallies a group",
 "create": "brings fresh ideas",
 "organise": "keeps everything in order",
 "persuade": "makes the case and wins people over"
};

export const TOUCH = 'with a touch of';
