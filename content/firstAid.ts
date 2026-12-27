// First aid for the five things that most often happen at home, taken from the
// NHS first-aid pages named on each row. The steps keep the NHS wording where
// the detail matters (20 minutes of cool running water, 5 back blows, nothing
// in the mouth during a fit), because a paraphrase is where first aid goes
// wrong. When to get emergency help is the source's own list.

export interface FirstAidStep {
  id: string;
  hi: string;
  en: string;
  /** What it looks like, so a parent knows this is the right tile. */
  looks: string;
  steps: string[];
  donts: string[];
  /** When this needs an ambulance or A&E rather than watching at home. */
  urgent: string;
  sources: string[];
}

export const firstAidSteps: FirstAidStep[] = [
  {
    id: 'choking',
    hi: 'Dam ghutna',
    en: 'Choking',
    looks: 'A child who suddenly cannot breathe, cry or cough, or whose cough is silent.',
    steps: [
      'If your child is coughing loudly, encourage them to keep coughing and stay with them. Do not leave them.',
      'If the cough is silent or they cannot breathe in, shout for help.',
      'If you can see the object in the mouth, try to remove it once. Do not poke blindly or repeatedly with your fingers.',
      'Baby under 1: lay them face down along your thigh or forearm, supporting the head and neck, and give up to 5 sharp back blows between the shoulder blades with the heel of your hand. Check between each blow.',
      'If that does not work and the baby is still conscious, turn them face up along your thighs, head lower than the feet, and give up to 5 sharp chest thrusts with 2 fingers just below the nipple line.',
      'Child over 1: give up to 5 back blows, then up to 5 abdominal thrusts. For thrusts, stand or kneel behind the child, place a clenched fist between the navel and the ribs, grasp it with the other hand and pull sharply inwards and upwards.',
      'Keep alternating the methods until the object comes out. It does not matter which order you use them in.',
    ],
    donts: [
      'Do not put your fingers in the mouth if you cannot see the object.',
      'Do not give abdominal thrusts to a baby under 1.',
      'Do not leave a child alone after a choking episode that needed thrusts, even if they seem fine.',
    ],
    urgent:
      'Call 112 if the child stops breathing, becomes unconscious, or the object does not come out. After any episode that needed back blows, chest thrusts or abdominal thrusts, get the child seen, because thrusts can cause internal injury.',
    sources: ['nhs-choking'],
  },
  {
    id: 'burn',
    hi: 'Jalna',
    en: 'Burn or scald',
    looks: 'Hot water, tea, a hot pan, an iron, a flame, or a live wire.',
    steps: [
      'Hold the burn under cool running water for 20 minutes. Do this as soon as possible, and it still helps up to 3 hours after the burn.',
      'If there is no running water, use cool bottled water or a wet towel.',
      'Remove clothing or jewellery near the area, but do not pull off anything that is stuck to the burn.',
      'When it has cooled, lay cling film over the burn if you have it. Do not wrap it around the limb.',
    ],
    donts: [
      'Do not put cream, oil, butter, toothpaste or ice on a burn.',
      'Do not use plasters or sticky dressings on a burn.',
      'Do not burst any blister.',
    ],
    urgent:
      'Call 112 or go to hospital if the burn is large or deep, is on the face, genitals or bottom, or came from a chemical, electricity or a flame. Do not drive yourself.',
    sources: ['nhs-burns'],
  },
  {
    id: 'poison',
    hi: 'Zeher',
    en: 'Swallowed or touched something harmful',
    looks: 'A medicine strip, a cleaning bottle, kerosene, a plant, a button battery or a magnet.',
    steps: [
      'Treat it as an emergency and get medical help immediately: go to hospital or call 112.',
      'Find the packaging, the container or the medicine and take it with you. It tells the doctor what and how much.',
      'If the child is unconscious and still breathing, put them in the recovery position and keep checking their breathing.',
      'If the child is unresponsive and not breathing, start CPR if you are trained to.',
      'Keep talking to a child who is awake, so you know if they stop responding.',
    ],
    donts: [
      'Do not try to make the child sick. They can choke on the way up.',
      'Do not give anything to eat or drink.',
    ],
    urgent:
      'Call 112 or go straight to hospital for any suspected poisoning, and immediately if the child is unconscious, has stopped breathing, is struggling to breathe, or has a fit. A swallowed button battery or magnet is always an emergency.',
    sources: ['nhs-poisoning'],
  },
  {
    id: 'fit',
    hi: 'Bukhar mein jhatka',
    en: 'Febrile seizure (fit with fever)',
    looks: 'A child with a fever who goes stiff, shakes or jerks, and does not respond. Usually 6 months to 5 years.',
    steps: [
      'Note the time the seizure starts and ends.',
      'Protect the head with your hands or something soft, and move dangerous objects away.',
      'Let the seizure run its course. Most last under 5 minutes.',
      'When it stops, check the breathing, then turn the child onto their side in the recovery position and make sure nothing is in the mouth or throat.',
      'A first seizure always needs to be seen in hospital, even if it stops on its own.',
    ],
    donts: [
      'Do not hold the child down or try to stop the movements.',
      'Do not put anything in the mouth, including a spoon or your fingers.',
      'Do not try to cool the child with cold water or by undressing them.',
    ],
    urgent:
      'Call 112 if it is the first seizure, if it lasts more than 5 minutes, if the jerking is only on one side, if the child is more sleepy than usual for over an hour afterwards, or if there is more than one seizure in 24 hours.',
    sources: ['nhs-febrile-seizure'],
  },
  {
    id: 'cut',
    hi: 'Kata hua',
    en: 'A cut that bleeds a lot',
    looks: 'A fall, glass, a kitchen knife, or a bite.',
    steps: [
      'Wash and dry your hands, and put on disposable gloves if you have them.',
      'Check the wound: if nothing is stuck in it, press firmly on it with a clean folded cloth or a bandage.',
      'If something is stuck in the wound, do not pull it out and do not press on it. Press firmly on either side to bring the edges together.',
      'Raise the injured arm or hand above the head. For a leg, lie the child down and raise it above the level of the heart.',
      'If blood soaks through, put another cloth or bandage on top. Do not take the first one off.',
      'Once bleeding is controlled, keep the dressing on and check the circulation every 10 minutes: press the skin beyond the bandage for 5 seconds and check the colour returns within 2 seconds. If it does not, loosen the bandage slightly.',
    ],
    donts: [
      'Do not give aspirin to a child under 16.',
      'Do not press down on an object stuck in the wound.',
    ],
    urgent:
      'Get the child seen the same day if the wound has soil, pus or body fluids in it, is from a bite, is swollen, red and more painful, is longer than about 5 cm, or the child also has a fever or feels unwell. Heavy bleeding that does not stop with pressure needs an ambulance.',
    sources: ['nhs-cuts'],
  },
];
