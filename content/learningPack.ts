// The learning and coding pack, landed as typed data. Evidence labels are kept
// exactly as the pack wrote them (guideline, research, design, judgement,
// provider-claim, marketing-claim) because the pages show them to the reader.


export const precodingMeta = {
  "title": "Pre-coding and computational thinking, 0-6, no screen",
  "purpose": "Teach the thinking behind coding through household play, before any device.",
  "rule": "Under 2: no screen at all. 2-4: at most 1 hour a day of supervised screen, and none of it is needed for this track. 4-6: this track still needs no screen; ScratchJr from about 5 if the child asks.",
  "screenRuleSources": [
    "who2019",
    "iap2021"
  ],
  "conceptOrder": [
    {
      "concept": "sequencing",
      "what": "Doing steps in an order that works.",
      "firstAge": "1-2y",
      "note": "Every routine you narrate out loud is a sequence lesson."
    },
    {
      "concept": "patterns",
      "what": "Noticing what repeats, and what comes next.",
      "firstAge": "2-4y",
      "note": "Clapping patterns, rangoli, bead strings."
    },
    {
      "concept": "sorting and classification",
      "what": "Grouping by one rule, then by another.",
      "firstAge": "2-4y",
      "note": "The first data skill. Same objects, different question, different groups."
    },
    {
      "concept": "directions and position",
      "what": "Forward, back, turn, left, right, above, under.",
      "firstAge": "2-4y",
      "note": "Body first, then paper, then a robot or a screen."
    },
    {
      "concept": "decomposition",
      "what": "Breaking one big job into small jobs.",
      "firstAge": "4-6y",
      "note": "Laying the table is decomposition, not chores."
    },
    {
      "concept": "debugging",
      "what": "Finding the one step that went wrong and fixing it.",
      "firstAge": "4-6y",
      "note": "Needs a parent who does not fix it for them."
    },
    {
      "concept": "loops and repetition",
      "what": "Doing the same step again instead of saying it again.",
      "firstAge": "4-6y",
      "note": "Clap-skip-clap-skip, then 'do that 3 times'."
    },
    {
      "concept": "conditionals",
      "what": "If this, then that.",
      "firstAge": "4-6y",
      "note": "House rules are conditionals: if it is raining, we take the umbrella."
    },
    {
      "concept": "abstraction",
      "what": "Leaving out what does not matter for the question.",
      "firstAge": "6-8y",
      "note": "A map of the mohalla is abstraction; so is a shopping list."
    }
  ]
};

