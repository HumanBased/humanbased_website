// Search-driven PurposeBased articles, round 3 (drafts on a preview). Same shape as pbArticlesSeo.ts.
// Built from the search map of 29 Dec: quarter-life crisis, jobs that help people, self discovery.
import type { PBArticleEntry } from './pbArticles';

const HUB = '[what should I do with my life](/purposebased/articles/what-do-i-do-with-my-life)';
const TEST = '[free strengths and career test](/purposebased/test)';
const A = '/purposebased/articles/';
const IMG = '/images/manual/';

const cta = (heading: string, text: string) => ({
  heading,
  text,
  links: `See [how it works](/purposebased/how-it-works), take the ${TEST} (under 2 minutes), or visit the [PurposeBased home page](/purposebased). Not sure where to start? Read ${HUB}.`,
});

export const PB_ARTICLES_PURPOSE: PBArticleEntry[] = [
  {
    slug: 'quarter-life-crisis',
    title: 'Quarter-Life Crisis: What It Is and What Helps',
    metaTitle: 'Quarter-Life Crisis: Signs, Causes and What Helps | PurposeBased',
    metaDescription:
      'A quarter-life crisis is a stretch in your twenties or early thirties when the life you are building stops feeling like yours. What it feels like, why it happens, and what helps.',
    published: '2026-12',
    theme: 'light',
    cta: cta('Start with a first picture of yourself', 'PurposeBased helps you see your strengths, what matters to you and the directions that fit them, so the next choice is one you made on purpose.'),
    blocks: [
      { t: 'p', text: 'A quarter-life crisis is a stretch, usually somewhere in your twenties or early thirties, when the life you are building stops feeling like yours and you start asking whether it should. It is not a medical diagnosis, and it is far more common than people admit. It usually eases when you stop trying to solve your whole life at once and start finding out, in small ways, what fits you.' },
      { t: 'p', text: 'If you are in the middle of it, the main thing to know is this: feeling lost at this age is not proof that you chose wrong. Very often it is the first honest question you have asked yourself in years.' },
      { t: 'h2', text: 'What does a quarter-life crisis feel like?' },
      { t: 'ul', items: [
        'The job looks fine on paper and feels flat.',
        'Everyone else seems to be ahead of you, or at least sure of where they are going.',
        'Choices that felt open at 21 now feel permanent: the city, the career, the people.',
        'You scroll through other lives and come away with a quiet sense of falling behind.',
        'You can’t say what you want, only that this isn’t quite it.',
      ] },
      { t: 'h2', text: 'Why does it happen in your twenties?' },
      { t: 'p', text: 'For many people these years are the first time nobody is arranging the next step for them. School, then a first job, then a routine: the structure that told you what to do next runs out, and the question of what you want takes its place. The psychologist Jeffrey Arnett called this period emerging adulthood, and described it as a time of exploring who you are, of instability, and of feeling in between. Feeling unsettled in it is part of the stage, not a flaw in you.' },
      { t: 'p', text: 'Add to that how much of your future seems to be decided at once, and it is easy to see why it feels heavy.' },
      { t: 'h2', text: 'Why do I feel like my life is over at 30?' },
      { t: 'p', text: 'Because a handful of choices start to look fixed at the same moment: your job, where you live, who you are with. They are less fixed than they feel. People change field, move country and start over well after 30. What has changed is not your options, but how many of them you can still see from where you stand.' },
      { t: 'img', src: `${IMG}first-reading.webp`, alt: 'The first reading screen in the PurposeBased app, with a profile card for a type called The Clarifier and a list of strengths below it.', caption: 'A first picture of your strengths can make the question smaller than it feels.' },
      { t: 'h2', text: 'What helps with a quarter-life crisis?' },
      { t: 'ol', items: [
        '**Name what is actually bothering you.** “My whole life is wrong” is too big to work on. “I dread Mondays because I do the same task all day” is something you can change.',
        '**Shrink the question.** Swap “what should I do with my life?” for “what is one thing I could try this month?”',
        '**Run one small experiment a month.** Take a short course, shadow someone, do a side project for six weeks. A small test tells you more than a year of thinking.',
        '**Talk to someone a few years ahead.** Ask what they wish they had known at your age, and how they chose.',
        '**Protect the basics.** Sleep, movement and time with people make everything else clearer.',
      ] },
      { t: 'p', text: `If you would like a starting point, the ${TEST} gives you a first picture of your strengths in under 2 minutes. For the bigger question, read ${HUB}.` },
      { t: 'h2', text: 'When is it more than a crisis of direction?' },
      { t: 'p', text: 'If the heaviness lasts for weeks, if you stop enjoying everything, or if sleep and appetite change, talk to a doctor or someone you trust. If you ever think about harming yourself, contact your local emergency number or a crisis line straight away. You do not have to wait for things to get worse before asking for help.' },
      { t: 'takeaways', items: [
        'A quarter-life crisis is a common, temporary stretch of questioning, not a diagnosis and not a sign you chose wrong.',
        'It often arrives when the structure that told you what to do next runs out.',
        'Make the question smaller: name the real problem and try one small experiment a month.',
        'If the low mood is heavy or lasts, reach out to a doctor or someone you trust.',
      ] },
      { t: 'sources', items: [
        'Jeffrey Jensen Arnett (2000), Emerging adulthood: A theory of development from the late teens through the twenties, American Psychologist 55(5), 469 to 480',
      ] },
    ],
  },
  {
    slug: 'ikigai',
    title: 'What Is Ikigai? A Plain Guide to Finding Yours',
    metaTitle: 'Ikigai: What It Means and How to Find Yours | PurposeBased',
    metaDescription:
      'Ikigai is a Japanese word for what makes life feel worth living. What it means, how to read the four-circle diagram, and a practical way to find yours.',
    published: '2026-12',
    theme: 'light',
    cta: cta('Bring your strengths to the four questions', 'PurposeBased shows your strengths and what matters to you, so the four circles are easier to fill in.'),
    blocks: [
      { t: 'p', text: 'Ikigai is a Japanese word for the thing that makes your days feel worth getting up for. It is not necessarily one grand purpose, as we might think. It can be small, such as a garden, a team you coach or a craft you keep improving, and it is usually found through what you do, not what you decide.' },
      { t: 'diagram', kind: 'ikigai', alt: 'Four overlapping circles: what you love, what you’re good at, what the world needs, and what you can be rewarded for. Ikigai sits where all four meet.', caption: 'The four questions behind the idea. Ikigai sits where they meet.' },
      { t: 'h2', text: 'What does ikigai mean?' },
      { t: 'p', text: 'In everyday Japanese, ikigai is a gentle word: a sense that your life has some reason to it, whether that is family, work, a hobby or a daily ritual. It does not have to be impressive or paid.' },
      { t: 'p', text: 'The diagram above, with its four overlapping circles, is a more recent blend of that idea with questions people ask about careers. It is still a handy way to check a direction, as long as you do not treat the middle as a finish line.' },
      { t: 'h2', text: 'How do I read the four circles?' },
      { t: 'ul', items: [
        '**What you love.** What you lose track of time doing.',
        '**What you are good at.** What people come to you for.',
        '**What the world needs.** Who is better off because of what you do.',
        '**What you can be rewarded for.** Whether it can support the life you want.',
      ] },
      { t: 'p', text: 'Where two circles meet, you get something close: love plus skill is a passion, skill plus reward is a profession, reward plus need is a vocation, and need plus love is a mission. Ikigai is where all four overlap, and for most people it only half-meets at first. That is normal.' },
      { t: 'h2', text: 'How do I find my ikigai?' },
      { t: 'p', text: 'Do not try to fill all four circles in one sitting. Pick the two you know best and look for work that touches both. Then test one small step for two weeks, watch how it feels, and add the next circle. Over a few months the picture gets clearer, because you are working from evidence, not guesses.' },
      { t: 'h2', text: 'Is there an ikigai test?' },
      { t: 'p', text: `There are many online, but a test only gives a first picture. Our own ${TEST} takes under 2 minutes and shows the strengths and values to bring into the four questions. For the bigger question, read ${HUB}.` },
      { t: 'takeaways', items: [
        'Ikigai is a feeling of a life worth living, not a job title.',
        'The four-circle diagram is a check, not a verdict.',
        'Start with the two circles you know best, then add the third and fourth by trying things.',
        'A first picture of your strengths makes the circles easier to fill.',
      ] },
    ],
  },
  {
    slug: 'i-have-no-passion',
    title: 'I Have No Passion: What to Do When Nothing Excites You',
    metaTitle: 'I Have No Passion: What to Do When Nothing Excites You | PurposeBased',
    metaDescription:
      'No passion, no spark? You are not broken. Passion usually follows doing, not the other way round. Why it happens and five small ways to find something that holds you.',
    published: '2026-12',
    cta: cta('Start from what you already have', 'PurposeBased shows the strengths and values you already bring, and small real missions to find out what holds your attention.'),
    blocks: [
      { t: 'p', text: 'If you have no passion, you are not broken, and you are in good company, because we’re going to help you go through that in the next few minutes. Today might be the day you follow your purpose. Passion usually follows doing, not the other way round: people grow interested in something by getting better at it, being useful with it and spending time on it. So the way out is to try small things until one holds your attention, not to wait for a spark.' },
      { t: 'h2', text: 'Why do I have no passion?' },
      { t: 'ul', items: [
        '**You are tired.** Long stretches of work, study or worry leave little energy for curiosity.',
        '**You never had room to explore.** If the next step was always arranged for you, nobody asked what you liked.',
        '**You are waiting for a big feeling.** Interests often start quiet: “that was kind of interesting.”',
        '**You are comparing.** Hearing “follow your passion” again and again makes ordinary interest feel like failure.',
      ] },
      { t: 'p', text: 'Researchers at Stanford and Yale found that people who believe interests are developed, not found ready-made, stay more open to new areas and push through difficulty better. In other words, believing that passion has to arrive on its own can get in the way of finding it.' },
      { t: 'h2', text: 'How do I find my passion?' },
      { t: 'ol', items: [
        '**Lower the bar.** Look for “interesting”, not “obsessed”. Interesting is enough to start with.',
        '**Follow small curiosity for two weeks.** Pick the thing you keep glancing at: a topic, a skill, a kind of work. Give it a few hours.',
        '**Notice where time disappears.** The tasks you lose track of are clues, even if they seem unimportant.',
        '**Try something that helps someone.** Many people find interest through being useful, not through enjoying the topic first.',
        '**Stay with one thing long enough to get a little good.** Skill makes things more interesting, so give something a real chance before you drop it.',
      ] },
      { t: 'img', src: `${IMG}tab-missions.webp`, alt: 'PurposeBased app Missions screen with the heading Learn by doing and the line: Small real steps that turn guesses into evidence. Below it, one planned mission: Explain something you know in five minutes, with three steps.', caption: 'Small missions in the app turn guesses into evidence.' },
      { t: 'h2', text: 'What if nothing interests me at all?' },
      { t: 'p', text: 'If nothing interests you, you have also stopped enjoying things you used to enjoy, and this has lasted for weeks, talk to a doctor or someone you trust. That is not a failure of passion, and it is worth looking at properly. If you ever think about harming yourself, contact your local emergency number or a crisis line straight away.' },
      { t: 'p', text: `For a first picture of your strengths to experiment from, take the ${TEST}, which takes under 2 minutes. For the bigger question, read ${HUB}.` },
      { t: 'takeaways', items: [
        'Having no passion is common and does not mean something is wrong with you.',
        'Interest usually grows from doing, so try small things instead of waiting for a spark.',
        'Aim for “interesting”, give it two weeks, and stay long enough to get a little good.',
        'If you have lost interest in everything for weeks, talk to a doctor or someone you trust.',
      ] },
      { t: 'sources', items: [
        'Paul A. O’Keefe, Carol S. Dweck and Gregory M. Walton (2018), Implicit Theories of Interest: Finding Your Passion or Developing It?, Psychological Science 29(10), 1653 to 1664',
      ] },
    ],
  },
];
