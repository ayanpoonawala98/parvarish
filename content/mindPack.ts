// The mind and development pack, landed as typed data. Every line keeps its
// source ids; where the evidence is thin the item carries an evidenceNote that
// the pages must show, not bury.

import type {
  BandDevelopment,
  BandId,
  DailyInput,
  EvidenceGap,
  InputKey,
  MindTopic,
} from './types';

export const bandDevelopment = {
  "0-12m": {
    "id": "0-12m",
    "label": "0 to 12 months",
    "short": "Baby",
    "headline": "A brain wiring itself to the people around it",
    "forming": [
      "The brain is being built from the bottom up. In the first few years more than a million new connections form every second, and the ones that get used are kept while the rest are pruned (Harvard Center on the Developing Child).",
      "Vision, hearing and body sense come first. A newborn sees best at about 20-30 cm, roughly the distance to a face while feeding, and by 3 to 4 months colour and depth have come in.",
      "Sound is being sorted into a language. In the first year a baby tunes to the sounds of whatever is spoken around them, and a baby hearing two languages keeps both sets of sounds rather than losing one (Kuhl, 2004).",
      "Memory for things out of sight starts late in the year. Looking for a dropped spoon, around 8 to 9 months, is the visible sign.",
      "Feelings arrive long before the ability to manage them. A baby is regulated by an adult: your calm, your voice and your arms are the system, not a comfort extra."
    ],
    "topThree": [
      {
        "title": "Reply when your baby makes a sound",
        "text": "The pause-and-answer loop, sometimes called serve and return, is the single most useful thing you can do this year. When the baby coos, wait, look, and answer. It is not teaching, it is turn-taking, and the brain treats it as the signal to build language circuits (Harvard Center on the Developing Child)."
      },
      {
        "title": "Protect sleep, and make it safe",
        "text": "14 to 17 hours a day for a newborn, 12 to 16 hours from 4 to 11 months, including naps (WHO). On the back, on a firm flat surface, nothing soft in the sleep space. Sleep is when the day's learning gets laid down, so a short-sleeping baby is not just a tired baby."
      },
      {
        "title": "Floor time, out of the container",
        "text": "Several short bursts of tummy time a day, at least 30 minutes in total for a baby not yet mobile, and free movement on the floor on the back too. No more than an hour at a time in a pram, car seat, bouncer or on a caregiver's back (WHO)."
      }
    ],
    "goodProgress": [
      "The baby is more interested in your face than in anything else in the room, and starts to smile back at you by around 2 months.",
      "Crying settles more often when you pick them up. That is not spoiling, it is the first evidence that the relationship is working.",
      "Sounds turn into a conversation shape: the baby makes a noise, pauses, waits for you, then answers again.",
      "Awake windows stretch out. A newborn is awake for 45 minutes at a stretch, a six-month-old for two hours, and that widening is a real sign of a maturing nervous system.",
      "The baby starts to check your face before reacting to something new, usually somewhere between 8 and 12 months. That is the beginning of using another person to read the world."
    ],
    "notWorthWorrying": [
      "A baby who does not sleep through the night by 3 or even 6 months. Waking is normal and protective at this age.",
      "Rolling, sitting, crawling and walking on a wide spread of timings. The CDC lists a milestone at the age by which about 75% of children show it, not the age every child must.",
      "Babbling that sounds nothing like words. The sounds are practice, and the back-and-forth is the point."
    ],
    "sources": [
      "hcdc-brain-architecture",
      "hcdc-serve-return",
      "kuhl-2004",
      "who-u5-activity",
      "aasm-sleep",
      "cdc-milestones",
      "cdc-milestones-key-points",
      "who-nurturing-care",
      "wcd-navchetna-aadharshila"
    ]
  },
  "1-2y": {
    "id": "1-2y",
    "label": "1 to 2 years",
    "short": "Toddler",
    "headline": "Walking, pointing, and a mind that can hold a plan",
    "forming": [
      "Walking changes what the mind can do. Hands free, the child can carry, stack, drop and give, and every one of those is a small experiment about how the world works.",
      "Words arrive one at a time, then join. Most children say a few words by 15 to 18 months and start putting two together around the second birthday, and understanding runs well ahead of speaking.",
      "The child starts to know that they are a separate person: recognising themselves in a mirror, wanting to do it themselves, and saying no as a way of finding out that they can.",
      "Working memory is a few seconds long. A toddler can hold one step of an instruction, which is why two-step directions fail even when the child understood the words.",
      "Big feelings arrive with very little braking system. The part of the brain that stops an impulse is years from being reliable, so a tantrum is a wiring fact, not a discipline problem."
    ],
    "topThree": [
      {
        "title": "Narrate the day out loud",
        "text": "Name what you are doing, what the child is doing and what happens next. Vocabulary grows from hearing words attached to the thing in front of you, and the back-and-forth matters more than the volume of words."
      },
      {
        "title": "Let the child do it, badly",
        "text": "Self-feeding with fingers and a spoon, pulling up trousers, carrying a cup, walking instead of being carried when there is time. Messy practice is how hand control and confidence get built, and it removes the fight about independence later."
      },
      {
        "title": "Keep the day predictable",
        "text": "Same order for waking, meals, nap and bed. A toddler who knows what comes next spends less energy on being on guard, and routines are what make sleep and eating easier at this age."
      }
    ],
    "goodProgress": [
      "The child points to show you something, not only to get it. That is the start of shared attention, the base for language and for teaching anything later.",
      "Words come with a look or a gesture, and you can usually work out what is meant.",
      "The child brings you a book, or a shoe, or a broken toy. Bringing is communication.",
      "Simple instructions land when they are one step and about something in front of you.",
      "The child checks your face after a fall before deciding whether to cry."
    ],
    "notWorthWorrying": [
      "A child who understands everything but says little at 18 months, as long as they are pointing, babbling and responding to their name. Words usually follow.",
      "Tantrums, hitting, and saying no. They start around 18 months and peak between 2 and 3.",
      "Messy eating, throwing food, and refusing meals on some days. Appetite in toddlerhood is uneven by design."
    ],
    "sources": [
      "cdc-milestones",
      "hcdc-serve-return",
      "iap-screen",
      "who-u5-activity",
      "acf-coreg-2017",
      "who-nurturing-care",
      "wcd-navchetna-aadharshila"
    ]
  },
  "2-4y": {
    "id": "2-4y",
    "label": "2 to 4 years",
    "short": "Preschool",
    "headline": "Pretend play, questions, and a mind that can hold a picture of you",
    "forming": [
      "Language becomes the main tool of thought. A two-year-old with a few hundred words becomes a four-year-old who can tell you what happened this morning and ask why about everything.",
      "Pretend play starts, and it is not a break from learning. Feeding a block to a doll, then making the doll talk, is the child holding two ideas at once and moving them around, which is the machinery of planning and storytelling.",
      "The child begins to understand that other people have their own thoughts. By about 4 most children can predict that someone who did not see something will not know about it, which changes sharing, lying and jokes.",
      "Memory stretches to yesterday and tomorrow. The child can talk about something that is not happening now, and can be given a small plan to hold.",
      "Self-control is being built, not present. Rules start to work when they are short, visible and repeated, and distraction works better than a lecture."
    ],
    "topThree": [
      {
        "title": "Protect pretend play and join it",
        "text": "A box, a dupatta, a spoon and ten minutes of your attention beat any talking toy. Play with the child rather than watching them, and follow their idea rather than correcting it."
      },
      {
        "title": "Have real conversations, not quizzes",
        "text": "Talk about things that are not in the room: what happened at the market, what happens next in the story, why the dog barked. Extended talk in the preschool years is what later reading comprehension is built on."
      },
      {
        "title": "Name the feeling, then hold the limit",
        "text": "Both halves are needed. Naming the feeling teaches the words and the calm; holding the limit teaches that feelings do not run the house. This is the age where co-regulation is most of the work (ACF, 2017)."
      }
    ],
    "goodProgress": [
      "The child plays out a small scene with two or three steps, and objects stand in for other objects.",
      "Strangers understand most of what the child says by 3, and nearly all of it by 4.",
      "The child asks who, what and why, and listens to the answer sometimes.",
      "The child can take a turn in a simple game, with help, and can be talked through losing.",
      "The child can follow a two-step instruction by 3, and starts to help with a small task without being asked."
    ],
    "notWorthWorrying": [
      "A child who talks to themselves while playing. Private speech is a normal stage of learning to plan.",
      "A child who mixes up 'I' and 'you', or says 'goed' and 'mouses'. Those are rules being applied too widely, which is a sign of learning grammar, not of a problem.",
      "A child who is friendly with adults and slow with other children. Parallel play, side by side without much exchange, is normal until about 3."
    ],
    "sources": [
      "cdc-milestones",
      "romeo-2018",
      "gopnik-2012",
      "acf-coreg-2017",
      "iap-screen",
      "unicef-ltp-2018",
      "wcd-navchetna-aadharshila"
    ]
  },
  "4-6y": {
    "id": "4-6y",
    "label": "4 to 6 years",
    "short": "Early school",
    "headline": "The control room comes online",
    "forming": [
      "The brain's control system, the set of skills called executive function, grows fast now: holding two things in mind, waiting, switching rules, and stopping an impulse. It is one of the strongest predictors of how a child settles into school, and it matters more than how many letters they know.",
      "The child begins to hear the sounds inside words. Rhyming, clapping syllables and noticing that 'cat' and 'hat' end the same way is phonological awareness, and it is one of the strongest predictors of how reading will go.",
      "Number sense moves from 'a bit more' to exact counting, and then to understanding that the last number counted is the size of the group.",
      "Drawing and writing come from the shoulder and the wrist inward: big arm movements, then lines, then circles, then a person with a head and arms, then letters.",
      "The social world widens. Play becomes rule-based, fairness becomes a moral obsession, and the child starts to compare themselves with others out loud."
    ],
    "topThree": [
      {
        "title": "Read aloud every day and talk about the story",
        "text": "Reading to a child builds vocabulary, sentence sense and the habit of understanding what a story means. Asking what happens next, or why a character did that, is what turns listening into comprehension later."
      },
      {
        "title": "Play games with rules, and let the child lose",
        "text": "Turn-taking, waiting, and losing without collapsing are learned in small, low-stakes games, not in a lecture about sportsmanship. Name the feeling, hold the rule, and play again."
      },
      {
        "title": "Keep the body moving, outdoors when possible",
        "text": "At least 180 minutes of activity a day, of which 60 minutes is energetic (WHO, for 3 to 4 year olds), and an hour of moderate to vigorous activity a day from age 5. Movement at this age is not a break from learning, it feeds attention."
      }
    ],
    "goodProgress": [
      "The child can sit with a chosen activity for 5 to 10 minutes and come back to it after an interruption.",
      "The child can tell a story in order, with a beginning and something that happens next.",
      "The child recognises their own name and some letters, and can write part of it, with letters that may be backwards.",
      "The child counts a small group correctly and knows that four is more than three without counting.",
      "The child can play with one or two others for a stretch without an adult running it."
    ],
    "notWorthWorrying": [
      "Reversed letters and numbers. Mirror writing is normal until about 7 and is not a sign of dyslexia on its own.",
      "A child who is not reading at 5. In most countries formal reading starts at 6 or later, and India's NIPUN Bharat targets fluent reading with understanding by the end of Grade 3, not by age 5.",
      "A child who is quiet in a group but talkative at home. Shyness with unfamiliar adults is temperament, not a deficit."
    ],
    "sources": [
      "cdc-milestones",
      "diamond-ling-2016",
      "aap-literacy",
      "who-2020-activity",
      "nipun-bharat",
      "unicef-ltp-2018",
      "wcd-navchetna-aadharshila"
    ]
  },
  "6-8y": {
    "id": "6-8y",
    "label": "6 to 8 years",
    "short": "Early primary",
    "headline": "Learning to read becomes reading to learn",
    "forming": [
      "A reading circuit forms in the brain: letters become sounds, sounds become words, and words become meaning. Until that becomes automatic, reading takes all of the child's attention and there is none left for understanding.",
      "Working memory and processing speed both rise, so a child can hold a longer instruction and follow a plan with several steps.",
      "Thinking about thinking starts. A child this age can say 'I don't understand this yet' or 'I should read that again', which is the beginning of studying rather than just doing.",
      "Self-concept forms from feedback and comparison. The child starts to describe themselves in traits, and to notice where they sit in the class.",
      "Moral reasoning shifts from consequences to intentions: breaking a cup while helping is judged differently from breaking one on purpose."
    ],
    "topThree": [
      {
        "title": "Twenty minutes of reading a day, at the right level",
        "text": "The child reads to you, or you read to the child, and both count. The level matters more than the minutes: a book where the child stumbles on five or more words a page is too hard for practice, and too-hard practice teaches a child to hate reading."
      },
      {
        "title": "Sleep on a fixed schedule",
        "text": "9 to 12 hours a night for 6 to 12 year olds (American Academy of Sleep Medicine). Regular, sufficient sleep is linked to better attention, behaviour, learning and emotional control, and it costs nothing."
      },
      {
        "title": "Sixty minutes of activity, and free play that is not organised",
        "text": "At least an hour a day of moderate to vigorous activity, plus vigorous and muscle-strengthening activity three days a week (WHO, 2020). Unstructured play with other children is where social rules get practised."
      }
    ],
    "goodProgress": [
      "The child reads a short paragraph and can say what it was about, not just sound out the words.",
      "The child starts a small task and finishes it, with one reminder rather than five.",
      "The child has a friend, and can describe the friendship and its arguments.",
      "The child can lose a game and stay in the game.",
      "The child asks questions about things outside their own life, and remembers the answer later."
    ],
    "notWorthWorrying": [
      "A child who reads slowly but understands what they read. Fluency comes with volume of practice, and comprehension is the point.",
      "A child who is much better at one subject than another. Uneven profiles are the norm, not the exception.",
      "A child who is suddenly tired, hungry and difficult after school. The school day is the demanding part of their day, and the collapse afterwards is normal."
    ],
    "sources": [
      "cdc-milestones",
      "aap-literacy",
      "aasm-sleep",
      "who-2020-activity",
      "nipun-bharat",
      "aser-2024",
      "diamond-ling-2016"
    ]
  },
  "8-10y": {
    "id": "8-10y",
    "label": "8 to 10 years",
    "short": "Later primary",
    "headline": "Competence, comparison, and a private inner life",
    "forming": [
      "Abstract reasoning begins. The child can hold an idea that is not in front of them, argue a position, and see that a rule might be unfair.",
      "Self-regulation becomes internal. Instead of needing an adult to stay calm, the child starts to use their own strategies, though the brakes are still developing and will be for another decade.",
      "Identity is built from competence. Being good at something, and being seen to be good at it, starts to matter more than it did, and comparison with classmates becomes constant.",
      "The social world moves partly out of the home. Friendships become more intimate and more fragile, and exclusion becomes a real weapon.",
      "Sleep timing drifts later with age, and screens and homework push it later still, while the need for 9 to 12 hours does not change."
    ],
    "topThree": [
      {
        "title": "Give them one thing they are genuinely good at",
        "text": "A skill the child has chosen and worked at, whether it is cricket, drawing, chess, cooking or coding, does more for confidence and persistence than praise. Effort in a domain they care about is how children learn that ability is built."
      },
      {
        "title": "Keep talking, side by side",
        "text": "Conversations work better in a car, on a walk, or while doing something together than across a table. Ask about the day in specifics, not 'how was school', and stay calm about the difficult parts so they keep telling you."
      },
      {
        "title": "Hold the line on sleep and screens together",
        "text": "Screens out of the bedroom, a fixed lights-out, and a family plan agreed in advance rather than argued at night. The child will push, and the limit is the point."
      }
    ],
    "goodProgress": [
      "The child can plan a small project over a few days and ask for help when stuck.",
      "The child can explain their reasoning, and change their mind when given a better reason.",
      "The child can manage a friendship disagreement without an adult solving it.",
      "The child reads for pleasure sometimes, without being told.",
      "The child can do something difficult without being praised for it."
    ],
    "notWorthWorrying": [
      "A child who wants privacy and a closed door. That is a developmental task at this age, not a rejection.",
      "A child who is suddenly very interested in fairness and rules, and argues about them. That is abstract reasoning arriving.",
      "A child who drops a hobby they were good at. Sampling and quitting is how children find the thing they will keep."
    ],
    "sources": [
      "cdc-milestones",
      "aasm-sleep",
      "who-2020-activity",
      "aap-family-media-plan",
      "diamond-ling-2016",
      "acf-coreg-2017",
      "nipun-bharat"
    ]
  }
} as unknown as Record<BandId, BandDevelopment>;

