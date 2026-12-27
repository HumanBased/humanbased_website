// Search-driven PurposeBased articles (drafts on a preview). Same shape as pbArticlesMore.ts.
import type { PBArticleEntry } from './pbArticles';

const HUB = '[what should I do with my life](/purposebased/articles/what-do-i-do-with-my-life)';

export const PB_ARTICLES_SEO: PBArticleEntry[] = [
  {
    slug: 'how-to-know-what-career-is-right-for-you',
    title: 'How to Know What Career Is Right for You',
    metaTitle: 'How to Choose a Career: Know What Is Right for You | PurposeBased',
    metaDescription:
      'How to choose a career, or tell whether yours is the right one. Four questions to check the fit, and how to test a change without risking everything.',
    published: '2026-12',
    cta: {
      heading: 'Check the direction before you climb',
      text: 'PurposeBased helps you see your strengths, values and the directions that fit them, so the next step in your career is one you chose.',
      links: `See [how it works](/purposebased/how-it-works), or visit the [PurposeBased home page](/purposebased). Not sure where to start? Read ${HUB}.`,
    },
    blocks: [
      { t: 'p', text: 'How do you know what career is right for you? You look at three things: what you are good at, what matters to you, and what the work asks of you every day. When the three line up, a career feels like yours. When they do not, you can climb for years and still feel you are going nowhere.' },
      { t: 'p', text: 'Most careers are built like that: climbing the next rung because it’s there, not because it leads anywhere we want to go. Nothing is wrong with ambition. The trouble starts when the climbing replaces the question of whether this is the right mountain.' },
      { t: 'h2', text: 'Why this question matters more right now' },
      { t: 'p', text: 'Many people already have a job and want to get better at it. That is a good instinct. But almost every job is being reinvented at the moment, because technology is changing what the work involves and what it rewards. Getting very good at something that is about to change shape is a risk. Knowing what you are good at, and what you care about, travels with you whatever happens to the job title.' },
      { t: 'p', text: 'So before the next course, the next promotion or the next push, it is worth giving a little time to a different question: is this where my strengths and values are best used?' },
      { t: 'h2', text: 'How to choose a career: four questions to ask' },
      { t: 'ol', items: [
        '**Which parts of the work give you energy?** Look at the last month. Note the tasks that made time disappear and the ones you dreaded. The pattern is usually clearer on paper than in your head.',
        '**Would you choose it again?** If you were starting today, knowing what you know, would you pick this path? A yes with a few complaints is a good sign. A hesitant no is information.',
        '**Does it fit your values?** If you care about honesty, care for others or building something lasting, check whether your work lets you act on that, or quietly works against it.',
        '**What would you regret not trying?** Regret tends to point at the direction your curiosity keeps leaning toward.',
      ] },
      { t: 'h2', text: 'If you want to stay, how to make the job fit better' },
      { t: 'p', text: 'You do not have to leave to improve the fit. Often a small change does a lot: shifting toward the tasks that give you energy, asking for a project that uses a strength you rarely use, or finding the part of the work that serves something you care about. Researchers call this job crafting: people reshaping the tasks they do, who they work with, and how they think about the purpose of the work. The idea comes from Amy Wrzesniewski and Jane Dutton, who proposed that doing this can change how meaningful a job feels.' },
      { t: 'h2', text: 'If you suspect it is the wrong mountain' },
      { t: 'p', text: 'Do not jump. Test. Spend a few weeks on small experiments: talk to two people who do the work you are curious about, take on a small project in that area, or learn one piece of it in the evenings. Each test costs little and tells you more than a year of thinking. Then decide from what you learned.' },
      { t: 'p', text: 'If you are not sure where to point those experiments, the question underneath is usually broader than a job. Our guide on ' + HUB + ' walks through it step by step.' },
      { t: 'takeaways', items: [
        'A career fits when your strengths, your values and the daily work line up.',
        'Check the direction before you invest in getting better at the climb.',
        'You can often improve the fit without leaving, by shifting toward the work that gives you energy.',
        'If you suspect a wrong fit, run small cheap experiments before any big move.',
      ] },
      { t: 'sources', items: ['[Wrzesniewski and Dutton (2001), Crafting a Job: Revisioning Employees as Active Crafters of Their Work, Academy of Management Review](https://journals.aom.org/doi/abs/10.5465/amr.2001.4378011)'] },
    ],
  },
  {
    slug: 'feeling-lost-in-life',
    title: 'Feeling Lost in Life? Where to Start',
    metaTitle: 'Feeling Lost in Life? Where to Start | PurposeBased',
    metaDescription:
      'Feeling lost in life is common, and it usually means something has changed, not that something is wrong with you. Five small steps to find your footing and your next direction.',
    published: '2026-12',
    cta: {
      heading: 'Find your footing',
      text: 'PurposeBased asks good questions about what you are good at and what matters to you, and turns your answers into directions you can try. Your answers stay on your phone.',
      links: `See [how it works](/purposebased/how-it-works), or visit the [PurposeBased home page](/purposebased). Not sure where to start? Read ${HUB}.`,
    },
    blocks: [
      { t: 'p', text: 'Feeling lost, in life or in your direction, is one of the most common experiences there is, and it is rarely a sign that something is wrong with you. More often it means the old map no longer fits: a job changed, a stage of life ended, or you reached a goal and found it did not answer the question you hoped it would.' },
      { t: 'p', text: 'You do not need the whole answer to start. You need one small next step that tells you something.' },
      { t: 'h2', text: 'Why it happens' },
      { t: 'p', text: 'We tend to follow a path set by someone else for a long time: school, a first job, the next rung. It works until it stops working. Then the lack of direction shows up all at once, usually in a quiet moment. That is uncomfortable, but it is also the moment you get to choose on purpose for the first time.' },
      { t: 'h2', text: 'Five small steps' },
      { t: 'ol', items: [
        '**Name what has changed.** Often the feeling has a cause: a move, a loss, a role that shifted. Naming it makes it smaller.',
        '**Notice what still gives you energy.** Even in a flat month, some things feel better than others. Write down three.',
        '**List what you are good at, including the ordinary things.** Strengths hide in what comes easily to you. Ask two people who know you what they would come to you for.',
        '**Try one small experiment this week.** A conversation, a class, an hour on something you are curious about. You learn direction by moving, not by waiting for certainty.',
        '**Look after the basics.** Sleep, movement and time with people make everything else clearer. If the feeling is heavy or does not lift, talking to a doctor or someone you trust is a good step.',
      ] },
      { t: 'h2', text: 'What not to do' },
      { t: 'p', text: 'Do not make a large, sudden change just to escape the feeling. And do not wait for a flash of certainty. Direction is usually built from small tries, noticed patterns and a slowly clearer picture.' },
      { t: 'p', text: 'When you are ready for the bigger question, read ' + HUB + '. It brings these steps together into one plan for the week ahead.' },
      { t: 'takeaways', items: [
        'Feeling lost usually means your old map no longer fits, not that you are broken.',
        'Name what changed, notice what gives you energy, and list what you are good at.',
        'One small experiment a week teaches more than months of waiting for certainty.',
        'Avoid big sudden changes made only to escape the feeling.',
      ] },
    ],
  },
  {
    slug: 'what-am-i-good-at',
    title: 'What Am I Good At? How to Find Your Strengths and Talents',
    metaTitle: 'What Are My Strengths? How to Find What You Are Good At | PurposeBased',
    metaDescription:
      'What are my strengths, and what am I good at? Your talents are usually hiding in what comes easily to you. Five ways to see them, including who to ask and what to look for.',
    published: '2026-12',
    cta: {
      heading: 'See your strengths clearly',
      text: 'PurposeBased helps you spot what you are good at and what matters to you, then shows directions that fit both. Your answers stay on your phone.',
      links: `See [how it works](/purposebased/how-it-works), or visit the [PurposeBased home page](/purposebased). Not sure where to start? Read ${HUB}.`,
    },
    blocks: [
      { t: 'p', text: 'What am I good at, and what are my strengths? The honest answer is that you probably already know part of it and cannot see it, because the things you are best at tend to feel ordinary to you. What comes easily feels like nothing special, so you skip past it.' },
      { t: 'p', text: 'Knowing your strengths is the first piece of working out what to do with your life, and it is a skill you can practise. Here are five ways to see yours.' },
      { t: 'h2', text: 'Five ways to find what you are good at' },
      { t: 'ol', items: [
        '**Look at what comes easily.** What do you do without much effort that other people find hard? Do not dismiss it because it feels simple.',
        '**Ask people who know you.** Ask three people what they would come to you for. The answers are often not what you expected, and the repeats matter most.',
        '**Notice what you lose track of time doing.** Strengths and energy go together. Work you can sink into for hours is a clue.',
        '**Check what you are asked to help with.** If friends, family or colleagues keep bringing you the same kind of problem, that is a strength others already rely on.',
        '**Try something new and watch how you learn.** A skill you pick up faster than most points to a strength you have not used yet.',
      ] },
      { t: 'h2', text: 'Good at something is not the same as it being your calling' },
      { t: 'p', text: 'A strength is where you start, not where you must stay. You can be good at something that drains you, and you can be new at something that lights you up. The useful question is where your strengths meet the things you care about. That overlap is where a direction usually shows up.' },
      { t: 'p', text: 'To take it from strengths to a direction, our guide to ' + HUB + ' shows how to combine knowing yourself, getting good at something and adding to something larger.' },
      { t: 'p', text: 'If you want to go deeper on the first step, read [how to find yourself](/purposebased/articles/how-to-find-yourself).' },
      { t: 'takeaways', items: [
        'Your strengths often feel ordinary to you, which is why they are easy to miss.',
        'Ask three people what they would come to you for, and look for repeats.',
        'Strengths and energy go together, so notice what you lose track of time doing.',
        'The best direction sits where your strengths meet what you care about.',
      ] },
    ],
  },
];
