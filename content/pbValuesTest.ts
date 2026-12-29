// Content for the free values test on purposebased.app. The ten questions come from the PurposeBased iPhone
// app (Resources/questions.json "valueQuestions"); the order of values on a tie is readings.json "valueOrder".
export interface ValueQuestion { p: string; o: { k: string; t: string }[] }
export const VALUE_QUESTIONS: ValueQuestion[] = [
 {
  "p": "Look around where you live and work. What fills the space most?",
  "o": [
   {
    "k": "meaning",
    "t": "Things that remind me what matters, like causes, books on purpose, photos of people I help"
   },
   {
    "k": "freedom",
    "t": "Open space, few things, room to move and change plans"
   },
   {
    "k": "mastery",
    "t": "Tools, books and gear for something I am getting good at"
   },
   {
    "k": "belonging",
    "t": "Things from people I love, and room for guests"
   },
   {
    "k": "security",
    "t": "Order, solid things that last, papers in the right place"
   },
   {
    "k": "money",
    "t": "Things that show or grow what I earn"
   },
   {
    "k": "recognition",
    "t": "Awards, work I am proud of, things I made that others see"
   }
  ]
 },
 {
  "p": "When nobody expects anything of you, where does your time go?",
  "o": [
   {
    "k": "meaning",
    "t": "Helping someone, or working on something that matters to others"
   },
   {
    "k": "freedom",
    "t": "Wandering, trying new things, doing what I feel like"
   },
   {
    "k": "mastery",
    "t": "Practising or studying something I want to be great at"
   },
   {
    "k": "belonging",
    "t": "Being with family and friends"
   },
   {
    "k": "security",
    "t": "Sorting out the practical side of life, planning ahead"
   },
   {
    "k": "money",
    "t": "Working on ways to earn more"
   },
   {
    "k": "recognition",
    "t": "Making or sharing something I want people to see"
   }
  ]
 },
 {
  "p": "What do you always have energy for, even when you are tired?",
  "o": [
   {
    "k": "meaning",
    "t": "A conversation or task that helps someone"
   },
   {
    "k": "freedom",
    "t": "Anything that is entirely my own choice"
   },
   {
    "k": "mastery",
    "t": "One more hour on the thing I am improving at"
   },
   {
    "k": "belonging",
    "t": "A night with people I like"
   },
   {
    "k": "security",
    "t": "Making sure the important things are covered"
   },
   {
    "k": "money",
    "t": "A chance to earn or build something that pays"
   },
   {
    "k": "recognition",
    "t": "A chance to show what I can do"
   }
  ]
 },
 {
  "p": "Where does your spare money go first?",
  "o": [
   {
    "k": "meaning",
    "t": "Causes, gifts or things that help others"
   },
   {
    "k": "freedom",
    "t": "Trips, experiences and keeping my options open"
   },
   {
    "k": "mastery",
    "t": "Courses, books and better tools"
   },
   {
    "k": "belonging",
    "t": "Time and things with the people close to me"
   },
   {
    "k": "security",
    "t": "Savings and insurance"
   },
   {
    "k": "money",
    "t": "Investments or things that grow it"
   },
   {
    "k": "recognition",
    "t": "Clothes, gear or things that make an impression"
   }
  ]
 },
 {
  "p": "Where are you most organised?",
  "o": [
   {
    "k": "meaning",
    "t": "Anything connected to a cause or to people I look after"
   },
   {
    "k": "freedom",
    "t": "My calendar, so I keep time for myself"
   },
   {
    "k": "mastery",
    "t": "My learning and my practice"
   },
   {
    "k": "belonging",
    "t": "Plans, birthdays and gatherings with people"
   },
   {
    "k": "security",
    "t": "Bills, records and backups"
   },
   {
    "k": "money",
    "t": "Accounts, numbers and deals"
   },
   {
    "k": "recognition",
    "t": "My portfolio, profile and how I present myself"
   }
  ]
 },
 {
  "p": "Where are you most disciplined, with nobody checking?",
  "o": [
   {
    "k": "meaning",
    "t": "Showing up for people who depend on me"
   },
   {
    "k": "freedom",
    "t": "Protecting my own time and choices"
   },
   {
    "k": "mastery",
    "t": "Daily practice at something hard"
   },
   {
    "k": "belonging",
    "t": "Keeping in touch with the people who matter"
   },
   {
    "k": "security",
    "t": "Saving and keeping routines steady"
   },
   {
    "k": "money",
    "t": "Chasing results that bring income"
   },
   {
    "k": "recognition",
    "t": "Delivering work that gets noticed"
   }
  ]
 },
 {
  "p": "What do you think about most, in a quiet moment?",
  "o": [
   {
    "k": "meaning",
    "t": "What I could do that really matters"
   },
   {
    "k": "freedom",
    "t": "Where I would live and how I would spend my days if I chose"
   },
   {
    "k": "mastery",
    "t": "How to get better at what I do"
   },
   {
    "k": "belonging",
    "t": "The people I love and how they are"
   },
   {
    "k": "security",
    "t": "Whether things will be okay"
   },
   {
    "k": "money",
    "t": "How to earn more and what that would give me"
   },
   {
    "k": "recognition",
    "t": "How I am seen, and what people think of my work"
   }
  ]
 },
 {
  "p": "When you can choose the subject, what do you talk about most?",
  "o": [
   {
    "k": "meaning",
    "t": "Causes, people to help, what the world needs"
   },
   {
    "k": "freedom",
    "t": "Plans to travel, start something or live differently"
   },
   {
    "k": "mastery",
    "t": "What I am learning and how things work"
   },
   {
    "k": "belonging",
    "t": "Family, friends and what is happening in their lives"
   },
   {
    "k": "security",
    "t": "Practical plans, houses, futures, what is safe"
   },
   {
    "k": "money",
    "t": "Deals, business, markets and what things cost"
   },
   {
    "k": "recognition",
    "t": "Projects I am proud of and the people I admire"
   }
  ]
 },
 {
  "p": "What have your longest running goals been about?",
  "o": [
   {
    "k": "meaning",
    "t": "Making a difference to someone or something"
   },
   {
    "k": "freedom",
    "t": "Living and working on my own terms"
   },
   {
    "k": "mastery",
    "t": "Becoming truly good at something"
   },
   {
    "k": "belonging",
    "t": "Building a close family or community"
   },
   {
    "k": "security",
    "t": "A stable income and a home"
   },
   {
    "k": "money",
    "t": "Building wealth"
   },
   {
    "k": "recognition",
    "t": "Being known and respected for my work"
   }
  ]
 },
 {
  "p": "What inspires you most when you see it in someone else?",
  "o": [
   {
    "k": "meaning",
    "t": "Someone giving their life to something that matters"
   },
   {
    "k": "freedom",
    "t": "Someone who lives entirely by their own rules"
   },
   {
    "k": "mastery",
    "t": "Someone who reached the top of a craft"
   },
   {
    "k": "belonging",
    "t": "A group of people who truly look after each other"
   },
   {
    "k": "security",
    "t": "Someone who built a calm, stable life"
   },
   {
    "k": "money",
    "t": "Someone who built something valuable from nothing"
   },
   {
    "k": "recognition",
    "t": "Someone whose work became known around the world"
   }
  ]
 }
];
export const VALUE_ORDER: string[] = ["meaning", "freedom", "mastery", "belonging", "security", "money", "recognition"];