export const dailyInputs = {
  "0-12m": {
    "sleep": {
      "title": "Sleep",
      "today": [
        "Aim for 14 to 17 hours a day in the first 3 months, and 12 to 16 hours from 4 to 11 months, naps included. Count over 24 hours, not in one stretch.",
        "Put the baby down on the back, on a firm flat surface, with no pillow, no loose blanket, no bumper and no soft toy.",
        "Watch awake windows rather than the clock: a newborn manages about 45 minutes awake, a 6 month old about 2 hours. Overtired is harder to settle than tired."
      ],
      "why": "Sleep is when what the baby saw and heard during the day gets consolidated. Regular, sufficient sleep is linked to better attention, learning and mood at every age.",
      "sources": [
        "who-u5-activity",
        "aasm-sleep",
        "aap-safesleep"
      ]
    },
    "play": {
      "title": "Play",
      "today": [
        "Several short bursts of tummy time a day, building to at least 30 minutes in total for a baby not yet mobile, always awake and watched.",
        "Put the baby on the floor on their back with something to look at or reach for. Free movement on a flat surface is how rolling, reaching and crawling get practised.",
        "Keep the baby out of seats, bouncers and carriers for more than an hour at a time."
      ],
      "why": "Floor play is where movement, vision and touch get coordinated. WHO puts it in the same guideline as sleep because the 24-hour pattern is what matters.",
      "sources": [
        "who-u5-activity",
        "iap-toys"
      ]
    },
    "talk": {
      "title": "Talk and language",
      "today": [
        "Answer every sound. When the baby coos, pause, look at them, and answer as if it were a sentence. Then wait again.",
        "Narrate what you are doing in short sentences: 'Now the nappy. Cold wipe. There.'",
        "Read or look at a board book from the first months. At this age it is your voice, your face and turning the page, not the words."
      ],
      "why": "Babies tune to the sounds of the language around them within the first year, and it is the social back-and-forth, not audio alone, that drives it.",
      "sources": [
        "hcdc-serve-return",
        "kuhl-2004",
        "aap-literacy"
      ]
    },
    "movement": {
      "title": "Movement",
      "today": [
        "Let the baby be physically active several times a day, mostly through floor-based play, more is better.",
        "Change position often: back, tummy, side, held upright, carried.",
        "Once the baby can sit, put toys just out of reach so they have to shift weight to get them."
      ],
      "why": "Movement is how a baby learns where their body ends and the world begins, and it feeds the visual and balance systems at the same time.",
      "sources": [
        "who-u5-activity"
      ]
    },
    "screens": {
      "title": "Screens",
      "today": [
        "No screen time under 2, as the Indian Academy of Pediatrics recommends. That includes a phone held up to distract a baby at a meal.",
        "Video calls with a grandparent are the one thing worth making an exception for, because the baby is responding to a person who responds back.",
        "Keep the television off in the background. Background TV reduces the talk a baby hears from the adults in the room."
      ],
      "why": "Babies cannot learn language from a screen: they need a person who replies. The IAP is stricter than WHO here, and the Indian guidance is the one to follow at home.",
      "sources": [
        "iap-screen",
        "who-u5-activity",
        "aap-media-young-minds"
      ]
    },
    "nutrition": {
      "title": "Nutrition",
      "today": [
        "Breast milk only for the first 6 months, then breast milk alongside solid food to 2 years and beyond, for as long as you both want.",
        "Start solids at about 6 months, and start with iron-rich food: dal, mashed rajma, egg, chicken, fortified cereal. Iron matters for attention and learning, not just for blood.",
        "No honey under 1 year, and no cow's milk as the main drink before 12 months."
      ],
      "why": "The first two years are when the brain's nutrient needs are highest per kilogram of body weight, and iron and iodine are the two that most often fall short in Indian diets.",
      "sources": [
        "who-iycf",
        "who-nurturing-care"
      ]
    },
    "coregulation": {
      "title": "Emotional co-regulation",
      "today": [
        "Pick the baby up when they cry. In the first year you cannot spoil a baby by responding; you are lending them your calm nervous system.",
        "Use a low, slow voice and a still body when the baby is upset. Your state is contagious before words mean anything.",
        "Keep the day's shape the same: feed, play, sleep, in the same order. Predictability is a form of comfort at this age."
      ],
      "why": "Self-regulation is not something a baby has. It is something an adult does with them, thousands of times, until it becomes theirs.",
      "sources": [
        "acf-coreg-2017",
        "hcdc-serve-return"
      ]
    }
  },
  "1-2y": {
    "sleep": {
      "title": "Sleep",
      "today": [
        "11 to 14 hours a day including naps, with regular sleep and wake times.",
        "Keep the same short wind-down every night: bath, one book, light off. Same order, same words.",
        "If the child is still napping, protect the nap rather than cutting it to make bedtime easier. A dropped nap too early usually makes night sleep worse, not better."
      ],
      "why": "Toddlers who sleep enough are better at managing frustration the next day, and the link between sleep and behaviour at this age is strong.",
      "sources": [
        "who-u5-activity",
        "aasm-sleep"
      ]
    },
    "play": {
      "title": "Play",
      "today": [
        "At least 180 minutes of activity across the day, in any intensity, spread out rather than in one go.",
        "Give containers, spoons, boxes and water. Filling, tipping, stacking and carrying are the toddler curriculum.",
        "Go outside daily if you can. Uneven ground is better for balance than a flat floor."
      ],
      "why": "A walking toddler is running experiments about weight, balance and cause and effect all day, and that is the learning.",
      "sources": [
        "who-u5-activity",
        "unicef-ltp-2018",
        "iap-toys"
      ]
    },
    "talk": {
      "title": "Talk and language",
      "today": [
        "Name what the child is looking at, then add one word to what they said. Child: 'bus.' You: 'Big bus. Red bus.'",
        "Give choices instead of instructions where you can: 'Red cup or blue cup.' It cuts the number of fights and gives the child a word for wanting.",
        "Read the same book many times if they ask. Repetition is how the words stick, and toddlers ask for it on purpose."
      ],
      "why": "Understanding runs months ahead of speaking. A child who follows a one-step direction has understood far more language than they can produce.",
      "sources": [
        "hcdc-serve-return",
        "aap-literacy",
        "kuhl-2004"
      ]
    },
    "movement": {
      "title": "Movement",
      "today": [
        "Let the child walk rather than be carried when there is time, including up and down stairs with a hand.",
        "Give jobs that need carrying: put the shoes in the box, take this to Papa.",
        "Do not use a walker. It delays walking and is a safety hazard near stairs."
      ],
      "why": "Walking, climbing and carrying build the strength and coordination that later support sitting still and holding a pencil.",
      "sources": [
        "who-u5-activity"
      ]
    },
    "screens": {
      "title": "Screens",
      "today": [
        "No screens at 1 year, and no more than one hour a day at 2, supervised, with content chosen by you (IAP).",
        "Keep screens away from meals and the hour before bed.",
        "If the child does watch, watch with them and say something about what is on the screen. Solo watching is the part that does the damage."
      ],
      "why": "At this age a screen cannot answer the child, and the child learns language from being answered.",
      "sources": [
        "iap-screen",
        "madigan-2020"
      ]
    },
    "nutrition": {
      "title": "Nutrition",
      "today": [
        "Three meals and two snacks, at roughly the same times, and let the child decide how much.",
        "Offer the same food again without pressure. It can take 8 to 10 neutral tastes before a new vegetable is accepted.",
        "No whole nuts, whole grapes, or hard raw carrot under 4. Cut grapes lengthwise and quarter them."
      ],
      "why": "Appetite drops in the second year because growth slows. Refusing food on some days is normal; the routine is what you control, not the mouthful.",
      "sources": [
        "who-iycf",
        "cooke-2002",
        "nhs-choking"
      ]
    },
    "coregulation": {
      "title": "Emotional co-regulation",
      "today": [
        "Get low, get quiet, and stay nearby during a tantrum. Do not try to reason with a child mid-meltdown.",
        "Name it simply afterwards: 'You wanted the red cup. You were very cross.' Naming is the beginning of the child being able to do it themselves.",
        "Say what will happen instead of what will not: 'We are going to the car now' rather than 'stop running'."
      ],
      "why": "The tantrum is a nervous system with no brakes yet. Your calm is the borrowed brake, and it is how the child eventually grows their own.",
      "sources": [
        "acf-coreg-2017",
        "aap-discipline"
      ]
    }
  },
  "2-4y": {
    "sleep": {
      "title": "Sleep",
      "today": [
        "10 to 13 hours a day including a nap for 3 to 4 year olds, 11 to 14 hours for 2 year olds, with regular sleep and wake times.",
        "Keep a fixed lights-out and a short identical routine. At this age the routine is what does the work, not the explanation.",
        "Keep screens out of the hour before bed. Bright light and interesting content both delay sleep."
      ],
      "why": "A preschooler who is short on sleep is more impulsive and more emotional the next day, which gets read as behaviour rather than tiredness.",
      "sources": [
        "aasm-sleep",
        "who-u5-activity",
        "iap-screen"
      ]
    },
    "play": {
      "title": "Play",
      "today": [
        "At least 180 minutes of activity a day, including 60 minutes of energetic play for 3 to 4 year olds.",
        "Give at least one long stretch of unstructured play a day, indoors or out, with no adult agenda.",
        "Join pretend play for ten minutes and follow the child's story. Do not correct the plot."
      ],
      "why": "Pretend play is where a child holds two ideas at once, plans, negotiates and practises language, and it is the strongest predictor of school adjustment at this age alongside self-control.",
      "sources": [
        "who-u5-activity",
        "unicef-ltp-2018",
        "gopnik-2012"
      ]
    },
    "talk": {
      "title": "Talk and language",
      "today": [
        "Have one real conversation a day about something not in the room: what happened at the market, what the crow was doing, what happens next in the story.",
        "Answer the why questions briefly and truthfully, and say 'I don't know, let's find out' when you don't.",
        "Ask open questions: 'What happened then?' rather than 'Was it fun?'"
      ],
      "why": "In 4 to 6 year olds, the number of back-and-forth turns with an adult predicted brain response to language more strongly than the number of words heard.",
      "sources": [
        "romeo-2018",
        "hcdc-serve-return",
        "aap-literacy"
      ]
    },
    "movement": {
      "title": "Movement",
      "today": [
        "Climbing, running, jumping, throwing and kicking every day. Mastery of these is the base for sport later and for sitting still when it is needed.",
        "Let the child take small physical risks with you watching: climbing a low wall, using real scissors with supervision, carrying something breakable.",
        "Keep the child out of a seat for more than an hour at a time, including long car journeys where a break is possible."
      ],
      "why": "Motor competence and confidence are built now, and children who move well at 4 tend to be more active at 10.",
      "sources": [
        "who-u5-activity",
        "who-physical-activity"
      ]
    },
    "screens": {
      "title": "Screens",
      "today": [
        "No more than one hour a day of supervised screen time between 24 and 59 months, less is better (IAP).",
        "Watch together and talk about it. Choose slow content with a story over fast cuts and autoplay.",
        "No screens at meals, and none in the hour before bed."
      ],
      "why": "More screen time in the early years is associated with lower language scores, and the association is weaker when an adult watches and talks with the child.",
      "sources": [
        "iap-screen",
        "madigan-2020",
        "aap-media-young-minds"
      ]
    },
    "nutrition": {
      "title": "Nutrition",
      "today": [
        "Eat the same food as the family, at the table, at roughly the same times. One meal for everyone, not a separate children's menu.",
        "Keep offering a refused food without pressure or a bribe. A dessert bribe makes the vegetable less liked, not more.",
        "Water and milk instead of juice and soft drinks. Free sugars are the easiest thing to cut in an Indian child's diet."
      ],
      "why": "Food preference at this age is built by repeated neutral exposure, not by persuasion, and neophobia peaks between 1 and 3.",
      "sources": [
        "cooke-2002",
        "who-iycf"
      ]
    },
    "coregulation": {
      "title": "Emotional co-regulation",
      "today": [
        "Name the feeling and hold the limit in the same breath: 'You are angry that we are leaving. We are still leaving.'",
        "Give warnings before transitions: 'Two more slides, then shoes.' Sudden transitions are the most common trigger for a meltdown at this age.",
        "Praise the behaviour you want in specific words: 'You gave him a turn' rather than 'good boy'."
      ],
      "why": "The child is learning to manage frustration by borrowing an adult's calm, and by hearing the words for what they feel.",
      "sources": [
        "acf-coreg-2017",
        "aap-discipline"
      ]
    }
  },
  "4-6y": {
    "sleep": {
      "title": "Sleep",
      "today": [
        "10 to 13 hours a night for 3 to 5 year olds, and 9 to 12 hours from 6 years. Naps usually stop between 3 and 5.",
        "Keep a fixed bedtime and a short routine even on holidays. The regularity is part of what makes sleep work.",
        "Keep the bedroom dark, cool and screen-free."
      ],
      "why": "Sleep is linked to attention, behaviour, learning and emotional control, and a short-sleeping 5 year old often looks like a child with a behaviour problem.",
      "sources": [
        "aasm-sleep",
        "who-u5-activity"
      ]
    },
    "play": {
      "title": "Play",
      "today": [
        "At least 180 minutes of activity a day at 4, and 60 minutes of moderate to vigorous activity a day from 5 (WHO).",
        "Play games with rules: cards, snakes and ladders, simple board games. Taking turns and losing are learned by playing, not by being told.",
        "Leave time for play with other children without an adult organising it."
      ],
      "why": "Rule-based play is where self-control, negotiation and fairness get practised, and it is also where early number and letter knowledge can ride along.",
      "sources": [
        "who-2020-activity",
        "unicef-ltp-2018",
        "ramani-siegler-2008"
      ]
    },
    "talk": {
      "title": "Talk and language",
      "today": [
        "Read aloud every day, and after the story ask one question about it: why did he do that, what will happen next.",
        "Talk about the sounds in words while you are out: what rhymes with 'ball', what does 'milk' start with. That is phonological awareness, and it is one of the strongest predictors of how reading will go.",
        "Let the child tell you a story and write it down as they say it. Seeing their own words on paper does more than a workbook."
      ],
      "why": "Comprehension, not decoding alone, is what later school work depends on, and it is built by talking about stories from the start.",
      "sources": [
        "aap-literacy",
        "romeo-2018",
        "nipun-bharat"
      ]
    },
    "movement": {
      "title": "Movement",
      "today": [
        "Sixty minutes a day of moderate to vigorous activity from age 5, plus vigorous activity and activities that strengthen muscle and bone three days a week (WHO, 2020).",
        "Give fine-motor work that is actually fun: dough, scissors, threading, drawing, peeling vegetables.",
        "Keep the child walking and climbing. The core strength built now is what makes sitting at a desk possible later."
      ],
      "why": "Activity at this age supports attention and sleep, and the fine-motor practice is what makes handwriting possible without a fight.",
      "sources": [
        "who-2020-activity",
        "who-physical-activity"
      ]
    },
    "screens": {
      "title": "Screens",
      "today": [
        "Under 2 hours a day from age 5, and one hour or less at 4 (IAP). Less is better.",
        "Agree the rule before the screen goes on, and use a timer the child can see.",
        "No screens at meals and none in the bedroom."
      ],
      "why": "Indian guidance is explicit about the limits, and about screens not replacing outdoor play, sleep, family talk and study.",
      "sources": [
        "iap-screen",
        "aap-media-young-minds"
      ]
    },
    "nutrition": {
      "title": "Nutrition",
      "today": [
        "Breakfast before school, every day. A hungry child at 10 am is a distracted child, not a naughty one.",
        "Iron-rich food most days: dal, beans, leafy greens, egg, meat, plus a vitamin C source at the same meal to help absorption.",
        "Keep sugary drinks and packaged snacks for occasional, not daily. They displace food that carries iron and protein."
      ],
      "why": "Iron deficiency is common in Indian children and is linked to poorer attention and learning, not just to tiredness.",
      "sources": [
        "who-iycf",
        "who-iron-5-12"
      ]
    },
    "coregulation": {
      "title": "Emotional co-regulation",
      "today": [
        "Teach one calm-down step you do together: three slow breaths, or pressing hands together. Practise it when the child is calm.",
        "Stay calm yourself, out loud: 'I am getting cross, I am going to take a breath.' Children copy the strategy, not the instruction.",
        "Separate the behaviour from the child: 'That was a unkind thing to do' rather than 'you are unkind'."
      ],
      "why": "Self-regulation is taught by an adult doing it with the child, then prompting the child to do it alone, which is the sequence the evidence describes from preschool onward.",
      "sources": [
        "acf-coreg-2017",
        "aap-discipline"
      ]
    }
  },
  "6-8y": {
    "sleep": {
      "title": "Sleep",
      "today": [
        "9 to 12 hours a night, at the same time every night, weekends included as far as possible.",
        "Screens out of the bedroom and off an hour before bed. This is the single most effective sleep change at this age.",
        "Watch for a child who is hard to wake in the morning. That usually means the bedtime is too late, not that the child is lazy."
      ],
      "why": "Regular, sufficient sleep is linked to better attention, behaviour, learning and emotional regulation, and to lower risk of obesity and depression over time.",
      "sources": [
        "aasm-sleep",
        "aap-sleep"
      ]
    },
    "play": {
      "title": "Play",
      "today": [
        "At least 60 minutes a day of moderate to vigorous activity, plus vigorous and muscle-strengthening activity three days a week (WHO, 2020).",
        "Protect unstructured play with other children, and some time that is genuinely boring. Boredom is where a child starts inventing things.",
        "Keep one physical activity the child has chosen, and let them be bad at it for a while."
      ],
      "why": "Activity at this age supports attention and mood, and free play is where social rules and negotiation get practised without an adult referee.",
      "sources": [
        "who-2020-activity",
        "unicef-ltp-2018"
      ]
    },
    "talk": {
      "title": "Talk and language",
      "today": [
        "Twenty minutes of reading a day: the child reads to you, or you read to the child, or both.",
        "Ask about specifics: who did you sit with, what did the teacher say about the project. Specific questions get real answers.",
        "Let the child explain something they know to you, and ask one follow-up question. Explaining is how understanding gets tested and deepened."
      ],
      "why": "Reading volume and comprehension practice at this age decide whether the child moves from learning to read to reading to learn.",
      "sources": [
        "aap-literacy",
        "nipun-bharat",
        "aser-2024"
      ]
    },
    "movement": {
      "title": "Movement",
      "today": [
        "Sixty minutes a day of activity, with something that raises the heart rate and something that loads the muscles, three times a week.",
        "Walk or cycle part of the school run if it is safe. The daily habit matters more than the weekend session.",
        "Watch for a child who has stopped moving because they think they are bad at sport. One activity they can do competently matters more than the school team."
      ],
      "why": "Active children sleep better, concentrate better and report better mood, and the habit formed at 7 tends to hold at 17.",
      "sources": [
        "who-2020-activity",
        "who-physical-activity"
      ]
    },
    "screens": {
      "title": "Screens",
      "today": [
        "Under 2 hours a day of recreational screen time for 5 to 10 year olds (IAP), and less is better.",
        "Agree the plan in writing: when, where, how long, and what happens at the end. A written family plan reduces the nightly argument.",
        "Keep devices out of the bedroom and off during meals, and be seen following the same rules."
      ],
      "why": "The Indian guidance sets a limit, and the American Academy of Pediatrics' later work adds that content, co-viewing, timing and modelling matter as much as minutes.",
      "sources": [
        "iap-screen",
        "aap-family-media-plan"
      ]
    },
    "nutrition": {
      "title": "Nutrition",
      "today": [
        "A proper breakfast and a packed lunch that the child will actually eat. Ask what they ate, not whether they ate.",
        "Iron and protein most days, and a fruit or vegetable at every meal. Iron deficiency in this age group is linked to poorer attention.",
        "Water as the default drink. Keep packaged juice and cola out of the daily routine."
      ],
      "why": "School-age children in India commonly run short on iron, and the effect shows up as attention and energy, not only as anaemia.",
      "sources": [
        "who-iron-5-12",
        "who-iycf"
      ]
    },
    "coregulation": {
      "title": "Emotional co-regulation",
      "today": [
        "Be the calm one in the moment, and talk about it afterwards. Coaching works when the storm is over.",
        "Name the strategy, not just the rule: 'When I am angry I walk to the gate and back. Want to try?'",
        "Take the child's side of the story seriously before you correct it. Being believed is what keeps them talking to you at 14."
      ],
      "why": "At this age children can start to use strategies on their own, but they still need an adult to prompt and model them.",
      "sources": [
        "acf-coreg-2017",
        "aap-discipline"
      ]
    }
  },
  "8-10y": {
    "sleep": {
      "title": "Sleep",
      "today": [
        "9 to 12 hours a night. At this age bedtime drifts later by itself, so the limit has to be deliberate.",
        "Charge devices outside the bedroom overnight, for everyone in the house.",
        "Keep the same wake time even on holidays, within an hour."
      ],
      "why": "Sleep need does not fall at this age, but sleep opportunity does, and the gap shows up as mood, attention and schoolwork.",
      "sources": [
        "aasm-sleep",
        "aap-sleep"
      ]
    },
    "play": {
      "title": "Play",
      "today": [
        "Sixty minutes a day of moderate to vigorous activity, plus vigorous and muscle-strengthening activity three days a week.",
        "Give the child a domain of their own: a sport, an instrument, coding, cooking, drawing. Something they chose and can get better at.",
        "Protect time with friends outside school, and time with no plan at all."
      ],
      "why": "Competence in something the child chose is where persistence and self-belief come from at this age, and physical activity feeds attention and mood.",
      "sources": [
        "who-2020-activity",
        "diamond-ling-2016"
      ]
    },
    "talk": {
      "title": "Talk and language",
      "today": [
        "Talk side by side rather than face to face: in the car, on a walk, while cooking.",
        "Ask what they think, not just what happened, and let them disagree with you.",
        "Keep reading material around that they will pick up without being told: comics count, fact books count, cricket stats count."
      ],
      "why": "Reading for pleasure at this age is one of the strongest predictors of later attainment, and it survives only if the child is allowed to choose what they read.",
      "sources": [
        "aap-literacy",
        "nipun-bharat",
        "aser-2024"
      ]
    },
    "movement": {
      "title": "Movement",
      "today": [
        "Sixty minutes a day, and something that builds strength three times a week: climbing, push-ups, carrying, sport.",
        "Watch for the child who has quietly opted out of sport. Find one activity that is not a competition they always lose.",
        "Walk or cycle together where it is safe. Movement you do with them is more likely to stick than movement you send them to."
      ],
      "why": "Habits of activity set at 9 predict activity at 15, and activity supports sleep, mood and attention through the school years.",
      "sources": [
        "who-2020-activity",
        "who-physical-activity"
      ]
    },
    "screens": {
      "title": "Screens",
      "today": [
        "Under 2 hours a day of recreational screen time for 5 to 10 year olds (IAP).",
        "Agree the plan together, in writing, and include what happens at the end of the time. Review it monthly rather than renegotiating nightly.",
        "Know what the child is playing and who they are playing with. Interest is not surveillance."
      ],
      "why": "At this age the risks shift from content to time, sleep displacement and social pressure, which is why a family plan beats a minute count.",
      "sources": [
        "iap-screen",
        "aap-family-media-plan"
      ]
    },
    "nutrition": {
      "title": "Nutrition",
      "today": [
        "Three meals at roughly fixed times, with the family where possible. Children this age eat what is available, so availability is the lever.",
        "Iron-rich food most days, plus a vitamin C source at the same meal.",
        "Do not put a child on a diet. If weight is a concern, change what is in the house and see a doctor rather than restricting a growing child."
      ],
      "why": "Iron and overall diet quality at this age affect attention and energy, and restriction in childhood carries its own risk.",
      "sources": [
        "who-iron-5-12",
        "who-iycf"
      ]
    },
    "coregulation": {
      "title": "Emotional co-regulation",
      "today": [
        "Coach rather than control: ask what they could do next time, then let them try it.",
        "Stay steady when they are angry with you. The child is practising disagreement, and the relationship has to survive it.",
        "Name your own process out loud sometimes: 'I was worried about that, so I made a plan.' That is the model they copy."
      ],
      "why": "Self-regulation becomes internal in middle childhood, but it is built from an adult who coaches, models and stays calm while the child practises.",
      "sources": [
        "acf-coreg-2017",
        "aap-discipline"
      ]
    }
  }
} as unknown as Record<BandId, Record<InputKey, DailyInput>>;

