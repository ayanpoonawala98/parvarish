// First foods, in the visual language: when to start, the four things never to
// give, and what happens to milk. Every rule here is the NHS weaning guidance,
// fetched rather than remembered, with the WHO recommendation alongside it.

import { SourceRefs } from '../../components/SourceRefs';
import { Art, type ArtName } from '../../components/art';
import { VGroup, type VEntry } from '../../components/visual/VGroup';
import '../../components/visual.css';

export const metadata = {
  title: 'First foods: when to start, and what never to give',
  description:
    'Starting solid foods at around 6 months: what stays the same (milk), what never goes in a spoon (salt, honey, whole nuts, soft mould-ripened cheese) and why, from the NHS weaning guidance and WHO.',
};

const rules: {
  id: string;
  hi: string;
  en: string;
  art: ArtName;
  line: string;
  rows: string[];
  sources: string[];
}[] = [
  {
    id: 'salt',
    hi: 'Namak',
    en: 'Salt',
    art: 'spoon',
    line: 'No salt goes into a baby’s food, and no stock cube either.',
    rows: [
      'Babies should not eat much salt: it is not good for their kidneys.',
      'Do not add salt to your baby’s food or to the cooking water, and do not use stock cubes or gravy, which are often high in salt.',
      'This matters when you cook for the whole family and plan to give the baby the same food.',
      'Keep salty foods away: bacon, sausages, chips with added salt, crackers, crisps, ready meals and takeaways.',
    ],
    sources: ['nhs-foods-avoid'],
  },
  {
    id: 'sugar',
    hi: 'Cheeni aur shahad',
    en: 'Sugar and honey',
    art: 'sun',
    line: 'No honey before the first birthday, and no sweetened drinks at all.',
    rows: [
      'Honey can carry bacteria that produce toxins in a baby’s intestines and cause infant botulism, which is a very serious illness. Do not give honey until the child is over 1 year old.',
      'Your baby does not need sugar or sweeteners. For children 4 years or younger, avoid food and drink with sweeteners or sugar, including the natural sugar in honey, syrup, fruit juice and smoothies.',
      'Whole fruit is fine; fruit juice is not the same thing.',
      'Avoiding sugary snacks and drinks also helps prevent tooth decay.',
    ],
    sources: ['nhs-foods-avoid'],
  },
  {
    id: 'nuts',
    hi: 'Mevae',
    en: 'Nuts and peanuts',
    art: 'dice',
    line: 'Nuts are crushed, ground or spread, never whole, until five.',
    rows: [
      'Whole nuts should not be given to children under 5 years old, because they can choke on them.',
      'Nuts can be given from the time weaning starts, usually around 6 months, as long as they are crushed or ground and added to food.',
      'Nut butter is fine spread on something like toast. Do not give nut butter on its own, because a child could choke on it.',
      'If there is a history of food allergies or other allergies in the family, talk to your doctor or health visitor before introducing any type of nut.',
    ],
    sources: ['nhs-foods-avoid'],
  },
  {
    id: 'cheese',
    hi: 'Cheese',
    en: 'Which cheese is safe',
    art: 'blocks',
    line: 'Pasteurised full-fat cheese is fine; soft mould-ripened cheese is not.',
    rows: [
      'Babies can eat pasteurised full-fat cheese from 6 months, including hard cheese such as mild cheddar, cottage cheese and cream cheese.',
      'Do not give mould-ripened soft cheeses such as brie or camembert, ripened goats’ milk cheese, or soft blue-veined cheese such as roquefort: there is a higher risk that they carry listeria.',
      'Many cheeses are made from unpasteurised milk, and those are better avoided for the same reason. Check the label for pasteurised milk.',
      'Cooked in a recipe they are safer, because cooking kills listeria.',
    ],
    sources: ['nhs-foods-avoid'],
  },
];