export const precodingBands = [
  {
    "id": "0-12m",
    "label": "0 to 12 months",
    "note": "No screen. The pre-coding work here is cause and effect, and the confidence to keep trying.",
    "activities": [
      {
        "id": "pc-01",
        "title": "Kick the hanging dupatta",
        "concepts": [
          "cause and effect"
        ],
        "minutes": 5,
        "people": "parent and baby",
        "materials": "A soft cloth or a light rattle tied where a kicking foot can reach it, never near the face or cot sides",
        "steps": [
          "Tie it so a kick makes it move.",
          "Wait. Let the baby find it.",
          "Say what happened: 'You kicked it, it moved.'"
        ],
        "teaches": "My action changes the world. This is the first line of any program.",
        "evidence": "guideline",
        "sourceIds": [
          "wcd2023"
        ]
      },
      {
        "id": "pc-02",
        "title": "Where did it go",
        "concepts": [
          "object permanence",
          "prediction"
        ],
        "minutes": 3,
        "people": "parent and baby",
        "materials": "A cloth and a small toy",
        "steps": [
          "Show the toy, cover it slowly.",
          "Ask 'where did it go?'",
          "Let the baby pull the cloth off."
        ],
        "teaches": "Things continue to exist when hidden, and a pattern of events can be predicted. The base for variables and state.",
        "evidence": "guideline",
        "sourceIds": [
          "wcd2023",
          "cdc2026"
        ]
      },
      {
        "id": "pc-03",
        "title": "Same sound, same step",
        "concepts": [
          "patterns",
          "routines"
        ],
        "minutes": 5,
        "people": "parent and baby",
        "materials": "None",
        "steps": [
          "Use one song for nappy change, another for sleep.",
          "Do the same actions each time.",
          "Pause before the last action and let the baby react."
        ],
        "teaches": "A repeated routine with a predictable next step is a sequence a baby can hold in memory.",
        "evidence": "judgement",
        "sourceIds": [
          "ncf_fs2022"
        ]
      }
    ]
  },
  {
    "id": "1-2y",
    "label": "1 to 2 years",
    "note": "No screen. Order, matching and 'again' are the whole curriculum.",
    "activities": [
      {
        "id": "pc-04",
        "title": "Two-step helper",
        "concepts": [
          "sequencing",
          "decomposition"
        ],
        "minutes": 5,
        "people": "parent and toddler",
        "materials": "Household objects already in use",
        "steps": [
          "Give a two-step job: 'pick up the spoon, put it in the bowl'.",
          "Say the two steps in order while the child does them.",
          "Add a third step only when two work."
        ],
        "teaches": "An instruction can have parts, and parts have an order. This is a program with two lines.",
        "evidence": "judgement",
        "sourceIds": [
          "ncf_fs2022",
          "wcd2023"
        ]
      },
      {
        "id": "pc-05",
        "title": "Sort the sabzi",
        "concepts": [
          "sorting and classification",
          "patterns"
        ],
        "minutes": 8,
        "people": "parent and toddler",
        "materials": "Two kinds of dal or beans, two bowls, or vegetables after market day",
        "steps": [
          "Mix two kinds in one bowl.",
          "Sort them into two bowls together.",
          "Then change the rule: 'now put the big ones here'."
        ],
        "teaches": "One set of objects can be grouped more than one way, depending on the question. Watch for choking hazards: use large beans, never chana or rajma within reach of a mouth.",
        "evidence": "guideline",
        "sourceIds": [
          "wcd2023"
        ],
        "safety": "Small dry pulses are a choking hazard under 3. Use large objects or supervise hand over hand."
      },
      {
        "id": "pc-06",
        "title": "Up, down, in, out",
        "concepts": [
          "directions and position"
        ],
        "minutes": 5,
        "people": "parent and toddler",
        "materials": "A bucket and a ball",
        "steps": [
          "Say the word as the action happens: in, out, up, down.",
          "Then say the word and wait for the action.",
          "Then ask: 'where is the ball?'"
        ],
        "teaches": "Position words are the vocabulary of directions. Every maze, map and robot command is built on them.",
        "evidence": "guideline",
        "sourceIds": [
          "cdc2026",
          "wcd2023"
        ]
      },
      {
        "id": "pc-07",
        "title": "Again and again",
        "concepts": [
          "loops and repetition"
        ],
        "minutes": 5,
        "people": "parent and toddler",
        "materials": "None",
        "steps": [
          "Do a rhyme with a repeated action.",
          "When the child signs or says 'again', do it again, exactly the same.",
          "Then vary one thing and see if they notice."
        ],
        "teaches": "Repetition is a loop. Noticing a changed step is the beginning of debugging.",
        "evidence": "judgement",
        "sourceIds": [
          "ncf_fs2022"
        ]
      }
    ]
  },
  {
    "id": "2-4y",
    "label": "2 to 4 years",
    "note": "No screen needed. Patterns, sorting, and following and giving directions. Screen games are optional, capped, and never a substitute for this.",
    "activities": [
      {
        "id": "pc-08",
        "title": "Clap pattern, you continue",
        "concepts": [
          "patterns",
          "loops and repetition"
        ],
        "minutes": 5,
        "people": "whole family",
        "materials": "Hands, feet, a steel thali",
        "steps": [
          "Clap, clap, thali. Repeat three times.",
          "Stop and let the child carry on.",
          "Swap: the child makes the pattern and you copy."
        ],
        "teaches": "A pattern is a rule that repeats. The child is both reading and writing a rule.",
        "evidence": "research",
        "sourceIds": [
          "ct_in",
          "ncf_fs2022"
        ]
      },
      {
        "id": "pc-09",
        "title": "Dress the doll, in order",
        "concepts": [
          "sequencing",
          "debugging"
        ],
        "minutes": 10,
        "people": "parent and child",
        "materials": "A doll and its clothes, or the child's own clothes laid out",
        "steps": [
          "Lay the steps out as pictures or as real clothes.",
          "Ask the child to put them in order.",
          "Then do it wrong on purpose: socks after shoes. Ask what went wrong."
        ],
        "teaches": "Order matters, and a wrong order is findable. This is the exact activity listed as a preschool computational-thinking task in the Indian unplugged set.",
        "evidence": "research",
        "sourceIds": [
          "ct_in"
        ]
      },
      {
        "id": "pc-10",
        "title": "Jungle sorting, Panchtantra style",
        "concepts": [
          "sorting and classification",
          "abstraction"
        ],
        "minutes": 10,
        "people": "parent and child",
        "materials": "Animal cards or pictures drawn on paper",
        "steps": [
          "Sort the animals one way: who lives in water, who lives on land.",
          "Then sort the same cards another way: who is big, who is small.",
          "Ask: 'can the same animal be in two groups?'"
        ],
        "teaches": "Classification depends on the question you ask, which is the first honest lesson in abstraction.",
        "evidence": "research",
        "sourceIds": [
          "ct_in"
        ]
      },
      {
        "id": "pc-11",
        "title": "You are the robot",
        "concepts": [
          "directions and position",
          "sequencing",
          "debugging"
        ],
        "minutes": 10,
        "people": "parent and child",
        "materials": "A room, a target object",
        "steps": [
          "The parent is the robot and only follows exact words: 'two steps forward', 'turn right'.",
          "The child gives commands to reach the target.",
          "When the robot bumps the wall, ask: 'which step was wrong?'"
        ],
        "teaches": "A machine does exactly what you say, not what you meant. Debugging becomes a game rather than a scolding.",
        "evidence": "research",
        "sourceIds": [
          "ct_in"
        ]
      },
      {
        "id": "pc-12",
        "title": "If it rains, take the umbrella",
        "concepts": [
          "conditionals"
        ],
        "minutes": 3,
        "people": "parent and child",
        "materials": "None",
        "steps": [
          "Say the rule out loud before it happens: 'if it is raining, we take the umbrella'.",
          "At the door, ask: 'is it raining? then what?'",
          "Collect house rules as if-this-then-that over a week."
        ],
        "teaches": "Conditions are how programs decide. The child already lives inside dozens of them.",
        "evidence": "judgement",
        "sourceIds": [
          "ct_in"
        ]
      },
      {
        "id": "pc-13",
        "title": "Rangoli and bead patterns",
        "concepts": [
          "patterns",
          "abstraction"
        ],
        "minutes": 15,
        "people": "whole family",
        "materials": "Coloured powder, beads, or a string and old buttons",
        "steps": [
          "Make a repeating border together.",
          "Ask the child to say the rule out loud: 'red, red, yellow'.",
          "Let the child make a rule and you continue it."
        ],
        "teaches": "The same pattern idea in a culturally familiar form, and a first taste of symmetry and repetition.",
        "evidence": "judgement",
        "sourceIds": [
          "wcd2023"
        ]
      }
    ]
  },
  {
    "id": "4-6y",
    "label": "4 to 6 years",
    "note": "Still no screen needed for the thinking. This is where loops, conditionals and real debugging land. If a screen enters, ScratchJr is the designed-for-this-age tool (5 to 7).",
    "activities": [
      {
        "id": "pc-14",
        "title": "Lay the table, broken down",
        "concepts": [
          "decomposition",
          "sequencing"
        ],
        "minutes": 10,
        "people": "parent and child",
        "materials": "Actual plates and spoons",
        "steps": [
          "Ask: 'what are all the jobs in laying the table?'",
          "Write or draw each job on a slip.",
          "The child orders the slips and does the job from the slips alone."
        ],
        "teaches": "A big job is a list of small jobs. Writing the list is the same act as writing a program.",
        "evidence": "judgement",
        "sourceIds": [
          "ct_in",
          "ncf_fs2022"
        ]
      },
      {
        "id": "pc-15",
        "title": "Postman's PIN code",
        "concepts": [
          "sorting and classification",
          "abstraction"
        ],
        "minutes": 15,
        "people": "parent and 2+ children, or parent and child",
        "materials": "Twenty slips of paper with made-up PIN codes",
        "steps": [
          "Ask the child to sort 20 letters one by one into 5 areas.",
          "Then ask: 'is there a faster way?'",
          "Show sorting by first digit into 5 piles first."
        ],
        "teaches": "How you organise data changes how fast you can find things. This is the Indian unplugged activity for sorting, done at home.",
        "evidence": "research",
        "sourceIds": [
          "ct_in"
        ]
      },
      {
        "id": "pc-16",
        "title": "Repeat it, then loop it",
        "concepts": [
          "loops and repetition",
          "decomposition"
        ],
        "minutes": 10,
        "people": "parent and child",
        "materials": "Paper and crayon",
        "steps": [
          "Ask for a dance as separate steps: jump, clap, turn.",
          "Do it. Then ask: 'do it 5 times, how many lines is that?'",
          "Show the shortcut: 'repeat 5 times' as one line."
        ],
        "teaches": "A loop is a shortcut for a repeated instruction. Children who get this read code faster later.",
        "evidence": "research",
        "sourceIds": [
          "ct_in",
          "scratchjr"
        ]
      },
      {
        "id": "pc-17",
        "title": "The treasure map of your own street",
        "concepts": [
          "abstraction",
          "directions and position"
        ],
        "minutes": 20,
        "people": "parent and child",
        "materials": "Paper, crayon",
        "steps": [
          "Draw the route from home to the shop from memory.",
          "Compare with the child's drawing: what did each of you leave out?",
          "Then hide a small object and draw a map to it."
        ],
        "teaches": "A map is abstraction: what you leave out is the point. Also the basis of coordinates and grids.",
        "evidence": "research",
        "sourceIds": [
          "ct_in"
        ]
      },
      {
        "id": "pc-18",
        "title": "Find my bug",
        "concepts": [
          "debugging"
        ],
        "minutes": 10,
        "people": "parent and child",
        "materials": "Paper, a simple drawing task",
        "steps": [
          "The child gives you drawing instructions, you follow them exactly and wrongly.",
          "Ask the child to find the one instruction that caused the wrong picture.",
          "Fix that instruction only, not the whole drawing."
        ],
        "teaches": "Debugging is a habit of mind: locate, fix one thing, retest. It is also how you teach a child not to panic at being wrong.",
        "evidence": "judgement",
        "sourceIds": [
          "ct_in"
        ]
      },
      {
        "id": "pc-19",
        "title": "Story in the right order",
        "concepts": [
          "sequencing",
          "conditionals"
        ],
        "minutes": 10,
        "people": "parent and child",
        "materials": "Any familiar picture book",
        "steps": [
          "Read a familiar story.",
          "Ask: 'what if the child had not gone into the forest? then what?'",
          "Let the child change one event and tell the new ending."
        ],
        "teaches": "Stories are sequences with conditions, and changing one step changes the ending. This is the same reasoning a program uses.",
        "evidence": "research",
        "sourceIds": [
          "dialogic2022",
          "ncf_fs2022"
        ]
      }
    ]
  }
];

