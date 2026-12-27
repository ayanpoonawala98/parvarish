// The IAP-ACVIP 2025 routine immunisation timetable, one row per age, taken
// from Table 2 of the published schedule (Indian Pediatrics, 2025 ACVIP
// recommendations). The comment column is kept because it carries the
// conditions that matter: the 24-hour hepatitis B window, the 6-10-14 week IPV
// spacing, the two-dose rotavirus exception. Nothing here is our own advice.

export interface VaccineRow {
  id: string;
  /** Age as the schedule prints it. */
  age: string;
  /** The same age in Hindi, the way the rest of the site labels things. */
  hi: string;
  /** What is due at this age. */
  vaccines: string;
  /** The schedule's own comment for this row, where it has one. */
  note?: string;
}

export const vaccineRows: VaccineRow[] = [
  {
    id: 'birth',
    age: 'At birth',
    hi: 'Janm par',
    vaccines: 'BCG, OPV, Hepatitis B-1 (birth dose)',
    note: 'BCG before discharge. OPV as soon as possible after birth. Hepatitis B within 24 hours of birth.',
  },
  {
    id: '6w',
    age: '6 weeks',
    hi: '6 hafte',
    vaccines: 'DTwP or DTaP-1, IPV-1, Hib-1, Hepatitis B-2, Rotavirus-1, PCV-1',
    note: 'IPV at 6, 10 and 14 weeks is the recommended spacing. If a hexavalent combination is unaffordable, the schedule tells the paediatrician to send the infant to a government facility for primary immunisation under the Universal Immunisation Programme.',
  },
  {
    id: '10w',
    age: '10 weeks',
    hi: '10 hafte',
    vaccines: 'DTwP or DTaP-2, IPV-2, Hib-2, Hepatitis B-3, Rotavirus-2, PCV-2',
    note: 'Rotavirus: RV1 is a two-dose vaccine; every other brand is three doses.',
  },
  {
    id: '14w',
    age: '14 weeks',
    hi: '14 hafte',
    vaccines: 'DTwP or DTaP-3, IPV-3, Hib-3, Hepatitis B-4, Rotavirus-3, PCV-3',
    note: 'A fourth hepatitis B dose is safe and is permitted as part of a combination vaccine.',
  },
  {
    id: '6m',
    age: '6 months',
    hi: '6 mahine',
    vaccines: 'Influenza-1',
    note: 'Started after 6 months, two doses four weeks apart, usually before the monsoon. Then every year until 5 years of age, and longer for children at high risk.',
  },
  {
    id: '7m',
    age: '7 months',
    hi: '7 mahine',
    vaccines: 'Influenza-2',
    note: 'The second influenza dose, four weeks after the first, and then yearly until 5 years.',
  },
  {
    id: '6-9m',
    age: '6 to 9 months',
    hi: '6–9 mahine',
    vaccines: 'Typhoid conjugate vaccine',
    note: 'The schedule does not recommend a booster dose of typhoid conjugate vaccine.',
  },
  {
    id: '9m',
    age: '9 months',
    hi: '9 mahine',
    vaccines: 'MMR-1',
  },
  {
    id: '12m',
    age: '12 months',
    hi: '12 mahine',
    vaccines: 'Hepatitis A',
    note: 'A single dose if it is the live attenuated vaccine. The inactivated hepatitis A vaccine needs two doses, which is why a second appears at 18 to 19 months.',
  },
  {
    id: '15m',
    age: '15 months',
    hi: '15 mahine',
    vaccines: 'MMR-2, Varicella-1, PCV booster',
  },
  {
    id: '16-18m',
    age: '16 to 18 months',
    hi: '16–18 mahine',
    vaccines: 'DTwP or DTaP first booster, Hib first booster, IPV first booster',
  },
  {
    id: '18-19m',
    age: '18 to 19 months',
    hi: '18–19 mahine',
    vaccines: 'Hepatitis A-2, Varicella-2',
    note: 'The second hepatitis A dose is only for the inactivated vaccine. The second varicella dose is given 3 to 6 months after the first.',
  },
  {
    id: '4-6y',
    age: '4 to 6 years',
    hi: '4–6 saal',
    vaccines: 'DTwP or DTaP second booster, IPV second booster, MMR-3',
  },
  {
    id: '9-15y',
    age: '9 to under 15 years',
    hi: '9–15 saal',
    vaccines: 'HPV',
    note: 'Immunocompetent girls: a single dose. Boys: two doses, at 0 and 6 months.',
  },
  {
    id: '10y',
    age: '10 years',
    hi: '10 saal',
    vaccines: 'Tdap',
    note: 'Tdap is given at 10 to 12 years even if it was already given earlier by mistake as the second DPT booster. Tdap should not be used as the 4 to 6 year booster; if Tdap is unavailable or unaffordable, Td can be used instead.',
  },
  {
    id: '15-18y',
    age: '15 to 18 years',
    hi: '15–18 saal',
    vaccines: 'HPV',
    note: 'From 15 years onward, and at any age in immunocompromised children, HPV is a three-dose schedule at 0, 2 and 6 months.',
  },
  {
    id: '16-18y',
    age: '16 to 18 years',
    hi: '16–18 saal',
    vaccines: 'Td or Tdap',
  },
];

// Conditions that apply around the schedule rather than to one row, each
// quoted from the schedule's own footnotes.
export const vaccineRules: string[] = [
  'The hepatitis B birth dose is due within 24 hours of birth. If it is missed, it can be given at the first contact with a health facility.',
  'Stable preterm and low birth weight babies get a birth dose and then three more doses with pentavalent or hexavalent combination vaccines.',
  'IPV is recommended at 6, 10 and 14 weeks, not on a different spacing.',
  'Influenza starts after 6 months, two doses four weeks apart, then yearly until 5 years of age; for children at high risk of influenza complications it continues to 18 years and beyond.',
  'Low-grade fever and pain at the injection site are common after vaccination.',
];