export const mindTopics = [
  {
    "id": "attention",
    "title": "Attention and focus",
    "short": "Attention is not a fixed tank that empties. It is a skill that grows with sleep, movement, interest and practice at ignoring distractions.",
    "whatItIs": "Attention has three parts a parent can actually see: being alert enough to take something in, choosing what to focus on, and staying with it while other things compete. The third part, the one that keeps a child on a puzzle while a sibling runs past, is the slowest to develop and is still immature at 10.",
    "howItDevelops": [
      "In the first year, attention is mostly shared: the baby looks at what you look at, and follows your point by about 12 months.",
      "From 1 to 3, attention is short and driven by interest. A toddler who is absorbed in water play is doing the same thing a student does with a hard problem, just for four minutes instead of forty.",
      "From 4 to 7, the control system that holds a goal in mind and blocks distractions grows quickly, which is why a 6 year old can finally finish something they did not choose.",
      "Through 8 to 10, attention becomes more deliberate and the child can start to notice their own lapses, but it is still easily broken by noise, hunger, tiredness and screens."
    ],
    "whatHelps": [
      "Sleep. A short-sleeping child looks like a child with an attention problem, and the fix is often a bedtime.",
      "Movement before demanding tasks, especially outdoors. Physical activity is one of the few interventions with reasonable evidence for improving executive function in children.",
      "Long, uninterrupted stretches of self-chosen play, without an adult narrating or redirecting.",
      "One thing at a time. Put the toy away when homework starts, and the tablet in another room.",
      "Shorter work in the early years: 10 to 15 minutes of focused work is a lot for a 6 year old, and building up beats demanding more."
    ],
    "whatDoesNot": [
      "Attention-training games and apps. The gains stay inside the game and do not transfer to reading or maths (Diamond and Ling, 2016).",
      "A fixed formula such as 'attention span equals three minutes per year of age'. It is not a finding from research, it is a rule of thumb repeated on the internet.",
      "Punishing a child for not concentrating. If a child cannot do it, the task, the time or the sleep is usually the thing to change first."
    ],
    "whatToIgnore": [
      "Marketing for 'brain training' that claims to raise IQ or school marks. Far transfer from these programmes has not held up.",
      "Comparisons between children of the same age. Attention in the early school years varies enormously and settles with maturity."
    ],
    "evidenceNote": "The sleep and physical-activity links are well supported. The claim that specific attention-training products transfer to schoolwork is not.",
    "bands": [
      "0-12m",
      "1-2y",
      "2-4y",
      "4-6y",
      "6-8y",
      "8-10y"
    ],
    "sources": [
      "diamond-ling-2016",
      "hcdc-brain-architecture",
      "aasm-sleep",
      "who-2020-activity",
      "unicef-ltp-2018"
    ]
  },
  {
    "id": "memory",
    "title": "Memory",
    "short": "Memory is not a box that fills up. It is built by repetition, sleep and meaning, and children remember what they have handled, not what they have heard.",
    "whatItIs": "Working memory holds a few things in mind for a few seconds, which is why a two-step instruction fails at 2 and works at 6. Long-term memory stores what has been repeated and connected to something already known. Both are the scaffolding under learning: you cannot reason about what you cannot hold.",
    "howItDevelops": [
      "In the first year, memory is recognition: a familiar face, a familiar song. Looking for a hidden object from about 8 to 9 months is the first sign of holding something in mind.",
      "From 1 to 3, the child can hold one step, then two, and can imitate something they saw hours earlier. That deferred imitation is memory at work.",
      "From 4 to 7, working memory expands enough for rules, turn order and a small plan, and children start to use strategies like repeating a phone number out loud.",
      "From 8 to 10, children can deliberately rehearse, organise and use memory tricks, and memory becomes something they can work on rather than just have."
    ],
    "whatHelps": [
      "Sleep, which is when the day's learning gets consolidated. This is the least glamorous and most reliable memory intervention there is.",
      "Repetition with variation: the same story, the same song, the same game, with small changes. Boredom for the adult is learning for the child.",
      "Meaning and story. A list of facts is hard to remember; the same facts inside a story are easy, at every age.",
      "Retrieval rather than re-reading: ask the child to tell you what happened, rather than reading it again.",
      "Chunking: for a 7 year old, a 10-digit phone number is three chunks, not ten digits."
    ],
    "whatDoesNot": [
      "Memory games sold as brain training. Playing the game makes you better at the game.",
      "Testing a young child's memory under pressure. A child who cannot recall on demand often knows the thing and cannot retrieve it while watched.",
      "Rote memorisation as a substitute for understanding. It gets a child through a test and leaves nothing behind."
    ],
    "whatToIgnore": [
      "Claims that a child has a 'photographic memory' or a fixed memory capacity. Memory performance depends heavily on sleep, anxiety and how the material is organised.",
      "Flashcards for children under 4. They teach the parent that something is happening, not the child much of anything."
    ],
    "evidenceNote": "Sleep and retrieval practice are well supported. Memory-training products have weak evidence for transfer.",
    "bands": [
      "0-12m",
      "1-2y",
      "2-4y",
      "4-6y",
      "6-8y",
      "8-10y"
    ],
    "sources": [
      "hcdc-brain-architecture",
      "aasm-sleep",
      "diamond-ling-2016",
      "aap-literacy"
    ]
  },
  {
    "id": "language-bilingualism",
    "title": "Language and bilingualism",
    "short": "Two languages are not a burden on a child's brain. They are the ordinary condition of most of the world, and most Indian children grow up with more than one.",
    "whatItIs": "Language is sound, meaning and social use. A child learns all three by being spoken to, being read to, and being answered. Bilingualism means the child builds two systems, sometimes with a smaller vocabulary in each language and the same total vocabulary across both.",
    "howItDevelops": [
      "In the first year, babies tune to the sounds of the language around them, and a baby hearing two languages keeps both sound systems rather than losing one (Kuhl, 2004).",
      "First words arrive around 12 months, two-word combinations around 2, and sentences of four or more words by 4. Understanding runs ahead of speaking throughout.",
      "Between 2 and 4 the grammar system is built, which is why a child says 'goed' and 'mouses'. That is a rule applied too widely, not a mistake.",
      "From 5 to 10, vocabulary grows mainly through reading and through hearing words used in context, and the child learns to shift register: home language, school language, playground language."
    ],
    "whatHelps": [
      "Answer the child. Conversational turns with an adult predicted brain response to language more strongly than the number of words heard (Romeo et al., 2018).",
      "One person, one language, or one place, one language, if it makes the household easier. Consistency helps; perfection is not required.",
      "Read aloud in the language you are strongest in. A rich story in Hindi beats a halting one in English.",
      "Keep the home language. Dropping it does not speed up the school language, and it costs the child the relationship with grandparents and the language of their feelings.",
      "Talk about things that are not present: the past, the future, pretend. That is the language that builds reading comprehension later."
    ],
    "whatDoesNot": [
      "Waiting to introduce a second language until the first is 'solid'. There is no evidence that bilingualism causes language delay.",
      "Word-count targets such as '30 million words by age 3'. The original figure counted only speech directed at the child, and later work found the gap much smaller and the quality of interaction more important than the count (Sperry et al., 2019).",
      "Apps and videos to teach a language to a child under 3. A screen cannot hold up its end of a conversation.",
      "Correcting every error. Recasting works better: child says 'I goed', you say 'yes, you went'."
    ],
    "whatToIgnore": [
      "Claims that bilingual children have a general brain advantage. The executive-function advantage has not replicated reliably (Paap, 2015); the real advantages are communicative and cultural.",
      "Advice to speak English at home for school readiness. School readiness is built on a strong first language, not on replacing it."
    ],
    "evidenceNote": "The value of rich talk and reading is well supported. The 'bilingual brain advantage' is contested and should not be sold to parents as a reason to add a language.",
    "bands": [
      "0-12m",
      "1-2y",
      "2-4y",
      "4-6y",
      "6-8y",
      "8-10y"
    ],
    "sources": [
      "kuhl-2004",
      "romeo-2018",
      "sperry-2019",
      "paap-2015",
      "aap-literacy"
    ]
  },
  {
    "id": "problem-solving",
    "title": "Problem solving",
    "short": "Children solve problems by handling them. The best preparation is time with materials that can be used in more than one way, and an adult who does not take over.",
    "whatItIs": "Problem solving is holding a goal in mind while trying things that might not work. It needs working memory, the willingness to be wrong, and enough knowledge of the material to have an idea. Puzzles, blocks, water, sand, cooking and arguing about a game all exercise it.",
    "howItDevelops": [
      "In the first year, the baby learns that their action causes an effect: kick the mobile, it moves. That is the root of all problem solving.",
      "From 1 to 3, trial and error dominates. The child stacks, fills, tips, and repeats until it works, and does not need an explanation of why.",
      "From 4 to 7, the child starts to plan before acting, can hold a simple rule, and can think about a problem in pretend play. Simple number board games improve number knowledge, and the gain lasts (Ramani and Siegler, 2008).",
      "From 8 to 10, the child can reason systematically, test an idea, and use a strategy deliberately. This is where puzzles, coding, chess and maths start to be genuinely useful rather than decorative."
    ],
    "whatHelps": [
      "Open-ended material: blocks, boxes, dough, water, sand, real tools with supervision. One toy that does one thing teaches one thing.",
      "Let the child struggle for a bit before helping. Helping at the first sign of frustration takes the learning away.",
      "Ask questions rather than give answers: what have you tried, what else could you do, what would happen if.",
      "Real problems with real stakes: how do we get all four bags up in one trip, how much dough for six rotis.",
      "Games with rules and numbers. Counting games, dice games and snakes and ladders carry more maths than most worksheets."
    ],
    "whatDoesNot": [
      "Brain-training apps and 'logic' workbooks for preschoolers. The skill stays on the page.",
      "Chess, coding or music classes sold as general intelligence boosters. Meta-analytic evidence finds little or no transfer to unrelated skills (Sala and Gobet, 2017). They are worth doing for themselves.",
      "Solving it for the child to keep the peace. It is faster today and slower every day after."
    ],
    "whatToIgnore": [
      "The idea that a child who is 'good at maths' was born that way. Number knowledge responds strongly to practice and to how numbers are talked about at home.",
      "Products claiming to teach coding to a 3 year old. Sequencing, patterns and following steps are the pre-coding skills, and they need no screen."
    ],
    "evidenceNote": "The board-game and open-ended-play findings are reasonably strong. Claims of general intelligence gains from chess, music or coding classes are not supported.",
    "bands": [
      "1-2y",
      "2-4y",
      "4-6y",
      "6-8y",
      "8-10y"
    ],
    "sources": [
      "ramani-siegler-2008",
      "sala-gobet-2017",
      "unicef-ltp-2018",
      "gopnik-2012",
      "iap-toys"
    ]
  },
  {
    "id": "curiosity",
    "title": "Curiosity",
    "short": "Curiosity is not a personality trait a child has or lacks. It survives when questions get answered and dies when they get dismissed.",
    "whatItIs": "Curiosity is the drive to find out. In young children it looks like exploration: opening, tipping, taking apart, asking why until the adult gives up. It is the engine of learning, because a child who wants the answer will do the work of getting it.",
    "howItDevelops": [
      "Babies explore with the mouth, the hands and the eyes, and they are already running small experiments on cause and effect.",
      "Toddlers take things apart and repeat actions to see if the same thing happens again. That repetition is hypothesis testing, not naughtiness.",
      "Preschoolers ask why, and then ask why about the answer. Gopnik's work describes young children as forming theories and revising them with evidence, which is why a real answer is worth more than a tidy one.",
      "School-age children's curiosity narrows to domains they have had some success in. A child who has never felt competent at something usually stops asking about it."
    ],
    "whatHelps": [
      "Answer the question, briefly and honestly. If you do not know, say so and find out together.",
      "Leave things around that can be investigated: water, magnets, seeds, a broken clock, a magnifying glass.",
      "Let the child be bored. Boredom is where a child's own question replaces the one an adult supplied.",
      "Show your own curiosity out loud: 'I wonder why the shop is closed. Let's look at the board.'",
      "Say less during play. An adult who narrates and corrects turns exploration into instruction."
    ],
    "whatDoesNot": [
      "Question-and-answer drilling. A child answering a quiz is not the same as a child asking a question.",
      "'Educational' toys that ask the questions and mark the answers. The child's own question is the thing being trained.",
      "Over-scheduling. A child whose day is fully organised never has to invent anything."
    ],
    "whatToIgnore": [
      "The idea that a curious child is a difficult child. The taking apart, the mess and the endless why are the mechanism, not the problem.",
      "Claims that a specific programme or kit makes children more curious. Curiosity responds to being answered, and that is free."
    ],
    "evidenceNote": "The developmental account of children as exploratory learners is well supported. There is no credible evidence that a commercial product raises curiosity.",
    "bands": [
      "0-12m",
      "1-2y",
      "2-4y",
      "4-6y",
      "6-8y",
      "8-10y"
    ],
    "sources": [
      "gopnik-2012",
      "unicef-ltp-2018",
      "hcdc-serve-return",
      "iap-toys"
    ]
  },
  {
    "id": "emotional-regulation",
    "title": "Emotional regulation",
    "short": "A child does not learn to calm down alone. They learn it by borrowing an adult's calm, thousands of times, until it becomes theirs.",
    "whatItIs": "Emotional regulation is the ability to notice a feeling, tolerate it, and choose what to do next. It is not the absence of big feelings. A well-regulated 5 year old still has tantrums; they just recover faster and hurt fewer people on the way down.",
    "howItDevelops": [
      "In the first year, the adult is the regulation. A baby cannot settle alone, and being picked up is how the nervous system learns what settling feels like.",
      "From 1 to 3, feelings arrive faster than the brakes. Tantrums peak between 2 and 3, which is a wiring fact rather than a discipline failure.",
      "From 4 to 7, the child can name feelings, use a simple strategy with a prompt, and start to wait. Co-regulation moves from holding to coaching.",
      "From 8 to 10, the child can often use strategies alone, but still needs an adult to model and to stay steady when things go wrong."
    ],
    "whatHelps": [
      "Co-regulation, at every age: your calm body, your low voice, your presence. This is the mechanism the evidence describes.",
      "Naming the feeling. 'You are disappointed' does more than 'calm down', because it gives the child a handle.",
      "Naming it and holding the limit together. Feelings are allowed; hitting is not.",
      "Practising a calm-down step when the child is already calm, so it exists before it is needed.",
      "Repair after the storm. 'I shouted. I am sorry. Let's try again.' Repair teaches more than never losing your temper."
    ],
    "whatDoesNot": [
      "Telling a child to stop crying, or to go to their room until they are calm. Withdrawal teaches a child to hide feelings, not to manage them.",
      "Reasoning with a child mid-meltdown. The thinking part of the brain is offline; talk works afterwards.",
      "Reward charts for not having feelings. They produce a child who performs calm and stores the rest."
    ],
    "whatToIgnore": [
      "The claim that a child is 'manipulating' you with tears before about 4. At that age the tears are the feeling.",
      "Advice to let a child 'cry it out' emotionally. The sleep-training question is separate; for feelings, responsiveness is what builds regulation."
    ],
    "evidenceNote": "Co-regulation as the route to self-regulation is well described in the developmental literature. Specific programmes vary in quality of evidence.",
    "bands": [
      "0-12m",
      "1-2y",
      "2-4y",
      "4-6y",
      "6-8y",
      "8-10y"
    ],
    "sources": [
      "acf-coreg-2017",
      "aap-discipline",
      "hcdc-serve-return"
    ]
  },
  {
    "id": "self-control",
    "title": "Self-control",
    "short": "Waiting is a skill, not a character trait. Children wait longer when the adult has been reliable and when the situation is worth waiting for.",
    "whatItIs": "Self-control is stopping an impulse, waiting, and doing something less pleasant now for something better later. It is one of the executive functions, it lives in a brain system that is still developing at 18, and it is heavily affected by context.",
    "howItDevelops": [
      "In the first two years there is very little of it. Distraction and physical removal work; reasoning does not.",
      "From 2 to 4, the child can wait a short time with support, especially if they can see the thing they are waiting for.",
      "From 4 to 7, games with rules become possible, and the child can wait a turn and accept losing with help.",
      "From 8 to 10, the child can hold a goal across hours or days, and can use a strategy like self-talk. It is still fragile under tiredness, hunger and excitement."
    ],
    "whatHelps": [
      "Be reliable. In the classic waiting task, children waited far longer when the adult had kept a promise earlier (Kidd et al., 2013). Trust is a self-control intervention.",
      "Make waiting visible: a timer, a countdown, a turn-taking card. Abstract time is much harder than a thing the child can watch.",
      "Practise with games: turn-taking, cards, simple board games, red light green light.",
      "Keep the child fed and rested. Self-control collapses when either one is missing, in children and in adults.",
      "Teach self-talk out loud: 'I can wait, I am going to count to ten.' Then let them hear you do it."
    ],
    "whatDoesNot": [
      "Treating the marshmallow test as a prediction of life success. The original result shrank heavily once family background was accounted for, and the task measures the child's read of the situation as much as willpower.",
      "Long lectures about patience. Self-control is trained by short practice, not by explanation.",
      "Shaming a child for being impulsive. Shame adds a feeling to manage on top of the impulse."
    ],
    "whatToIgnore": [
      "The claim that a child who cannot wait at 4 will fail at 20. Self-control grows for another fifteen years.",
      "Programmes promising to raise a child's self-control with worksheets or apps. There is no good evidence for that transfer."
    ],
    "evidenceNote": "The context and trust findings are well supported and have replicated. The marshmallow test's predictive power has been substantially overstated.",
    "bands": [
      "1-2y",
      "2-4y",
      "4-6y",
      "6-8y",
      "8-10y"
    ],
    "sources": [
      "kidd-2013",
      "acf-coreg-2017",
      "diamond-ling-2016",
      "aap-discipline"
    ]
  },
  {
    "id": "school-readiness",
    "title": "School readiness",
    "short": "School readiness is mostly language, self-control and being able to ask an adult for help. It is not knowing the alphabet at 3.",
    "whatItIs": "A child is ready for school when they can understand and use language well enough to follow what is happening, manage a small frustration, take care of their own basic needs, and be apart from home for a few hours. Early reading and number skills help, but they are the easiest part to catch up on.",
    "howItDevelops": [
      "From 2 to 4, readiness is built through talk, play and independence: putting on shoes, opening a tiffin, asking to go to the toilet.",
      "From 4 to 6, it is built through shared reading, games with rules, counting in real life, and practice at being in a group without a parent.",
      "India's NIPUN Bharat sets the goal as foundational literacy and numeracy by the end of Grade 3, not at school entry, which means the early primary years are the teaching window.",
      "ASER surveys repeatedly find that a large share of children in Indian primary classes are well behind the level of their class, so the child's actual level matters more than the label."
    ],
    "whatHelps": [
      "Read aloud daily, and talk about the story. This is the strongest single preparation for school.",
      "Practise independence: shoes, tiffin, toilet, asking for help in a clear sentence.",
      "Play games with rules and turns, which is the rehearsal for classroom behaviour.",
      "Count and measure in real life: plates at the table, steps to the gate, change at the shop.",
      "Talk about what school will be like, in concrete detail, and visit if you can."
    ],
    "whatDoesNot": [
      "Formal reading and writing drills before 5. Pushing decoding early has not been shown to produce better readers later, and it can produce a child who avoids reading.",
      "Matching teaching to a child's 'learning style'. The studies that would support it have not found the effect (Pashler et al., 2008).",
      "Admission-test coaching for a 3 year old. It prepares the child for a test and not for school."
    ],
    "whatToIgnore": [
      "A school that requires a 4 year old to read. That requirement says more about the school than about the child.",
      "The comparison of one child's reading level with another's. The normal spread at 5 is roughly two years."
    ],
    "evidenceNote": "The reading-aloud and self-regulation components are well supported. The learning-styles and early-formal-instruction claims are not.",
    "bands": [
      "2-4y",
      "4-6y",
      "6-8y"
    ],
    "sources": [
      "aap-literacy",
      "nipun-bharat",
      "aser-2024",
      "pashler-2008",
      "acf-coreg-2017",
      "wcd-navchetna-aadharshila"
    ]
  }
] as unknown as MindTopic[];