export const codingMeta = {
  "title": "Coding, age by age, 3 to 10",
  "headline": "Nothing before 5 needs a screen. Nothing before 6 needs code. Between 6 and 10 the useful work is sequencing, patterns and simple programs, not syntax.",
  "honestLine": "No published evidence shows that teaching a four-year-old to code makes them smarter, better at maths, or better at problem solving in general. The transfer evidence that exists is for older children, and it is smaller than the marketing says.",
  "evidenceSummary": [
    {
      "claim": "Learning to program transfers to other thinking skills",
      "whatEvidenceSays": "A meta-analysis of 105 studies found a moderate overall transfer effect, but effects were much larger in studies with untreated control groups, and school achievement and literacy benefited least. Treat the number as an upper bound, not a promise.",
      "sourceIds": [
        "scherer2019"
      ]
    },
    {
      "claim": "Coding from age 4 builds a head start",
      "whatEvidenceSays": "ScratchJr, the most-used early coding tool, was designed for ages 5 to 7 after studying what that age can actually do. No tool of this kind was designed for 3 and 4 year olds, and no trial shows a lasting benefit at that age.",
      "sourceIds": [
        "flannery2013",
        "scratchjr"
      ]
    },
    {
      "claim": "Brain training and 'cognitive' classes make children smarter",
      "whatEvidenceSays": "The largest review of cognitive training finds far transfer is null once placebo effects and publication bias are removed.",
      "sourceIds": [
        "gobet2023"
      ]
    },
    {
      "claim": "Government expects coding by Class 6",
      "whatEvidenceSays": "NEP 2020 says coding activities will be introduced in the Middle Stage (Grades 6-8), and CBSE has run a 12-hour coding skill module in Classes VI-VIII since 2021-22. That is the national expectation, and it is later than most paid 'coding for kids' marketing implies.",
      "sourceIds": [
        "nep2020",
        "cbse2021"
      ]
    }
  ]
};

export const nepNote = {
  "text": "NEP 2020 does not ask for coding in primary school. Section 4.25 says maths and computational thinking get more emphasis from the foundational stage through puzzles and games, and that 'activities involving coding will be introduced in Middle Stage', which is Grades 6 to 8. CBSE's own coding module for Classes VI-VIII is 12 hours, using block coding.",
  "whatItMeans": "Before Class 6, the national expectation is play, puzzles, patterns and logical reasoning, not a coding class. A parent paying for formal coding at 5 is ahead of the curriculum, not with it.",
  "sourceIds": [
    "nep2020",
    "cbse2021"
  ]
};

