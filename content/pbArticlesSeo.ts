// Search-driven PurposeBased articles (drafts on a preview). Same shape as pbArticlesMore.ts.
import type { PBArticleEntry } from './pbArticles';

const HUB = '[what should I do with my life](/purposebased/articles/what-do-i-do-with-my-life)';
const A = '/purposebased/articles/';
const IMG = '/images/manual/';

export const PB_ARTICLES_SEO: PBArticleEntry[] = [
  {
    slug: 'how-to-know-what-career-is-right-for-you',
    title: 'How to Know What Career Is Right for You',
    metaTitle: 'How to Choose a Career That Is Right for You | PurposeBased',
    metaDescription:
      'How to choose a career, or know if the one you have is right for you: four questions to check the fit, and a low-risk way to test a change.',
    published: '2026-12',
    theme: 'light',
    cta: {
      heading: 'Check the direction before you climb',
      text: 'PurposeBased helps you see your strengths, values and the directions that fit them, so the next step in your career is one you chose.',
      links: `See [how it works](/purposebased/how-it-works), or visit the [PurposeBased home page](/purposebased). Not sure where to start? Read ${HUB}.`,
    },
    blocks: [
      { t: 'p', text: 'How do you know what career is right for you? Look at three things: what you’re good at, what matters to you, and what the work asks of you every day. When the three line up, a career feels like yours. When they don’t, you can climb for years and still feel you’re going nowhere.' },
      { t: 'p', text: 'Most careers are built like that: climbing the next rung because it’s there, not because it leads anywhere we want to go. Nothing is wrong with ambition. The trouble starts when the climbing replaces the question of whether this is the right mountain.' },
      { t: 'quote', text: 'It is incredibly easy to work harder and harder at climbing the ladder of success only to realize that it’s leaning against the wrong wall.', by: 'Stephen R. Covey' },
      { t: 'p', text: 'This article is for two kinds of reader: someone choosing a career for the first time, and someone who already has one and wants to be sure the effort is going into the right place.' },

      { t: 'h2', text: 'Why does choosing a career matter more right now?' },
      { t: 'p', text: 'If you already have a job, wanting to get better at it is a good instinct. But many jobs are being reinvented at the moment, as technology changes what the work involves and what it rewards. Getting very good at something that’s about to change shape is a risk.' },
      { t: 'p', text: 'Imagine someone in accounts who is quick with figures. In a few years the figures may largely be handled for them. What lasts is what sits underneath: an eye for what doesn’t add up, patience with detail, the trust of the people they work for. Knowing what you’re good at, and what you care about, travels with you whatever happens to the job title.' },
      { t: 'p', text: 'So before the next course, the next promotion or the next push, give a little time to a different question: is this where my strengths and values are best used?' },

      { t: 'h2', text: 'How do you choose a career? Four questions to ask' },
      { t: 'ol', items: [
        '**Which parts of the work give you energy?** Look at the last month. Note the tasks that made time disappear and the ones you dreaded. The pattern is usually clearer on paper than in your head.',
        '**Would you choose it again?** If you were starting today, knowing what you know, would you pick this path? A yes with a few complaints is a good sign. A hesitant no is information.',
        '**Does it fit your values?** If you care about honesty, looking after others or building something lasting, check whether your work lets you act on that, or quietly works against it.',
        '**What would you regret not trying?** Regret tends to point in the direction your curiosity keeps leaning.',
      ] },
      { t: 'p', text: 'If you’re choosing for the first time, ask the same four questions of each option. Picture an ordinary day in it, the good part and the hard part together, and notice whether you lean in or pull back. That first reaction is worth writing down.' },
      { t: 'img', src: `${IMG}ideas-to-explore.webp`, alt: 'PurposeBased app screen showing a career card for Carpenter, with one upside, one downside and three buttons: No, Maybe and Yes.', caption: 'A career card in the PurposeBased app: one upside, one downside, and your reaction.' },
      { t: 'p', text: `Not sure yet what your strengths are? Start with [what am I good at](${A}what-am-i-good-at), then come back to these questions.` },

      { t: 'h2', text: 'Can you make the job you have fit better?' },
      { t: 'p', text: 'You don’t have to leave to improve the fit. Often a small change does a lot. Researchers call this job crafting. The idea comes from Amy Wrzesniewski and Jane Dutton, who proposed that people can change how meaningful a job feels by reshaping three things:' },
      { t: 'ul', items: [
        '**Your tasks.** Shift toward the work that gives you energy, or ask for a project that uses a strength you rarely get to use.',
        '**Your relationships.** Spend more time with the people who make the work better, and with the people it’s for.',
        '**How you see the job.** Look for the part of the work that serves something you care about.',
      ] },
      { t: 'p', text: `Their paper sets out a theory, so it’s no promise that any job can be reshaped. Some roles leave very little room. But it gives you something to try before you decide. We go through it in more detail, with a two-week log you can keep, in [meaningful work and how to find it](${A}meaningful-work-how-to-find-it).` },

      { t: 'h2', text: 'What if you suspect it is the wrong mountain?' },
      { t: 'p', text: 'Don’t jump. Test. Give yourself a few weeks of small experiments in the direction you’re curious about:' },
      { t: 'ul', items: [
        'Read about what the work is really like, beyond the job ad.',
        'Talk to two people who do it. Ask what an ordinary day looks like, and what they would tell someone starting out.',
        'Try a small piece of it: a short project, one evening a week, a first lesson.',
      ] },
      { t: 'img', src: `${IMG}career-steps.webp`, alt: 'PurposeBased app screen for the career Doctor, listing the usual training steps and five small ways to find out more: read about the work, watch a real day, ask someone who does it, look at five people in the role, and try a small piece of the work.', caption: 'In the PurposeBased app, a career page lists how people get there and small ways to find out for real.' },
      { t: 'p', text: 'Each test costs little and tells you more than a year of thinking. Then decide from what you learned, not from what you feared.' },
      { t: 'p', text: 'If you’re not sure where to point those experiments, the question underneath is usually broader than a job. Our article on ' + HUB + ' walks through it step by step.' },

      { t: 'takeaways', items: [
        'A career fits when your strengths, your values and the daily work line up.',
        'Check the direction before you invest in getting better at the climb.',
        'You can often improve the fit without leaving, by reshaping your tasks, your relationships at work and how you see the job.',
        'If you suspect a wrong fit, run small cheap experiments before any big move.',
      ] },
      { t: 'sources', items: [
        '[Wrzesniewski and Dutton (2001), Crafting a Job: Revisioning Employees as Active Crafters of Their Work, Academy of Management Review](https://journals.aom.org/doi/abs/10.5465/amr.2001.4378011)',
        '[Stephen R. Covey, Habit 2: Begin With the End in Mind, FranklinCovey](https://www.franklincovey.com/the-7-habits/habit-2.html)',
      ] },
    ],
  },
  {
    slug: 'feeling-lost-in-life',
    title: 'Feeling Lost in Life? Where to Start',
    metaTitle: 'Feeling Lost in Life? Where to Start | PurposeBased',
    metaDescription:
      'Feeling lost in life usually means something has changed, not that something is wrong with you. Five small steps to find your footing again.',
    published: '2026-12',
    cta: {
      heading: 'Find your footing',
      text: 'PurposeBased asks good questions about what you are good at and what matters to you, and turns your answers into directions you can try. Your answers stay on your phone.',
      links: `See [how it works](/purposebased/how-it-works), or visit the [PurposeBased home page](/purposebased). Not sure where to start? Read ${HUB}.`,
    },
    blocks: [
      { t: 'p', text: 'Feeling lost, in life or in your direction, is one of the most common experiences there is, and it’s rarely a sign that something is wrong with you. More often it means the old map no longer fits: a job changed, a stage of life ended, or you reached a goal and found it didn’t answer the question you hoped it would.' },
      { t: 'p', text: 'You don’t need the whole answer to start. You need one small next step that tells you something.' },

      { t: 'h2', text: 'Why do I feel lost?' },
      { t: 'p', text: 'Most of us follow a path set by someone else for a long time: school, a first job, the next rung. It works until it stops working. Then the lack of direction shows up all at once, usually in a quiet moment: a Sunday evening, the week after a big deadline, the first month in a new city.' },
      { t: 'p', text: 'It tends to happen at the joins in a life: finishing your studies, a few years into a first job, after a move or a breakup, when the children leave home, at retirement. At each of those points the route you were following runs out, and nobody hands you the next one.' },
      { t: 'p', text: `Sometimes it arrives right after things go well. You get the job or the title you were aiming for, and the feeling you expected doesn’t come. We wrote about that in [why success doesn’t feel like enough](${A}why-success-doesnt-feel-like-enough).` },
      { t: 'p', text: 'Either way it’s uncomfortable. It’s also the moment you get to choose on purpose, perhaps for the first time.' },
      { t: 'quote', text: 'Not all those who wander are lost.', by: 'J.R.R. Tolkien, The Fellowship of the Ring' },

      { t: 'h2', text: 'What can I do when I feel lost? Five small steps' },
      { t: 'ol', items: [
        '**Name what has changed.** Often the feeling has a cause: a move, a loss, a role that shifted. Naming it makes it smaller.',
        '**Notice what still gives you energy.** Even in a flat month, some things feel better than others. Write down three.',
        `**List what you’re good at, including the ordinary things.** Strengths hide in what comes easily to you. Ask three people who know you what they would come to you for. There’s more on this in [what am I good at](${A}what-am-i-good-at).`,
        '**Try one small experiment this week.** A conversation, a class, an hour on something you’re curious about. You learn direction by moving, not by waiting for certainty.',
        '**Look after the basics.** Sleep, movement and time with people make everything else clearer. If the feeling is heavy or doesn’t lift, talking to a doctor or someone you trust is a good step.',
      ] },
      { t: 'p', text: 'None of these needs a big decision. A few lines in a notebook each evening is enough for the first two: what happened, what you cared about, what you’d like more of.' },
      { t: 'img', src: `${IMG}journal.webp`, alt: 'PurposeBased app journal screen with the prompt: What did you care about today that others might have missed? A note says that what you write stays on your phone.', caption: 'A journal prompt in the PurposeBased app. What you write stays on your phone.' },

      { t: 'h2', text: 'How do I know if an experiment worked?' },
      { t: 'p', text: 'An experiment can be very small. Help a friend with the thing they always ask you about. Sit in on a class. Spend a Saturday morning on the idea you keep putting off. The point isn’t to find the answer in one go. It’s to come back knowing a little more than you did.' },
      { t: 'p', text: 'Keep the test simple. Afterwards, ask two things: did it drain me or give me energy, and would I do something like it again? Write the answer down while it’s fresh. One answer tells you little. Five or six start to show a pattern, and a pattern is the beginning of a direction.' },
      { t: 'img', src: `${IMG}mission-checkin.webp`, alt: 'PurposeBased app check-in after a small experiment, asking how it felt (drained me, neutral or energised me) and whether you would do something like this again (no, maybe or yes).', caption: 'A check-in in the PurposeBased app after a small experiment: how did it feel, and would you do it again?' },

      { t: 'h2', text: 'What should I avoid when I feel lost?' },
      { t: 'ul', items: [
        '**A large, sudden change made only to escape the feeling.** The feeling tends to come along.',
        '**Waiting for a flash of certainty.** Direction is usually built from small tries, noticed patterns and a slowly clearer picture.',
        '**Comparing your inside with other people’s outside.** Most people who look settled built their direction slowly too.',
      ] },
      { t: 'p', text: 'When you’re ready for the bigger question, read ' + HUB + '. It puts these steps into a wider frame: knowing yourself, getting good at something, and adding your part to something larger.' },

      { t: 'takeaways', items: [
        'Feeling lost usually means your old map no longer fits, not that you are broken.',
        'Name what changed, notice what gives you energy, and list what you’re good at.',
        'One small experiment a week teaches more than months of waiting for certainty.',
        'After each one, ask whether it drained you or gave you energy, and whether you would do it again.',
        'Avoid big sudden changes made only to escape the feeling.',
      ] },
    ],
  },
  {
    slug: 'what-am-i-good-at',
    title: 'What Am I Good At? How to Find Your Strengths and Talents',
    metaTitle: 'What Are My Strengths? What Am I Good At? | PurposeBased',
    metaDescription:
      'What are my strengths, and what am I good at? Your talents usually hide in what comes easily to you. Five ways to see them, and who to ask.',
    published: '2026-12',
    cta: {
      heading: 'See your strengths clearly',
      text: 'PurposeBased helps you spot what you are good at and what matters to you, then shows directions that fit both. Your answers stay on your phone.',
      links: `See [how it works](/purposebased/how-it-works), or visit the [PurposeBased home page](/purposebased). Not sure where to start? Read ${HUB}.`,
    },
    blocks: [
      { t: 'p', text: 'What am I good at, and what are my strengths? The honest answer is that you probably already know part of it and can’t see it, because the things you’re best at tend to feel ordinary to you. What comes easily feels like nothing special, so you skip past it.' },
      { t: 'p', text: 'Knowing your strengths is the first piece of working out what to do with your life, and it’s something you can practice. Here is why it’s hard, and five ways to see yours.' },

      { t: 'h2', text: 'Why is it so hard to see what I am good at?' },
      { t: 'p', text: 'Imagine the friend who always ends up planning the trip. They rarely call it a talent. To them it’s just what you do so the trip happens. Everyone else sees the skill plainly.' },
      { t: 'p', text: 'You are that friend about something. The management writer Peter Drucker made the same point in his essay *Managing Oneself*: most people think they know what they are good at, and they are usually wrong. His advice was to stop guessing and look at evidence, by comparing what you expected to happen with what did.' },

      { t: 'h2', text: 'What are my strengths? Five ways to find them' },
      { t: 'ol', items: [
        '**Look at what comes easily.** What do you do without much effort that other people find hard? Don’t dismiss it because it feels simple.',
        '**Ask people who know you.** Ask three people what they would come to you for. The answers are often not what you expected, and the repeats matter most.',
        '**Notice what you lose track of time doing.** Strengths and energy tend to go together. Work you can sink into for hours is a clue.',
        '**Check what you’re asked to help with.** If friends, family or colleagues keep bringing you the same kind of problem, that’s a strength others already rely on.',
        '**Try something new and watch how you learn.** A skill you pick up quickly points to a strength you haven’t used yet.',
      ] },
      { t: 'p', text: 'Keep a running note for two weeks. Each time one of these turns up, write a line: what you did, and who noticed. Fifteen small lines are more convincing than one big claim about yourself.' },
      { t: 'img', src: `${IMG}first-questions.webp`, alt: 'PurposeBased app question: Which afternoon would fly by? Six options follow, including untangling a hard puzzle, building or fixing something real, and explaining something until it clicks.', caption: 'One of the first questions in the PurposeBased app. The afternoon that would fly by is a clue.' },

      { t: 'h2', text: 'What are my talents, and how are they different from skills?' },
      { t: 'p', text: 'People use these words loosely, and that’s fine. If you want to separate them: a talent is something that comes naturally, a skill is something you learned, and a strength is what a talent becomes once you’ve put practice into it.' },
      { t: 'p', text: 'It helps to write your strengths as plain phrases, not job titles. “Good with people” is too wide to use. “Calming a tense room” or “explaining something until it clicks” tells you, and anyone else, what you can be counted on for.' },
      { t: 'img', src: `${IMG}card-result.webp`, alt: 'PurposeBased app Strengths card with the subtitle What you are good at. It lists six strengths in plain phrases, such as making sense of complexity, setting direction and making things clear for others, each with a row of five dots.', caption: 'A Strengths card in the PurposeBased app: what you seem to be good at, in plain phrases.' },

      { t: 'h2', text: 'A ten-minute exercise to find what you are good at' },
      { t: 'ol', items: [
        'Write down three things people have thanked you for in the past year.',
        'Write down three things that felt easy last month and seemed hard for someone else.',
        'Send three people one question: “What would you come to me for?”',
        'When the answers come back, circle anything that shows up more than once. Start there.',
      ] },

      { t: 'h2', text: 'Does being good at something mean I should do it?' },
      { t: 'p', text: 'No. A strength is where you start, not where you must stay. You can be good at something that drains you, and you can be new at something that lights you up. The useful question is where your strengths meet the things you care about. That overlap is where a direction usually shows up.' },
      { t: 'p', text: `If the question in front of you is about work, [how to know what career is right for you](${A}how-to-know-what-career-is-right-for-you) takes it from there. For the wider picture, our article on ` + HUB + ' shows how to combine knowing yourself, getting good at something and adding your part to something larger.' },
      { t: 'p', text: `To go deeper on knowing yourself, read [how to find yourself](${A}how-to-find-yourself).` },

      { t: 'takeaways', items: [
        'Your strengths often feel ordinary to you, which is why they’re easy to miss.',
        'Ask three people what they would come to you for, and look for repeats.',
        'Strengths and energy tend to go together, so notice what you lose track of time doing.',
        'Write strengths as plain phrases, not job titles.',
        'The best direction sits where your strengths meet what you care about.',
      ] },
      { t: 'sources', items: [
        '[Peter F. Drucker, Managing Oneself, Harvard Business Review (first published 1999)](https://hbr.org/2005/01/managing-oneself)',
      ] },
    ],
  },
];
