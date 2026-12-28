// Content for the free web test on purposebased.app. Questions, type names and texts come from the
// PurposeBased iPhone app (Resources/questions.json "starter", Resources/readings.json), so the web picture
// and the app's first picture are scored the same way. Edit the texts in the app repo first, then here.
export interface TestOption { t: string; g: Record<string, number> }
export interface TestQuestion { id: string; p: string; sub: string; multi: number; o: TestOption[] }
export interface TestType { key: string; slug: string; name: string; line: string; art: string; insight: string }
export interface TestStrength { key: string; t: string; d: string; use: string }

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
        "g": {}
      },
      {
        "t": "People who never get a chance to learn and grow",
        "g": {}
      },
      {
        "t": "Rules and systems that are unfair",
        "g": {}
      },
      {
        "t": "The health of bodies and minds",
        "g": {}
      },
      {
        "t": "Damage to nature",
        "g": {}
      },
      {
        "t": "People who feel lost or unseen",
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
        "g": {}
      },
      {
        "t": "I got better at something that matters to me",
        "g": {}
      },
      {
        "t": "I did it my own way",
        "g": {}
      },
      {
        "t": "I spent it with people I like",
        "g": {}
      },
      {
        "t": "I know the money is steady",
        "g": {}
      },
      {
        "t": "Someone noticed the work I did",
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
        "g": {}
      },
      {
        "t": "Long stretches with nobody around",
        "g": {}
      },
      {
        "t": "Back to back meetings and people",
        "g": {}
      },
      {
        "t": "No clear plan and shifting priorities",
        "g": {}
      },
      {
        "t": "Being watched while I work",
        "g": {}
      },
      {
        "t": "Rules nobody can explain",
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
        "g": {}
      },
      {
        "t": "People who think deeply",
        "g": {}
      },
      {
        "t": "People who are warm and open",
        "g": {}
      },
      {
        "t": "People who are blunt and honest",
        "g": {}
      },
      {
        "t": "People who are wildly creative",
        "g": {}
      },
      {
        "t": "People who leave me alone to get on",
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

export const TEST_STRENGTHS: TestStrength[] = [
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

export const TOUCH = 'with a touch of';