export const codingBands = [
  {
    "id": "3-4y",
    "label": "3 to 4 years",
    "realistic": "Patterns, sorting, following two-step directions, and 'what happens next'. No coding, no screen needed.",
    "canDo": [
      "Copy and continue a simple pattern of two or three elements",
      "Sort the same objects by two different rules",
      "Follow a two-step instruction in order",
      "Say what comes next in a familiar routine"
    ],
    "notYet": [
      "Reading or writing code of any kind",
      "Sitting through a 45-minute online class",
      "Typing, dragging blocks with precision, or debugging on a screen",
      "Any claim that this age builds an 'app'"
    ],
    "tools": [
      {
        "name": "None needed",
        "cost": "free",
        "ages": "3-4",
        "why": "The unplugged activities in precoding.json cover this age fully."
      }
    ],
    "weeklyPlan": "Three or four short sessions of 5 to 10 minutes, inside things you already do: sorting the shopping, laying the table, one pattern game.",
    "parentRole": "Say the rule out loud. Let the child be wrong, then ask what went wrong rather than correcting it.",
    "sourceIds": [
      "ct_in",
      "ncf_fs2022",
      "who2019"
    ]
  },
  {
    "id": "4-5y",
    "label": "4 to 5 years",
    "realistic": "Sequencing, decomposition, simple debugging. Still no screen needed. Screen games are optional and capped.",
    "canDo": [
      "Put the steps of a routine in order and say why the order matters",
      "Give a 'robot' parent exact directions",
      "Find the one step that made the result wrong",
      "Understand 'do it 3 times' as a shortcut"
    ],
    "notYet": [
      "Loops written as blocks",
      "Reading anything on screen without help",
      "Formal classes, homework or assessments"
    ],
    "tools": [
      {
        "name": "None needed",
        "cost": "free",
        "ages": "4-5",
        "why": "Unplugged first. If a screen is used at all, keep it under the IAP cap for this age."
      }
    ],
    "weeklyPlan": "Two or three 10-minute sessions a week, mostly the 'you are the robot' and 'find my bug' games.",
    "parentRole": "Be the machine that does exactly what it is told. That single habit teaches more than any app.",
    "sourceIds": [
      "ct_in",
      "iap2021",
      "ncf_fs2022"
    ]
  },
  {
    "id": "5-6y",
    "label": "5 to 6 years",
    "realistic": "The first screen tool that fits this age is ScratchJr, designed for 5 to 7. Ten to fifteen minutes at a time, with a parent nearby.",
    "canDo": [
      "Make a character move, turn and speak in ScratchJr by snapping blocks",
      "Explain a short sequence they built, in words",
      "Copy a two-step pattern and extend it",
      "Spot a wrong block in a short sequence"
    ],
    "notYet": [
      "Typing code",
      "Working alone online for long stretches",
      "Any 'app developer' outcome"
    ],
    "tools": [
      {
        "name": "ScratchJr",
        "cost": "free",
        "ages": "5-7",
        "url": "https://www.scratchjr.org/",
        "why": "Built for this age after observation of young children: large blocks, no reading needed, no syntax errors possible."
      },
      {
        "name": "The Coding as Another Language curriculum (official ScratchJr curriculum)",
        "cost": "free",
        "ages": "5-7",
        "url": "https://www.scratchjr.org/",
        "why": "A ready structure if you want to follow something, rather than inventing projects."
      }
    ],
    "weeklyPlan": "Two sessions of 15 minutes a week, one project finished over two weeks. Off-screen play the rest of the week.",
    "parentRole": "Sit beside, not in front. Ask 'what do you want it to do next?' before touching the screen.",
    "sourceIds": [
      "scratchjr",
      "flannery2013",
      "iap2021"
    ]
  },
  {
    "id": "6-7y",
    "label": "6 to 7 years",
    "realistic": "Class 1 to 2. ScratchJr still fits. Reading and number work at school matters far more than coding at this age.",
    "canDo": [
      "Build a small multi-scene story in ScratchJr",
      "Use a repeat block deliberately",
      "Debug by changing one block at a time",
      "Explain an algorithm as 'steps in order'"
    ],
    "notYet": [
      "Text-based languages",
      "Independent online accounts, which Scratch requires at 8+",
      "Competitive coding"
    ],
    "tools": [
      {
        "name": "ScratchJr",
        "cost": "free",
        "ages": "5-7",
        "url": "https://www.scratchjr.org/",
        "why": "Still the right tool. No account needed, works offline."
      },
      {
        "name": "Unplugged computational-thinking activities, primary band",
        "cost": "free",
        "ages": "6-8",
        "url": "https://computationalthinking.in/activities.html",
        "why": "80+ activities using everyday Indian objects, most without a device."
      }
    ],
    "weeklyPlan": "One 20-minute screen session plus one unplugged session a week. Reading practice every day, which outranks both.",
    "parentRole": "Protect the reading time. Coding here is a hobby, not a subject.",
    "sourceIds": [
      "scratchjr",
      "ct_in",
      "nipun2021"
    ]
  },
  {
    "id": "7-8y",
    "label": "7 to 8 years",
    "realistic": "Block-based coding on a bigger canvas, and the start of real projects. Still no text-based language.",
    "canDo": [
      "Read a short sequence and predict what it will do",
      "Use loops and simple conditions in blocks",
      "Plan a project across several sessions and finish it",
      "Test and fix their own work without being told each step"
    ],
    "notYet": [
      "Python or JavaScript as a first language",
      "Copying code from tutorials without understanding it"
    ],
    "tools": [
      {
        "name": "Scratch (MIT)",
        "cost": "free",
        "ages": "8-16, used from about 8",
        "url": "https://scratch.mit.edu/parents/",
        "why": "Free, block-based, huge community. Needs an account to save projects online; projects can be saved locally instead."
      },
      {
        "name": "Unplugged computational-thinking activities, middle band",
        "cost": "free",
        "ages": "8-11",
        "url": "https://computationalthinking.in/activities.html",
        "why": "Keeps the ideas ahead of the syntax."
      }
    ],
    "weeklyPlan": "One or two 30-minute sessions a week, with a project that lasts two to three weeks.",
    "parentRole": "Ask what it is meant to do, then let them find the bug. Do not type for them.",
    "sourceIds": [
      "scratch_mit",
      "ct_in"
    ]
  },
  {
    "id": "8-10y",
    "label": "8 to 10 years",
    "realistic": "Scratch comfortably, and text-based code only if the child wants it. CBSE itself starts a coding module at Class 6, which is age 11.",
    "canDo": [
      "Build a game in Scratch with variables, loops and conditions",
      "Read someone else's project and change it",
      "Keep a bug list and work through it",
      "Explain the difference between a block language and a text language"
    ],
    "notYet": [
      "Assuming a text language at 8 is required. It is not, and pushing it early tends to produce copying rather than understanding.",
      "Any paid course that promises an app, a startup or a job at this age"
    ],
    "tools": [
      {
        "name": "Scratch",
        "cost": "free",
        "ages": "8-16",
        "url": "https://scratch.mit.edu/parents/",
        "why": "The default. Free, offline-capable editor, moderated community."
      },
      {
        "name": "CBSE Coding module (Class VI-VIII), as a reference for what school will expect",
        "cost": "free",
        "ages": "11-14",
        "url": "https://cbseacademic.nic.in/web_material/codeingDS/classVI_Coding_Teacher_Handbook.pdf",
        "why": "12 hours, block coding with MakeCode. Useful to see the actual national bar."
      },
      {
        "name": "Python, only when the child asks",
        "cost": "free",
        "ages": "10+",
        "url": "https://www.python.org/",
        "why": "The syntax step is real work. Better done when the child wants it than at a fixed age."
      }
    ],
    "weeklyPlan": "One or two sessions of 40 minutes a week, project-led. Nothing compulsory.",
    "parentRole": "Fund the curiosity, not the certificate. Ask to see what they made and what broke.",
    "sourceIds": [
      "scratch_mit",
      "cbse2021",
      "nep2020"
    ]
  }
];

export const codingTransition = {
  "question": "When should a child move from blocks to text?",
  "answer": "When they can already build something in blocks without help, and when they ask. Scratch is designed for 8 to 16; ScratchJr for 5 to 7. CBSE's own coding module at Classes VI-VIII uses block coding, which tells you the national curriculum does not expect text-based code before about 11. A child who reaches text at 12 with a real project behind them is not behind.",
  "sourceIds": [
    "scratch_mit",
    "scratchjr",
    "cbse2021"
  ]
};

export const readingMeta = {
  "title": "Reading, numbers and problem solving at home, by age band",
  "frame": "Two things carry almost all the weight: talking with your child, and reading with them. Everything else is optional. NIPUN Bharat sets the national goal as reading with understanding and basic maths by the end of Grade 3, by 2026-27.",
  "indiaReality": "ASER 2024, the national rural survey: 23.4% of Std III children in government schools could read a Std II level text, and 44.8% of Std V children in government schools (59.3% private). So a child who reads early is not typical, and a child who does not is not broken. The right response to a child who is behind is teaching at their actual level, not the grade level.",
  "sourceIds": [
    "nipun2021",
    "aser2024",
    "tarl"
  ]
};

