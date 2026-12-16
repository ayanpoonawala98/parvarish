// Interface strings only. The long-form answers stay in English, and the page
// says so, because machine-translating a milestone or a fever rule badly is
// worse than leaving it in English.

export type Lang = 'en' | 'hi';

export const LANG_KEY = 'parvarish.lang.v1';

type Dict = Record<string, { en: string; hi: string }>;

export const dict: Dict = {
  today: { en: 'Today', hi: 'आज' },
  ages: { en: 'Ages', hi: 'उम्र' },
  mind: { en: 'Mind', hi: 'मन' },
  play: { en: 'Play', hi: 'खेल' },
  learn: { en: 'Learn', hi: 'सीखना' },
  questions: { en: 'Questions', hi: 'सवाल' },
  ask: { en: 'Ask', hi: 'पूछें' },
  tools: { en: 'Tools', hi: 'औज़ार' },
  saved: { en: 'Saved', hi: 'सहेजा' },
  more: { en: 'More', hi: 'और' },
  menu: { en: 'Menu', hi: 'मेन्यू' },
  close: { en: 'Close', hi: 'बंद करें' },
  textSize: { en: 'Text', hi: 'अक्षर' },
  emergency: { en: 'In an emergency, call 112.', hi: 'आपात स्थिति में 112 पर कॉल करें।' },
  deviceOnly: {
    en: 'Kept in this browser only. Nothing is sent anywhere.',
    hi: 'सिर्फ़ इसी ब्राउज़र में सहेजा जाता है। कहीं नहीं भेजा जाता।',
  },
  notDoctor: {
    en: 'Sources cited on every answer. Not a substitute for your doctor.',
    hi: 'हर जवाब के साथ स्रोत दिए हैं। यह डॉक्टर की सलाह का विकल्प नहीं है।',
  },
};

export function t(lang: Lang, key: string): string {
  const entry = dict[key];
  if (!entry) return key;
  return lang === 'hi' ? entry.hi : entry.en;
}

export const langNames: Record<Lang, string> = { en: 'English', hi: 'हिंदी' };