export default function FirstFoodsPage() {
  const entries: VEntry[] = rules.map((r) => ({
    key: r.id,
    face: (
      <>
        <span className="v-art">
          <Art name={r.art} size={28} />
        </span>
        <span className="v-label">
          <strong>{r.hi}</strong>
          <span className="v-en">{r.en}</span>
        </span>
        <span className="v-line">{r.line}</span>
      </>
    ),
    body: (
      <>
        <ul className="v-list" style={{ margin: '0 0 0.7rem', paddingLeft: '1.1rem' }}>
          {r.rows.map((t) => (
            <li key={t} style={{ marginBottom: '0.45rem' }}>
              {t}
            </li>
          ))}
        </ul>
        <SourceRefs ids={r.sources} heading="Sources" collapsed />
      </>
    ),
  }));

  return (
    <div className="wrap visual">
      <header className="v-head">
        <span className="v-head-art" aria-hidden="true">
          <Art name="spoon" size={52} />
        </span>
        <h1>Pehla khana</h1>
        <p className="v-sub">
          Around six months, milk stops being enough on its own and solid food starts. This page is the
          three things a parent needs at that moment: when to start, what never to put on the spoon, and
          what happens to the milk. Every line is the NHS weaning guidance or WHO, cited under the block it
          belongs to. It is not a substitute for your doctor.
        </p>
      </header>

      <section className="v-block">
        <h2>
          Kab shuru
          <span className="v-h2en">When to start, and what stays the same</span>
        </h2>
        <ul className="v-marks v-marks-yes" style={{ margin: '0 0 0.8rem' }}>
          <li>
            <span className="m" aria-hidden="true">
              ✓
            </span>
            <span>
              <strong>Milk only for the first 6 months.</strong> Breast milk is the only food or drink a
              baby needs in that time. WHO recommends exclusive breastfeeding for 6 months, complementary
              foods from 6 months, and breastfeeding up to 2 years or beyond.
            </span>
          </li>
          <li>
            <span className="m" aria-hidden="true">
              ✓
            </span>
            <span>
              <strong>Solid foods start at around 6 months</strong>, alongside the usual breast milk or
              first infant formula, and the diet gets more varied from there.
            </span>
          </li>
          <li>
            <span className="m" aria-hidden="true">
              ✓
            </span>
            <span>
              <strong>Milk does not stop.</strong> Keep breastfeeding or giving first infant formula until
              at least 1 year. As solids go up, the milk a baby wants goes down, and once they are eating
              plenty several times a day they may drop a milk feed.
            </span>
          </li>
          <li>
            <span className="m" aria-hidden="true">
              ✓
            </span>
            <span>
              <strong>An open cup from around 6 months</strong>, with sips of water at meals. A free-flow
              cup without a valve teaches sipping and is better for teeth. Once the child is 1, feeding from
              a bottle should be discouraged, and nothing but breast milk, formula or water goes in one.
            </span>
          </li>
        </ul>
        <SourceRefs ids={['nhs-weaning', 'who-iycf', 'nhs-drinks-cups']} heading="Sources" collapsed />
      </section>

      <section className="v-block">
        <h2>
          Chaar cheezein jo nahi
          <span className="v-h2en">What never goes on the spoon</span>
        </h2>
        <VGroup entries={entries} />
      </section>

      <section className="v-block">
        <h2>
          Yeh page kya nahi hai
          <span className="v-h2en">What this page is not</span>
        </h2>
        <div className="v-quiet">
          <p style={{ margin: 0 }}>
            It is not a meal plan and it gives no quantities, because how much a baby eats is not something
            a page can decide for your child. It is not a guide to allergies: if there is allergy in the
            family, the NHS advice is to speak to your doctor or health visitor before introducing nuts,
            and a child who has a reaction needs a doctor rather than a web page. It does not replace your
            paediatrician, your health visitor or your anganwadi worker, and it says nothing about formula
            brands or commercial baby foods.
          </p>
        </div>
      </section>
    </div>
  );
}