export const readingBands = [
  {
    "id": "0-12m",
    "label": "0 to 12 months",
    "reading": {
      "now": [
        "Talk to the baby constantly, face close, in your own language",
        "Two or three one-minute book sits a day, board or cloth books",
        "Sing the same rhymes repeatedly",
        "Name what the baby is already looking at"
      ],
      "why": "Language is built from being spoken to, long before words. Shared reading from infancy is recommended by the AAP because it builds the sound system, attention and warmth around books.",
      "skip": [
        "Flashcards of words",
        "'Reading' videos or apps, which the evidence shows can slow vocabulary at this age",
        "Any programme promising a reading baby"
      ],
      "sourceIds": [
        "aap2024",
        "dialogic2022",
        "who2019"
      ]
    },
    "numbers": {
      "now": [
        "Count things out loud as you use them: two rotis, three spoons",
        "Narrate quantity: 'more', 'all gone', 'one more'"
      ],
      "why": "Number words and quantity talk come before counting. There is nothing to drill at this age.",
      "skip": [
        "Number flashcards",
        "Screens of any kind, per WHO and IAP"
      ],
      "sourceIds": [
        "who2019",
        "iap2021"
      ]
    },
    "problemSolving": {
      "now": [
        "Let the baby try before you help: reaching, grabbing, dropping",
        "Give cause and effect toys: things that rattle, drop, roll"
      ],
      "why": "Trying and failing safely is the whole of early problem solving.",
      "skip": [
        "Anything that does the job for the baby"
      ],
      "sourceIds": [
        "cdc2026"
      ]
    }
  },
  {
    "id": "1-2y",
    "label": "1 to 2 years",
    "reading": {
      "now": [
        "Board books the child can hold, mouth and turn",
        "Name pictures, wait, let the child point",
        "The same book twenty times is normal and useful",
        "Keep books low and reachable"
      ],
      "why": "By 18 months most children look at a few pages with you; by 2 they point to things in a book when asked. That is the milestone, not letter recognition.",
      "skip": [
        "Alphabet apps",
        "Graded readers before the child talks in sentences",
        "Testing the child with 'where is the cat?' before about 9 months"
      ],
      "sourceIds": [
        "aap2024",
        "cdc2026"
      ]
    },
    "numbers": {
      "now": [
        "Count steps as you climb, spoons as you set",
        "Give one object at a time: 'one for you, one for me'",
        "Use 'more' and 'same' in real situations"
      ],
      "why": "One-to-one matching is the foundation of counting, and it is learned with real objects, not on a screen.",
      "skip": [
        "Reciting numbers to 100 as a party trick",
        "Number writing practice"
      ],
      "sourceIds": [
        "ncf_fs2022"
      ]
    },
    "problemSolving": {
      "now": [
        "Simple inset puzzles with knobs",
        "Stacking, nesting, posting shapes",
        "Let them carry and fetch, even slowly"
      ],
      "why": "Spatial and fine-motor problem solving at this age predicts later maths more than early counting does.",
      "skip": [
        "Worksheets",
        "Screen puzzles that solve themselves"
      ],
      "sourceIds": [
        "ncf_fs2022"
      ]
    }
  },
  {
    "id": "2-4y",
    "label": "2 to 4 years",
    "reading": {
      "now": [
        "Ten to fifteen minutes a day, same time each day",
        "Read the words, then talk about the picture",
        "Ask what happens next before turning the page",
        "Let the child 'read' a known book from memory",
        "Books in your home language, or bilingual"
      ],
      "why": "Between 2 and 4 children start to follow a story from beginning to end. Asking questions while reading (dialogic reading) has the best evidence of any home reading method, with the strongest effects under 5.",
      "skip": [
        "Sight-word drilling",
        "Writing letters before the hand can hold a crayon comfortably",
        "Replacing picture books with graded readers"
      ],
      "sourceIds": [
        "dialogic2022",
        "aap2024"
      ]
    },
    "numbers": {
      "now": [
        "Count real things to 5, then 10, pointing at each",
        "Compare: bigger, smaller, heavier, lighter",
        "Shapes in the kitchen: round chapati, square tile",
        "Simple board games with a dice"
      ],
      "why": "Counting with pointing teaches one-to-one correspondence; dice games teach quantity and turn-taking at once.",
      "skip": [
        "Written sums",
        "Abacus classes",
        "Number apps that reward speed"
      ],
      "sourceIds": [
        "ncf_fs2022",
        "bedtime_math"
      ]
    },
    "problemSolving": {
      "now": [
        "Puzzles of 12 to 24 pieces",
        "Pretend play with household things",
        "Let them solve small real problems: a stuck zip, a missing shoe"
      ],
      "why": "Pretend play is where children plan, hold rules in mind and try alternatives. It is the cheapest thinking training there is.",
      "skip": [
        "'Brain training' apps, which have no far-transfer evidence",
        "Adult-directed crafts where the child only sticks what you cut"
      ],
      "sourceIds": [
        "gobet2023",
        "ncf_fs2022"
      ]
    }
  },
  {
    "id": "4-6y",
    "label": "4 to 6 years",
    "reading": {
      "now": [
        "Fifteen to twenty minutes a day, plus talk",
        "Rhyme, alliteration and clapping syllables, in your language",
        "Point to words as you read sometimes, so print becomes visible",
        "Let the child tell the story from the pictures",
        "If the child shows interest, letter sounds in short bursts, never as a test"
      ],
      "why": "Phonics (the link between sounds and letters) is one of the best-evidenced teaching methods in education, adding about five months of progress when done systematically. At home, the useful version is sound play, not worksheets.",
      "skip": [
        "Formal reading lessons before the child shows interest",
        "Copying lines",
        "Apps that score reading speed at this age"
      ],
      "sourceIds": [
        "eef_phonics",
        "nipun2021",
        "ncf_fs2022"
      ]
    },
    "numbers": {
      "now": [
        "Count to 20 and back, with objects",
        "Compare quantities by eye first, then by counting",
        "Add and take away with real things, no symbols",
        "Patterns and sorting, which are the real pre-maths",
        "One short maths story at bedtime, a few times a week"
      ],
      "why": "A randomised trial of 587 first-graders found that a short maths story at home, used about once a week, produced roughly a three-month maths advantage by year end. Frequency beyond twice a week added nothing, and the benefit was largest where the parent was anxious about maths.",
      "skip": [
        "Written arithmetic drills",
        "Abacus as a maths shortcut",
        "Any class that starts with symbols instead of objects"
      ],
      "sourceIds": [
        "bedtime_math",
        "ncf_fs2022"
      ]
    },
    "problemSolving": {
      "now": [
        "Real errands with a decision: which queue is shorter",
        "Open-ended building with boxes, blocks, mud",
        "Games with simple rules, taken turns",
        "Let them lose sometimes"
      ],
      "why": "Rule-based games and open building both require holding a goal in mind and adjusting. Both are free.",
      "skip": [
        "Coding classes",
        "Competitive exam prep",
        "'Olympiad' coaching before Class 1"
      ],
      "sourceIds": [
        "ct_in",
        "ncf_fs2022"
      ]
    }
  },
  {
    "id": "6-8y",
    "label": "6 to 8 years",
    "reading": {
      "now": [
        "Twenty minutes a day, still read aloud to them above their level",
        "Let them read easy books to you, at their actual level not their grade",
        "Talk about the story: why did that happen",
        "Free choice of what to read, including comics",
        "If they are behind, get structured help at their level now rather than waiting"
      ],
      "why": "Teaching at the right level, rather than the grade level, is one of the most replicated findings in Indian education: six randomised evaluations, gains of 0.07 to 0.70 standard deviations, largest for the weakest students. Waiting for a child to catch up on their own is the one strategy the evidence rules out.",
      "skip": [
        "Reading comprehension workbooks as the main diet",
        "Making reading a punishment",
        "Buying a 'level' the child cannot yet read"
      ],
      "sourceIds": [
        "tarl",
        "eef_phonics",
        "nipun2021"
      ]
    },
    "numbers": {
      "now": [
        "Times tables through games, not recitation only",
        "Money, change and shopping as real maths",
        "Fractions through roti, cake, sharing",
        "Measure things: height on a wall, water in a bottle",
        "Talk through how you solved a problem out loud"
      ],
      "why": "Maths at home works when it is specific and spoken. The evidence is for short, high-quality parent-child maths talk, not for extra worksheets.",
      "skip": [
        "Tuition for a child who is at level",
        "Speed drills as the main method",
        "Abacus for 'brain development'"
      ],
      "sourceIds": [
        "bedtime_math",
        "abacus_rct"
      ]
    },
    "problemSolving": {
      "now": [
        "Chess, carrom, card games, puzzles: anything with rules and hidden information",
        "Let them plan something small: a trip, a meal",
        "Ask 'what would happen if'",
        "Coding in blocks from about 8, if they want it"
      ],
      "why": "Games with rules are the most available problem-solving practice in any Indian home, and cost nothing.",
      "skip": [
        "Paid 'logical reasoning' coaching at this age",
        "Screens as the default reward"
      ],
      "sourceIds": [
        "scratch_mit",
        "ncf_fs2022"
      ]
    }
  },
  {
    "id": "8-10y",
    "label": "8 to 10 years",
    "reading": {
      "now": [
        "Twenty to thirty minutes a day, reading for pleasure",
        "Longer books, series, non-fiction, magazines, whatever they choose",
        "Keep reading aloud together sometimes",
        "Talk about what they read, including news and ads",
        "If reading is still hard, a structured programme now, not next year"
      ],
      "why": "Reading to learn starts here. Comprehension is built by volume and by talk, and by catching a decoding problem before it becomes an avoidance habit.",
      "skip": [
        "Only textbooks",
        "Reading as a chore with a log to sign",
        "Test prep books as pleasure reading"
      ],
      "sourceIds": [
        "aap2024",
        "nipun2021",
        "aser2024"
      ]
    },
    "numbers": {
      "now": [
        "Mental maths in the market: total, change, discount",
        "Recipes with fractions, scaled up and down",
        "Time, distance and speed on real trips",
        "One maths puzzle a week, allowed to be unsolved"
      ],
      "why": "By this age maths anxiety is real and is caught from adults. Keeping maths in the world, not only in the book, protects it.",
      "sourceIds": [
        "bedtime_math",
        "ncf_fs2022"
      ]
    },
    "problemSolving": {
      "now": [
        "Scratch projects with a real goal",
        "Longer games: chess, strategy board games",
        "Let them manage a small budget",
        "Repair something together"
      ],
      "why": "Projects that last weeks teach planning, debugging and finishing, which is the transferable part of coding.",
      "skip": [
        "Paid coding courses that promise an app or a startup",
        "Exam-oriented 'skill' classes"
      ],
      "sourceIds": [
        "scratch_mit",
        "scherer2019"
      ]
    }
  }
];

