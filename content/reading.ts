import type { ReadingGuide } from './types';

// Reading guidance by band. Grounded in AAP literacy policy (reading aloud from
// infancy), CDC milestones for book behaviour, IAP toy guidance (books from
// 1 year), and ASHA for language.
export const reading: ReadingGuide[] = [
  {
    bandId: '0-12m',
    headline: 'Your voice is the book at this age',
    whenToStart: 'From the first weeks. A newborn will not follow a story, but will settle to a familiar voice and a slow rhythm.',
    howMuch: 'Two or three short sits a day, a minute or two each. Stop when your baby turns away.',
    howTo: [
      'Hold the baby close and read slowly. The warmth is doing most of the work at this age.',
      'Use cloth or board books with one bold picture per page, and let your baby pat, mouth and grab them.',
      'Name what is in the picture and wait. By 9 months most babies look when you name something familiar.',
      'Sing and repeat the same few rhymes. Repetition is how sound patterns get stored.',
    ],
    whatToRead: [
      { title: 'Black and white or high contrast board books', why: 'Newborn eyes pick up strong contrast before fine detail.' },
      { title: 'Cloth books with crinkle pages', why: 'They survive being mouthed and grabbed, which is the point at this age.' },
      { title: 'Rhyme and song board books', why: 'Rhythm and repetition build the sound system before words.' },
    ],
    pitfalls: [
      'Do not wait for your child to "understand" before reading. Understanding comes from being read to.',
      'Do not turn reading into a test ("where is the cat?") before about 9 months. Just name things.',
    ],
    sources: ['aap-literacy', 'cdc-milestones', 'asha-milestones'],
  },
  {
    bandId: '1-2y',
    headline: 'Short, sturdy, and chosen by the child',
    whenToStart: 'Already going, if you started in the first year. If not, start today. This is not a race.',
    howMuch: 'Five to ten minutes at a time, several times a day. Two-year-olds rarely sit for a whole book.',
    howTo: [
      'Let your child turn pages and choose the book, even the same one for the twentieth time.',
      'Point and name. By 18 months most children look at a few pages with you; by 2 they point to things in a book when asked.',
      'Follow the child. If they open to the middle and want to talk about one picture, that is the reading session.',
      'Keep books low and reachable so your child can bring one to you.',
    ],
    whatToRead: [
      { title: 'Board books with flaps and textures', why: 'Hands are part of reading at this age, and flaps give a reason to keep going.' },
      { title: 'One-word and one-picture books', why: 'Naming a picture is exactly the skill a 1-2 year old is practising.' },
      { title: 'Books with familiar routines (bath, sleep, food)', why: 'Your child recognises the routine and can predict what comes next.' },
    ],
    pitfalls: [
      'Do not replace picture books with flashcards or "word apps". A card shows a word; a book shows a person talking about a picture.',
      'Do not worry about ripped pages. Board books exist for this.',
    ],
    sources: ['aap-literacy', 'cdc-milestones', 'iap-toys'],
  },
  {
    bandId: '2-4y',
    headline: 'Story, questions, and the same book again',
    whenToStart: 'Carry on from the toddler years. Between 2 and 4 is when children start to follow an actual story from start to end.',
    howMuch: 'Ten to fifteen minutes a day, ideally at the same time each day. Bedtime works because it is already a routine.',
    howTo: [
      'Read the words, then talk about the picture. "Why do you think he is sad?"',
      'Ask what happens next before turning the page. By 4 most children can tell what comes next in a familiar story.',
      'Let your child "read" a book they know from memory. That is a real reading step, not cheating.',
      'Repeat favourites. Repetition builds vocabulary faster than a new book every night.',
    ],
    whatToRead: [
      { title: 'Picture books with a simple problem and solution', why: 'The story shape teaches sequence, which is the base for comprehension.' },
      { title: 'Books about feelings', why: 'Naming feelings in a story gives a child words for their own.' },
      { title: 'Rhyme and repetition books', why: 'Rhyme helps children hear the sounds inside words, which later helps reading and spelling.' },
      { title: 'Books in your home language, or bilingual books', why: 'Reading in the language you are most fluent in gives the richest language, and a second language adds to it rather than replacing it.' },
    ],
    pitfalls: [
      'Do not stop reading picture books once your child starts phonics at school. Being read to is still the main source of vocabulary.',
      'Do not quiz your child at the end of every book. Comprehension grows from conversation, not interrogation.',
    ],
    sources: ['aap-literacy', 'cdc-milestones', 'aap-bilingual', 'ztt-dual-language'],
  },
  {
    bandId: '4-6y',
    headline: 'From listening to letters',
    whenToStart: 'Reading aloud continues daily. Letter and sound interest usually appears between 4 and 5.',
    howMuch: 'Fifteen to twenty minutes a day. Aim for a daily habit rather than a long session.',
    howTo: [
      'Keep reading books above your child\'s reading level aloud, so vocabulary keeps growing while their own decoding is slow.',
      'Point to words occasionally, and run a finger under the text so the child sees that print carries the story.',
      'Play with sounds out loud: what starts with the same sound as "mummy"?',
      'Let your child read the words they can in a shared book, and you read the rest. Do not turn it into a test.',
      'After a story, ask one open question: what would you have done?',
    ],
    whatToRead: [
      { title: 'Picture books with longer text and fewer pictures', why: 'Builds listening stamina for stories without pictures, which school needs.' },
      { title: 'Alphabet and sound books', why: 'Links letter shapes to sounds, which is what early reading runs on.' },
      { title: 'Simple non-fiction (animals, vehicles, space)', why: 'Children this age love facts, and facts give them something to talk about.' },
      { title: 'Books of rhymes and poems', why: 'Rhyme and rhythm make sound patterns obvious, which helps decoding.' },
    ],
    pitfalls: [
      'Do not push decoding before about 5 if your child is not interested. Most children are not ready earlier, and pressure creates a child who avoids books.',
      'Do not swap picture books for graded readers only. Graded readers teach decoding; picture books teach language.',
    ],
    sources: ['aap-literacy', 'cdc-milestones', 'nipun-bharat'],
  },
  {
    bandId: '6-8y',
    headline: 'Learning to read, then reading to learn',
    whenToStart: 'Most children begin formal reading instruction in this band, and India\'s national goal is reading with understanding by the end of Grade 3.',
    howMuch: 'Twenty minutes a day, every day. Child reading to you and you reading to the child both count.',
    howTo: [
      'Take turns: a page each. Shared reading keeps the child going when a page is hard.',
      'Let your child choose. A comic or a cricket book read willingly beats a "good" book read under protest.',
      'Ask one question about what happened, not five. The aim is a child who can retell, not a quiz.',
      'Keep reading harder books aloud at bedtime, so vocabulary keeps growing beyond what the child can decode.',
      'If your child avoids reading, check whether the book is too hard. Avoiding reading is usually a skill gap, not laziness.',
    ],
    whatToRead: [
      { title: 'Short chapter books with pictures', why: 'The bridge from picture books to full text, without losing the child.' },
      { title: 'Comics and graphic novels', why: 'Pictures carry meaning, so a struggling reader can still follow a whole story.' },
      { title: 'Non-fiction at the child\'s reading level', why: 'Facts give a reason to read when stories do not appeal.' },
      { title: 'Books in the child\'s home language', why: 'Reading in a language the child speaks well builds fluency faster than reading only in a weaker school language.' },
    ],
    pitfalls: [
      'Do not use reading as a punishment or a reward chart for everything. It should not feel like homework.',
      'Do not compare reading levels with cousins or classmates. Children vary widely and still end up fine.',
    ],
    sources: ['aap-literacy', 'nipun-bharat', 'aser-2024'],
  },
  {
    bandId: '8-10y',
    headline: 'A reader with their own taste',
    whenToStart: 'Continuing. The work now is keeping the habit alive as screens and schoolwork compete for time.',
    howMuch: 'Twenty to thirty minutes a day. A fixed time (often bedtime) is what keeps it alive.',
    howTo: [
      'Let your child pick their own books, including series you find dull. Volume of reading matters more than quality at this stage.',
      'Talk about what you are reading yourself. Children copy what they see, not what they are told.',
      'Keep a family reading time where everyone reads, screens off.',
      'Use a library if one is reachable. Free choice from a shelf beats a reading list.',
      'Keep reading aloud sometimes, even to a fluent reader. It keeps harder books in reach.',
    ],
    whatToRead: [
      { title: 'Series books', why: 'A familiar world makes the next book easier to start, which keeps the habit going.' },
      { title: 'Biographies of people the child admires', why: 'Identity matters at this age, and a real person\'s story connects reading to ambition.' },
      { title: 'Books about friendships and school', why: 'Matches the social world the child is actually living in.' },
      { title: 'Magazines and non-fiction on a hobby', why: 'Short pieces suit a child who reads for interest, not stamina.' },
    ],
    pitfalls: [
      'Do not ban comics or "easy" books. A child who reads only comics reads more than a child who reads nothing.',
      'Do not make reading a condition for screen time every single day. It turns reading into a toll booth.',
    ],
    sources: ['aap-literacy', 'nipun-bharat', 'aser-2024'],
  },
];
