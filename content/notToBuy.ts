// Things parents are commonly sold that are either unsafe or do not do what the
// packaging promises. Each entry names what to buy instead.

export interface NotToBuy {
  id: string;
  item: string;
  why: string;
  instead: string;
  /** 'sourced' where a guideline supports the warning, 'judgment' where it does not. */
  basis: 'sourced' | 'judgment';
  sources: string[];
}

export const notToBuy: NotToBuy[] = [
  {
    id: 'ntb-pillow',
    item: 'Pillows, cot bumpers and soft bedding for a baby under 1',
    why: 'Safe sleep guidance is to keep the sleep space clear: a firm flat surface, on the back, with no pillow, no loose blanket, no bumper and no soft toy. Soft bedding is a suffocation risk for a baby who cannot yet roll or push things away.',
    instead: 'A firm mattress with a fitted sheet, and a baby sleeping bag or a light layer tucked in at the chest level.',
    basis: 'sourced',
    sources: ['aap-safesleep'],
  },
  {
    id: 'ntb-pvc-toys',
    item: 'Cheap soft plastic (PVC) toys that a baby mouths',
    why: 'The Indian Academy of Pediatrics warns that toys made of polyvinyl chloride can expose a child to lead and cadmium, especially when the child mouths them.',
    instead: 'Wood, food-grade silicone or fabric toys with the ISI mark and a BIS licence number printed on the pack.',
    basis: 'sourced',
    sources: ['iap-toys', 'bis-toys-qco'],
  },
  {
    id: 'ntb-small-parts',
    item: 'Toys with small parts for a child under 3',
    why: 'Under 3 years, toys should have big parts to avoid choking. Marbles, beads and button batteries are the classic airway hazards.',
    instead: 'Chunky wooden pieces and large-piece puzzles until the child stops mouthing everything. Test any part against a toilet roll tube: if it fits inside, it is too small.',
    basis: 'sourced',
    sources: ['iap-toys', 'nhs-choking'],
  },
  {
    id: 'ntb-screen-toy',
    item: 'Screen-based "educational" toys for a child under 2',
    why: 'The Indian Academy of Pediatrics recommends no screen exposure at all below 2 years, and the WHO guidance for under-5s sets limits rather than targets. A talking tablet does not replace a person talking.',
    instead: 'A board book and ten minutes of your attention. Children learn by doing, not by watching, as the IAP toy guidance puts it.',
    basis: 'sourced',
    sources: ['iap-screen', 'who-u5-activity', 'iap-toys'],
  },
  {
    id: 'ntb-fancy-toys',
    item: 'Expensive single-purpose toys and early "coaching" classes',
    why: 'The IAP guidance is blunt: anything can be a toy, from paper to a bottle of water, and you do not need expensive fancy toys. Directed classes for a 2-year-old mostly serve the parent\'s anxiety.',
    instead: 'Open-ended material (blocks, dough, boxes, water, paper) and unstructured play time. Sports and classes can wait until the child asks.',
    basis: 'sourced',
    sources: ['iap-toys'],
  },
  {
    id: 'ntb-baby-walker',
    item: 'Baby walkers (the seated kind with wheels)',
    why: 'Judgment call, stated plainly: a seated walker does not teach walking sooner and it lets a baby move faster than they can control, which is how stairs and hot utensils get reached. We did not verify a specific Indian guideline for this entry, so treat it as our recommendation, not a citation.',
    instead: 'Floor time, bare feet on a safe surface, and furniture to cruise along.',
    basis: 'judgment',
    sources: [],
  },
  {
    id: 'ntb-teething-necklace',
    item: 'Amber teething necklaces and beaded jewellery for babies',
    why: 'Judgment call: there is no reliable evidence that amber eases teething, and any beaded necklace is a strangulation and choking risk. NHS teething guidance points to teething rings and massage instead.',
    instead: 'A chilled (not frozen) teething ring, a clean cold spoon, or a finger massage on the gums.',
    basis: 'judgment',
    sources: ['nhs-teething'],
  },
  {
    id: 'ntb-flashcards',
    item: 'Flashcards and "word apps" as a substitute for books and talk',
    why: 'Judgment call: a card shows a word, while a book gives a child a person talking about a picture, which is what builds language. The AAP literacy guidance is about shared reading, not card drills.',
    instead: 'Two board books and a daily ten minutes of reading together.',
    basis: 'judgment',
    sources: ['aap-literacy'],
  },
  {
    id: 'ntb-tablet-toddler',
    item: 'A personal tablet for a 3 or 4 year old',
    why: 'The IAP limit for 2 to 4 years is a maximum of one hour a day of supervised screen time, and a personal device makes supervision and limits much harder to hold.',
    instead: 'A shared screen in a shared room, with a timer and content chosen in advance.',
    basis: 'sourced',
    sources: ['iap-screen'],
  },
  {
    id: 'ntb-skill-drills',
    item: 'Writing and maths workbooks before age 5',
    why: 'Judgment call: the skills a 4-year-old needs for school are language, attention and hand control, and those come from play, talking and drawing. Formal workbooks at 4 mostly produce a child who avoids writing.',
    instead: 'Crayons, dough, sand, counting real objects and being read to.',
    basis: 'judgment',
    sources: ['aap-literacy', 'nipun-bharat'],
  },
];