export const programmesMeta = {
  "title": "Learning programmes parents in India actually use",
  "rule": "Free first. Everything in the free list is genuinely free and covers most of what a child needs to 10. The paid list is for a specific gap, not for a head start.",
  "howToJudge": [
    "Ask what the child will be able to do after 3 months that they cannot do now, in plain words.",
    "Ask for the price per hour, not the price per package.",
    "Ask what happens to your money if the company stops teaching. In 2024 a large Indian edtech firm went into insolvency with parents' prepaid fees unpaid.",
    "Ask whether the teacher has met your child's actual level, or only their grade.",
    "Never prepay more than about three months to any single provider."
  ],
  "sourceIds": [
    "byjus2024"
  ]
};

export const freeProgrammes = [
  {
    "id": "pr-diksha",
    "name": "DIKSHA",
    "who": "NCERT and the Ministry of Education",
    "cost": "Free",
    "ages": "All school ages",
    "url": "https://diksha.gov.in/about-us/",
    "good": "The official national platform: NCERT and CBSE content, state textbooks, teacher training, 36 Indian languages. This is the same material your child's school is meant to be using.",
    "watch": "Quality varies by state. The app is a content library, not a course.",
    "evidence": "guideline",
    "sourceIds": [
      "diksha"
    ]
  },
  {
    "id": "pr-ncert",
    "name": "NCERT textbooks (free PDFs)",
    "who": "NCERT",
    "cost": "Free",
    "ages": "Class 1 to 12",
    "url": "https://ncert.nic.in/textbook.php",
    "good": "The actual textbooks, including the new NCF-aligned ones. Useful when school teaching is thin, and for parents who want to see what the syllabus really asks.",
    "watch": "A textbook is not a teaching method. For a child who is behind, level matters more than the book.",
    "evidence": "guideline",
    "sourceIds": [
      "ncert_books",
      "nipun2021"
    ]
  },
  {
    "id": "pr-khan",
    "name": "Khan Academy India",
    "who": "Khan Academy",
    "cost": "Free, no ads",
    "ages": "Grade 1 to 12",
    "url": "https://india.khanacademy.org/",
    "good": "Free maths and science aligned to the Indian curriculum, in English, Hinglish, Hindi, Gujarati, Assamese, Odia, Marathi, Punjabi and Kannada. The best free option for a child who needs to revisit an earlier grade.",
    "watch": "Screen-based and self-paced, so it suits 8+ better than 6. It will not fix a reading problem.",
    "evidence": "provider-claim",
    "sourceIds": [
      "khan"
    ]
  },
  {
    "id": "pr-scratch",
    "name": "Scratch and ScratchJr",
    "who": "MIT Media Lab and the Scratch Foundation",
    "cost": "Free",
    "ages": "ScratchJr 5-7, Scratch 8-16",
    "url": "https://scratch.mit.edu/parents/",
    "good": "The standard for children's coding, free, moderated, and usable offline. ScratchJr needs no reading and no account.",
    "watch": "Scratch's online community requires an account and is moderated but public. Projects can be kept offline instead.",
    "evidence": "design",
    "sourceIds": [
      "scratch_mit",
      "scratchjr"
    ]
  },
  {
    "id": "pr-storyweaver",
    "name": "StoryWeaver",
    "who": "Pratham Books",
    "cost": "Free, openly licensed",
    "ages": "2 to 10",
    "url": "https://storyweaver.org.in/",
    "good": "About 66,000 stories in 370+ languages, free to read, download, print and translate. The single best answer to 'what do I read to my child in Marathi, Hindi, Kannada or Santhali'.",
    "watch": "Reading happens on a screen unless you print. Printing is allowed under the licence, which is the better option for young children.",
    "evidence": "provider-claim",
    "sourceIds": [
      "storyweaver"
    ]
  },
  {
    "id": "pr-tarl",
    "name": "Pratham's Teaching at the Right Level (TaRL)",
    "who": "Pratham",
    "cost": "Free to understand and copy; camps are run by schools and NGOs",
    "ages": "Age 7 to 14, for children who are behind",
    "url": "https://www.povertyactionlab.org/policy-insight/tailoring-instruction-students-learning-levels-increase-learning",
    "good": "The approach with the strongest Indian evidence base: group children by what they can actually do, not by grade, and teach at that level for a dedicated block of time. Six randomised evaluations, gains of 0.07 to 0.70 SD, largest for the weakest children.",
    "watch": "It is a method, not a product. Ask your school whether it runs it; many government schools do.",
    "evidence": "research",
    "sourceIds": [
      "tarl"
    ]
  },
  {
    "id": "pr-rl",
    "name": "Rocket Learning (WhatsApp-based early learning)",
    "who": "Rocket Learning, used inside anganwadis in several states",
    "cost": "Free to families where it runs",
    "ages": "3 to 6",
    "url": "https://www.isid.ac.in/~acegd/acegd2024/papers/AbhijeetSingh.pdf",
    "good": "A well-evaluated low-cost model: short daily activities sent to parents by WhatsApp, at about Rs 97 per child. The refined version raised learning by about 0.12 SD.",
    "watch": "The first version of the programme found no effect at all on learning. Worth knowing before believing any WhatsApp learning programme works.",
    "evidence": "research",
    "sourceIds": [
      "rocket"
    ]
  },
  {
    "id": "pr-readalong",
    "name": "Read Along (Google)",
    "who": "Google, using StoryWeaver and other openly licensed content",
    "cost": "Free",
    "ages": "5 to 9",
    "url": "https://readalong.google.com/",
    "good": "Listens to a child read aloud and gives gentle feedback, offline, in multiple Indian languages. Useful for reading practice when an adult is not free.",
    "watch": "A screen, and a substitute for a listener, not for reading together.",
    "evidence": "provider-claim",
    "sourceIds": [
      "storyweaver"
    ]
  }
];