export const evidenceGaps = [
  {
    "id": "gap-learning-styles",
    "claim": "Every child has a learning style (visual, auditory, kinaesthetic) and should be taught in it.",
    "verdict": "not-supported",
    "siteLine": "There is no good evidence that matching teaching to a 'learning style' helps a child learn.",
    "whatEvidenceSays": "The studies that could test the idea need to sort children by style, teach them in their style and in another, and show the match wins. Pashler and colleagues reviewed the literature and found almost none meet that bar, and that people's belief in learning styles is much stronger than the evidence for them.",
    "instead": "Match the teaching to the content, not to the child: read about it, say it, do it, draw it. Variety helps everyone; a style label mostly limits what a child is offered.",
    "soldAs": "School assessments, tutoring services, edtech apps.",
    "bands": [
      "4-6y",
      "6-8y",
      "8-10y"
    ],
    "sources": [
      "pashler-2008"
    ]
  },
  {
    "id": "gap-brain-training",
    "claim": "Brain-training apps and games make children smarter, more attentive or better at school.",
    "verdict": "not-supported",
    "siteLine": "Brain-training games make a child better at the game. The gain does not carry over to reading, maths or attention in class.",
    "whatEvidenceSays": "Diamond and Ling reviewed the intervention literature and found that computer-game training produces gains that stay inside the trained task. Sala and Gobet's meta-analysis of working-memory training found no reliable transfer to unrelated cognitive or academic skills.",
    "instead": "Sleep, physical activity, shared reading and time with materials that can be used in many ways. Unglamorous, and the things with actual evidence.",
    "soldAs": "Subscription apps, 'cognitive development' programmes.",
    "bands": [
      "4-6y",
      "6-8y",
      "8-10y"
    ],
    "sources": [
      "diamond-ling-2016",
      "sala-gobet-2017"
    ]
  },
  {
    "id": "gap-baby-videos",
    "claim": "Baby DVDs and videos teach words to children under 2.",
    "verdict": "not-supported",
    "siteLine": "For a child under 2, each hour a day of baby videos was linked to knowing fewer words, not more.",
    "whatEvidenceSays": "Zimmerman and colleagues found that in 8 to 16 month olds, each hour per day of baby DVD or video viewing was associated with 6 to 8 fewer words known, while shared reading showed the opposite pattern. The American Academy of Pediatrics advises against screen media other than video chatting before 18 months.",
    "instead": "Talk, sing, read, and let the baby watch your face. That is the technology that works.",
    "soldAs": "'Word learning' DVDs and 'early reading' video sets.",
    "bands": [
      "0-12m",
      "1-2y"
    ],
    "sources": [
      "zimmerman-2007",
      "aap-media-young-minds",
      "iap-screen"
    ]
  },
  {
    "id": "gap-flashcards",
    "claim": "Flashcards and early-reading kits teach a baby or toddler to read.",
    "verdict": "not-supported",
    "siteLine": "A child who recognises the shape of a word from a flashcard is not reading. Decoding is a different skill, and it arrives later.",
    "whatEvidenceSays": "Recognising a whole word as a picture is not reading, and there is no evidence that training it before 4 produces better readers later. The skills that do predict reading are phonological awareness and language comprehension, and both are built through talk and books, not cards.",
    "instead": "Board books, songs, rhymes and pointing out letters in the child's own name and on signs.",
    "soldAs": "Flashcard sets, 'your baby can read' kits, early-reading apps.",
    "bands": [
      "0-12m",
      "1-2y",
      "2-4y"
    ],
    "sources": [
      "aap-literacy",
      "cdc-milestones",
      "iap-toys"
    ]
  },
  {
    "id": "gap-mozart",
    "claim": "Playing classical music, especially Mozart, makes a baby more intelligent.",
    "verdict": "not-supported",
    "siteLine": "The 'Mozart effect' was a short-lived boost in one spatial task in adults. It does not make children smarter.",
    "whatEvidenceSays": "The original finding was a brief, small effect on a spatial reasoning task, mostly in adults, and it has not translated into any lasting cognitive gain for children. Music is worth having in a child's life for its own sake, not as an intelligence treatment.",
    "instead": "Sing with your child, play music you both like, and let them bang on things. Music participation is good; the IQ claim is not.",
    "soldAs": "'Baby Mozart' audio sets, prenatal music players.",
    "bands": [
      "0-12m",
      "1-2y",
      "2-4y"
    ],
    "sources": [
      "sala-gobet-2017"
    ]
  },
  {
    "id": "gap-chess-music-classes",
    "claim": "Chess, music lessons or coding classes raise general intelligence and school marks.",
    "verdict": "overstated",
    "siteLine": "Chess, music and coding are worth doing for themselves. The evidence that they lift general intelligence or school marks is weak.",
    "whatEvidenceSays": "Sala and Gobet's meta-analyses of chess, music and working-memory training found little or no far transfer: children get better at the thing they practise and not much else. Small studies with volunteer families tend to overstate the effect.",
    "instead": "Choose activities the child enjoys and can get better at, and expect the benefit to be the skill itself, plus the habit of practising.",
    "soldAs": "'Brain development' chess academies, abacus classes, early coding franchises.",
    "bands": [
      "4-6y",
      "6-8y",
      "8-10y"
    ],
    "sources": [
      "sala-gobet-2017",
      "diamond-ling-2016"
    ]
  },
  {
    "id": "gap-sugar",
    "claim": "Sugar makes children hyperactive.",
    "verdict": "not-supported",
    "siteLine": "Sugar does not make children hyperactive. The birthday-party behaviour is excitement, and often the party.",
    "whatEvidenceSays": "Wolraich and colleagues pooled the trials, including trials in children described by their parents as sugar-sensitive, and found no effect of sugar on behaviour or cognitive performance. Parents who believe their child has had sugar rate behaviour as worse even when the child has had none.",
    "instead": "Limit sugary food for teeth, appetite and long-term health. Not for behaviour on the day.",
    "soldAs": "'Sugar-free' child snacks sold with a behaviour claim.",
    "bands": [
      "1-2y",
      "2-4y",
      "4-6y",
      "6-8y"
    ],
    "sources": [
      "wolraich-1995"
    ]
  },
  {
    "id": "gap-omega3",
    "claim": "Fish-oil or omega-3 supplements make a healthy child smarter or better at school.",
    "verdict": "not-supported",
    "siteLine": "Omega-3 supplements do not improve thinking or school performance in healthy, well-fed children.",
    "whatEvidenceSays": "Meta-analyses of trials in children and adolescents find small or no effects on cognitive test performance in healthy children. The clearest benefits are in specific clinical groups, which is a doctor's call and not a supplement for the whole class.",
    "instead": "Feed fish, eggs, dal and nuts where allergies allow, and spend the supplement money on food.",
    "soldAs": "DHA gummies and 'brain development' syrups.",
    "bands": [
      "2-4y",
      "4-6y",
      "6-8y",
      "8-10y"
    ],
    "sources": [
      "omega3-2020",
      "who-iycf"
    ]
  },
  {
    "id": "gap-word-gap",
    "claim": "Poor children hear 30 million fewer words by age 3, and closing that gap is what fixes language.",
    "verdict": "overstated",
    "siteLine": "The '30 million word gap' is a much smaller gap than the headline, and the quality of conversation matters more than the count.",
    "whatEvidenceSays": "The original study counted only speech directed at the child in a small sample. Later work that counted all the talk around a child found a far smaller difference, and Romeo and colleagues found conversational turns predicted language-related brain activity better than word counts. Sperry and colleagues argue the word-gap framing also misreads how language works in many communities.",
    "instead": "Have back-and-forth conversations, in whatever language you are strongest in. Do not count words.",
    "soldAs": "Word-count apps and 'talk more' campaigns that shame parents.",
    "bands": [
      "0-12m",
      "1-2y",
      "2-4y"
    ],
    "sources": [
      "sperry-2019",
      "romeo-2018"
    ]
  },
  {
    "id": "gap-bilingual-advantage",
    "claim": "Bilingual children have a brain advantage that makes them better at focusing and switching.",
    "verdict": "not-supported",
    "siteLine": "Bilingualism is worth having for communication and culture, not because it sharpens the brain.",
    "whatEvidenceSays": "The executive-function advantage was reported in many small studies but has not replicated reliably once publication bias and small samples are taken into account. Paap's review concludes the advantage either does not exist or is limited to narrow, undetermined conditions.",
    "instead": "Raise the child in the languages of your home because of what they give access to, and expect the usual range of attention skills.",
    "soldAs": "'Bilingual brain' marketing for language apps and classes.",
    "bands": [
      "0-12m",
      "1-2y",
      "2-4y",
      "4-6y"
    ],
    "sources": [
      "paap-2015",
      "kuhl-2004"
    ]
  },
  {
    "id": "gap-marshmallow",
    "claim": "A child who can wait for two marshmallows at 4 is set up for success in life.",
    "verdict": "overstated",
    "siteLine": "The marshmallow test predicts less than it was sold as predicting, and how long a child waits depends on whether adults have been reliable.",
    "whatEvidenceSays": "The famous correlations shrank substantially when Watts, Duncan and Quan re-analysed the data with family background controlled. Kidd and colleagues showed children wait far longer when the adult has kept a promise. The task measures the child's read of the situation as well as self-control.",
    "instead": "Be reliable, practise waiting in small visible doses, and keep the child fed and rested. Do not test a 4 year old's character with a sweet.",
    "soldAs": "Parenting books and 'grit' programmes built on the original study.",
    "bands": [
      "2-4y",
      "4-6y"
    ],
    "sources": [
      "kidd-2013"
    ]
  },
  {
    "id": "gap-growth-mindset",
    "claim": "Teaching children a growth mindset, or putting up the right poster, lifts their marks.",
    "verdict": "overstated",
    "siteLine": "Growth-mindset messages are sensible. The evidence that a mindset intervention raises marks for most children is very weak.",
    "whatEvidenceSays": "Sisk and colleagues' two meta-analyses across hundreds of studies found a very small overall effect on achievement, near zero for typical students, with slightly larger effects for low-achieving or at-risk children. Later work argues the small effects that do exist come from short, well-targeted programmes, not from slogans.",
    "instead": "Praise the process in specific terms, teach strategies, and give the child something real to get better at. The message is fine; do not expect it to move marks on its own.",
    "soldAs": "School programmes, coaching, motivational products.",
    "bands": [
      "6-8y",
      "8-10y"
    ],
    "sources": [
      "sisk-2018"
    ]
  },
  {
    "id": "gap-coding-at-four",
    "claim": "Every child should start coding at 3 or 4, or they will fall behind.",
    "verdict": "not-supported",
    "siteLine": "India's NEP 2020 introduces coding as a skill subject from Class 6. Before that, the useful preparation is sequencing, patterns and following steps, with no screen needed.",
    "whatEvidenceSays": "There is no evidence that formal coding instruction before school age produces better programmers or better thinkers. The pre-coding skills that do matter, sequencing, decomposition and pattern recognition, are built through play, cooking, puzzles and stories. The policy position in India is that coding begins in Class 6.",
    "instead": "Blocks, recipes, board games, tidy-up routines with steps, and simple pattern games. Screen-free, and it is the real prerequisite.",
    "soldAs": "Coding franchises for preschoolers, 'STEM' kits for toddlers.",
    "bands": [
      "2-4y",
      "4-6y",
      "6-8y"
    ],
    "sources": [
      "nep-2020",
      "sala-gobet-2017",
      "nipun-bharat"
    ]
  },
  {
    "id": "gap-prenatal-kits",
    "claim": "Playing music or language recordings to the womb makes a smarter baby.",
    "verdict": "not-supported",
    "siteLine": "A baby in the womb hears muffled sound, not lessons. There is no evidence that prenatal audio programmes raise intelligence.",
    "whatEvidenceSays": "The fetus hears low-frequency sound from late pregnancy, and newborns already prefer their mother's voice and the rhythm of the language they heard (Kuhl, 2004). That is not the same as learning content, and no study shows a cognitive gain from prenatal audio products. The things that do matter before birth are the mother's nutrition, iron and iodine status, and avoiding alcohol and tobacco.",
    "instead": "Talk and sing to the bump if you enjoy it. Spend the money on antenatal care and good food.",
    "soldAs": "'Prenatal learning' headphones and womb-speaker kits.",
    "bands": [
      "0-12m"
    ],
    "sources": [
      "who-nurturing-care",
      "hcdc-brain-architecture",
      "kuhl-2004"
    ]
  },
  {
    "id": "gap-critical-period",
    "claim": "The first three years are the only window that matters; after 3 the brain is fixed.",
    "verdict": "overstated",
    "siteLine": "The early years matter enormously, and the brain keeps changing after them. A hard deadline at 3 is not what the science says.",
    "whatEvidenceSays": "Plasticity is highest early and declines with age, which is why early experience has outsized influence. But new connections form throughout life, and children who get help later still make large gains. The 'only 0 to 3' framing comes from marketing more often than from the research.",
    "instead": "Take the early years seriously without treating age 4 as a verdict. Reading help at 7, or language support at 5, still changes outcomes.",
    "soldAs": "'Last chance' early-learning programmes and panic marketing.",
    "bands": [
      "0-12m",
      "1-2y",
      "2-4y"
    ],
    "sources": [
      "hcdc-brain-architecture",
      "who-nurturing-care"
    ]
  },
  {
    "id": "gap-attention-formula",
    "claim": "A child's attention span should be three to five minutes per year of age.",
    "verdict": "not-supported",
    "siteLine": "The 'three minutes per year of age' attention rule is a rule of thumb, not a research finding.",
    "whatEvidenceSays": "No established body of research supports a fixed formula. Attention depends on interest, fatigue, hunger, the task and the environment, and varies enormously between children of the same age.",
    "instead": "Judge by the child: what they can do with something they chose, and how they do after a good night's sleep. Build up gradually rather than measuring against a number.",
    "soldAs": "Parenting blogs and teacher-training slides.",
    "bands": [
      "2-4y",
      "4-6y",
      "6-8y"
    ],
    "sources": [
      "diamond-ling-2016",
      "aasm-sleep"
    ]
  }
] as unknown as EvidenceGap[];

export const inputKeys: InputKey[] = ['sleep', 'play', 'talk', 'movement', 'screens', 'nutrition', 'coregulation'];

export const inputLabels: Record<InputKey, string> = {
  sleep: 'Sleep',
  play: 'Play',
  talk: 'Talk',
  movement: 'Movement',
  screens: 'Screens',
  nutrition: 'Food',
  coregulation: 'Calm together',
};

export const mindTopicById = (id: string) => mindTopics.find((t) => t.id === id);