export const paidProgrammes = [
  {
    "id": "pd-whitehat",
    "name": "WhiteHat Jr (BYJU'S group)",
    "what": "Live online coding classes for children, one-to-one or small group",
    "costNote": "Third-party listings in 2024-25 show about Rs 9,600 for 8 group classes, about Rs 50,000 for 48, and about Rs 1.36 lakh for 144, which is roughly Rs 950 to 1,200 per class. Prices are quoted by sales, not published.",
    "honest": "The teaching is real, but the marketing that built this category was ruled misleading: India's advertising regulator found five of its advertisements in potential violation of the advertising code in 2020 and they were withdrawn. The parent group company went into insolvency proceedings in 2024.",
    "worthItIf": "You want a person to teach your 9 to 12 year old, you can afford it, and you pay monthly rather than for a 144-class package.",
    "skipIf": "The child is under 8. There is nothing here that Scratch cannot do free.",
    "evidence": "marketing-claim",
    "sourceIds": [
      "asci2020",
      "whitehat_prices",
      "byjus2024"
    ]
  },
  {
    "id": "pd-cuemath",
    "name": "Cuemath",
    "what": "Online maths tutoring, one-to-one or small group, K-12",
    "costNote": "No published price; quoted after a demo class. Expect a per-month fee sold in multi-month packages.",
    "honest": "Tutoring works when it is targeted at what the child cannot do. It is not better than a parent working at the right level, but it is more reliable if the parent cannot.",
    "worthItIf": "The child has a specific maths gap the school is not closing, or maths has become a daily fight at home.",
    "skipIf": "The child is at level. Extra maths for a child who is fine buys nothing.",
    "evidence": "judgement",
    "sourceIds": [
      "cuemath"
    ]
  },
  {
    "id": "pd-kumon",
    "name": "Kumon",
    "what": "Daily worksheet programme in maths and reading, centre-based",
    "costNote": "Fees are set per centre and per subject and are not published nationally; check your nearest centre directly.",
    "honest": "It is a disciplined daily-practice system and it does raise speed and accuracy on the material it drills. The evidence for transfer to wider reasoning or to school subjects is thin, and the daily worksheet load is a real cost for a young child.",
    "worthItIf": "Your child is behind on basic arithmetic or reading fluency and responds well to routine.",
    "skipIf": "The child is under 6, or already at level.",
    "evidence": "judgement",
    "sourceIds": [
      "kumon"
    ]
  },
  {
    "id": "pd-abacus",
    "name": "Abacus and mental-abacus classes",
    "what": "Speed arithmetic training using an abacus and then a mental image of one",
    "costNote": "Typically a few hundred to about Rs 1,500 a month in Indian cities, sold in levels.",
    "honest": "A randomised trial over three years found mental-abacus training did improve arithmetic. It did not change basic cognitive abilities such as working memory, and the children who gained most already had better spatial working memory. So: a real arithmetic method, not a brain-development programme.",
    "worthItIf": "Your child enjoys it and you want faster arithmetic.",
    "skipIf": "You are buying it for 'brain development', concentration or IQ. That is the part the evidence does not support.",
    "evidence": "research",
    "sourceIds": [
      "abacus_rct",
      "gobet2023"
    ]
  },
  {
    "id": "pd-phonics",
    "name": "Phonics classes",
    "what": "Structured teaching of letter sounds and blending",
    "costNote": "Varies widely; many are little more than worksheets.",
    "honest": "Systematic phonics is genuinely well evidenced, worth about five months of additional progress. But the effect comes from a structured sequence taught by someone trained, not from a 'phonics' label on a worksheet pack.",
    "worthItIf": "Your child is 5 to 7, cannot yet blend sounds into words, and the school is not doing systematic phonics.",
    "skipIf": "The class is worksheet-based, or the child is 3 or 4 and not yet interested in letters.",
    "evidence": "research",
    "sourceIds": [
      "eef_phonics"
    ]
  },
  {
    "id": "pd-edtech",
    "name": "Large edtech bundles (BYJU'S, Vedantu and similar)",
    "what": "Prepaid multi-year tablet or app packages with recorded and live classes",
    "costNote": "Rs 40,000 to Rs 1.5 lakh a year is common; usually paid upfront.",
    "honest": "The product is a video library. The risk is financial: BYJU'S entered corporate insolvency proceedings in 2024 with thousands of families holding prepaid subscriptions and no classes running.",
    "worthItIf": "Almost never, at these prices, for a child under 10.",
    "skipIf": "Always, if it requires prepaying more than a term.",
    "evidence": "judgement",
    "sourceIds": [
      "byjus2024"
    ]
  }
];

export const doNotBother = [
  {
    "id": "dnb-1",
    "name": "'Your baby can read' video and flashcard programmes",
    "why": "A US$200 video series claiming babies could read. The US Federal Trade Commission charged the makers with false advertising; the 2014 settlement included judgments of over US$185 million and a ban on the brand name. Word-shape recognition in a baby is not reading and does not last.",
    "sourceIds": [
      "ftc_ybcr"
    ]
  },
  {
    "id": "dnb-2",
    "name": "'Educational' baby videos and DVDs",
    "why": "A study of 8 to 16 month olds found that for every hour a day of baby DVDs and videos, infants understood six to eight fewer words than infants who did not watch them. Disney began offering refunds for Baby Einstein in 2009.",
    "sourceIds": [
      "baby_einstein",
      "who2019"
    ]
  },
  {
    "id": "dnb-3",
    "name": "Midbrain activation and 'blindfold reading'",
    "why": "Sold in India for Rs 10,000 to Rs 25,000 on claims that children can see while blindfolded. It has been publicly debunked, and a provider withdrew from a demonstration when blackout goggles were proposed. WHO and IAP guidance also rules out screen and gadget-based programmes for under-2s.",
    "sourceIds": [
      "midbrain"
    ]
  },
  {
    "id": "dnb-4",
    "name": "Brain-training apps and 'concentration' classes",
    "why": "The largest review in the field finds that far transfer from cognitive training is null once placebo effects and publication bias are accounted for. Children get better at the game and not at anything else.",
    "sourceIds": [
      "gobet2023"
    ]
  },
  {
    "id": "dnb-5",
    "name": "Formal coding classes for 3 to 5 year olds",
    "why": "No tool of this kind was designed for that age: ScratchJr was designed for 5 to 7 after studying what that age can do, and the national curriculum introduces coding in Grades 6 to 8. What works at 3 to 5 is unplugged sequencing and sorting, which costs nothing.",
    "sourceIds": [
      "flannery2013",
      "nep2020",
      "ct_in"
    ]
  },
  {
    "id": "dnb-6",
    "name": "Coding courses that promise an app, a startup or a 'tech mindset'",
    "why": "India's advertising regulator found five WhiteHat Jr advertisements in potential violation of the advertising code in 2020; they were withdrawn. The outcome claimed is not one the evidence supports at any age under 10.",
    "sourceIds": [
      "asci2020"
    ]
  },
  {
    "id": "dnb-7",
    "name": "Worksheets and drill books for 3 to 6 year olds",
    "why": "Sitting and filling blanks is not how this age learns. NCF 2022 makes play the core method for ages 3 to 8, and the WCD activity booklet for 0-6 is entirely play and materials, with no worksheets.",
    "sourceIds": [
      "ncf_fs2022",
      "wcd2023"
    ]
  },
  {
    "id": "dnb-8",
    "name": "'Olympiad' coaching before Class 1",
    "why": "There is no competition at that age that means anything, and the practice replaces the play that does the work. NEP 2020's own emphasis for the foundational stage is puzzles and games, not tests.",
    "sourceIds": [
      "nep2020",
      "ncf_fs2022"
    ]
  },
  {
    "id": "dnb-9",
    "name": "Prepaying years of fees to any edtech company",
    "why": "BYJU'S entered insolvency proceedings in 2024 with parents holding prepaid subscriptions and no classes. Whatever the product, a multi-year prepayment is an unsecured loan to a company you cannot audit.",
    "sourceIds": [
      "byjus2024"
    ]
  },
  {
    "id": "dnb-10",
    "name": "Foreign 'handwriting' and 'brain gym' franchises at preschool age",
    "why": "The claims attached to these (laterality, brain hemisphere balancing, 'writing readiness') are not supported by the developmental literature, and the same practice is free: crayons, clay, tearing, threading, mud.",
    "sourceIds": [
      "gobet2023",
      "wcd2023"
    ]
  },
  {
    "id": "dnb-11",
    "name": "Screens as a reward for finishing study",
    "why": "It trains the child to treat study as the price of a screen. IAP guidance asks that screens not be used to overcome boredom or as a routine reward, and caps total time by age.",
    "sourceIds": [
      "iap2021"
    ]
  },
  {
    "id": "dnb-12",
    "name": "Speed-reading and 'memory technique' courses for primary school",
    "why": "Reading speed is not the bottleneck at 6 to 10; decoding and comprehension are, and those are built by volume of reading and by talk, not by technique drills.",
    "sourceIds": [
      "eef_phonics",
      "aap2024"
    ]
  }
];

export const planMeta = {
  "title": "A four-week starter plan per age band",
  "howToUse": "Pick your child's band. Do one line a week, not all of them. Each line is one activity from precoding.json or reading-maths.json. Nothing here needs a screen or money.",
  "rules": [
    "Miss a week, carry on. The plan is not a course.",
    "Stop when the child walks away. That is the correct response, not a failure.",
    "Repeat the same activity as long as it is fun."
  ]
};

export const planBands = [
  {
    "id": "0-12m",
    "weeks": [
      {
        "week": 1,
        "read": "Two one-minute book sits a day",
        "do": "pc-01 kick the hanging cloth",
        "say": "Narrate everything you are doing, in your own language"
      },
      {
        "week": 2,
        "read": "Same rhyme at every nappy change",
        "do": "pc-02 where did it go",
        "say": "Name what the baby looks at"
      },
      {
        "week": 3,
        "read": "Board book with one bold picture per page",
        "do": "pc-03 same sound, same step",
        "say": "Copy the sounds the baby makes back to them"
      },
      {
        "week": 4,
        "read": "Repeat the week-1 book",
        "do": "pc-01 again, both sides",
        "say": "Count out loud: two spoons, three rotis"
      }
    ]
  },
  {
    "id": "1-2y",
    "weeks": [
      {
        "week": 1,
        "read": "Board book the child chooses",
        "do": "pc-04 two-step helper",
        "say": "Say the two steps in order before the child starts"
      },
      {
        "week": 2,
        "read": "Book with flaps",
        "do": "pc-05 sort the sabzi, large objects only",
        "say": "One for you, one for me"
      },
      {
        "week": 3,
        "read": "The same book for the fifth time",
        "do": "pc-06 up, down, in, out",
        "say": "Where is the ball?"
      },
      {
        "week": 4,
        "read": "Book about a routine (bath, sleep, food)",
        "do": "pc-07 again and again",
        "say": "What comes next?"
      }
    ]
  },
  {
    "id": "2-4y",
    "weeks": [
      {
        "week": 1,
        "read": "Ten minutes, same time daily",
        "do": "pc-08 clap pattern, you continue",
        "say": "Say the pattern rule out loud"
      },
      {
        "week": 2,
        "read": "Ask what happens next before turning the page",
        "do": "pc-09 dress the doll, in order",
        "say": "What went wrong here?"
      },
      {
        "week": 3,
        "read": "Book about feelings",
        "do": "pc-10 jungle sorting",
        "say": "Can the same animal be in two groups?"
      },
      {
        "week": 4,
        "read": "Let the child 'read' a known book from memory",
        "do": "pc-11 you are the robot",
        "say": "Two steps forward, turn right"
      }
    ]
  },
  {
    "id": "4-6y",
    "weeks": [
      {
        "week": 1,
        "read": "Fifteen minutes plus talk",
        "do": "pc-14 lay the table, broken down",
        "say": "What are all the jobs in this?"
      },
      {
        "week": 2,
        "read": "Rhyme and syllable clapping in your language",
        "do": "pc-15 postman's PIN code",
        "say": "Is there a faster way to sort?"
      },
      {
        "week": 3,
        "read": "Child tells the story from the pictures",
        "do": "pc-16 repeat it, then loop it",
        "say": "Do it five times: that is one line, not five"
      },
      {
        "week": 4,
        "read": "Fifteen minutes, child chooses",
        "do": "pc-17 map of your own street",
        "say": "What did you leave out of your map?"
      }
    ]
  },
  {
    "id": "6-8y",
    "weeks": [
      {
        "week": 1,
        "read": "Twenty minutes, still read aloud to them",
        "do": "pc-18 find my bug",
        "say": "Which one instruction caused this?"
      },
      {
        "week": 2,
        "read": "Easy book at their level, read to you",
        "do": "pc-19 story in the right order",
        "say": "What if that had not happened?"
      },
      {
        "week": 3,
        "read": "Free choice, comics allowed",
        "do": "pc-15 postman's PIN code again, bigger set",
        "say": "How would you find one letter fast?"
      },
      {
        "week": 4,
        "read": "Twenty minutes",
        "do": "pc-14 lay the table, now write the steps as slips",
        "say": "Could someone else follow your list?"
      }
    ]
  },
  {
    "id": "8-10y",
    "weeks": [
      {
        "week": 1,
        "read": "Twenty to thirty minutes, their choice",
        "do": "Scratch: make a character move and speak",
        "say": "What do you want it to do next?"
      },
      {
        "week": 2,
        "read": "Non-fiction or a magazine",
        "do": "Scratch: add a repeat block",
        "say": "Which part repeats?"
      },
      {
        "week": 3,
        "read": "Twenty minutes",
        "do": "Scratch: find and fix one bug in last week's project",
        "say": "What did you expect, and what happened?"
      },
      {
        "week": 4,
        "read": "Read the same book and talk about it",
        "do": "Market maths: total, change, discount, real money",
        "say": "How did you work that out?"
      }
    ]
  }
];

export const learningSourceCount = 34;
