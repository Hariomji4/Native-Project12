// i18n.ts
import i18n from "i18next";
import { initReactI18next } from "react-i18next";

const resources = {
  en: {
    translation: {
      welcome: "WELCOME TO KISHAAN HELPER APP!",
      tagline: "MAKING FARMING SIMPLE",
      choose: "Choose language:",
    },
  },
  hi: {
    translation: {
      welcome: "किसान हेल्पर ऐप में आपका स्वागत है!",
      tagline: "खेती को सरल बनाना",
      choose: "भाषा चुनें:",
    },
  },
  sat: {
    translation: {
      welcome: "ᱠᱤᱥᱟᱱ ᱦᱮᱞᱯᱚᱨ ᱮᱯ ᱨᱮ ᱵᱟᱝᱛᱟᱲ ᱦᱩᱭᱮ!",
      tagline: "ᱡᱚᱛᱚ ᱡᱩᱲᱟᱹᱣ ᱮ ᱯᱟᱲᱦᱟᱣ",
      choose: "ᱚᱱᱚᱞ ᱧᱮᱞ:",
    }, // Santali (Ol Chiki script)
  },
  hoc: {
    translation: {
      welcome: "𑣔𑣕𑣖𑣘𑣁 𑣖𑣉𑣜𑣂 𑣏𑣁𑣓 𑣊𑣉 𑣘𑣒𑣕𑣂 𑣌𑣂𑣌!",
      tagline: "𑣖𑣒𑣁𑣕 𑣛𑣂 𑣜𑣂𑣓𑣁𑣞",
      choose: "𑣋𑣈𑣖 𑣕𑣂𑣞𑣖𑣂𑣞:",
    }, // Ho (Warang Citi script)
  },
  nagpuri: {
    translation: {
      welcome: "किसान हेल्पर ऐप में आपन स्वागत बा!",
      tagline: "खेती के आसान बनाव",
      choose: "भाषा चुनु:",
    },
  },
  khortha: {
    translation: {
      welcome: "किसान हेल्पर ऐप में तोहर स्वागत बा!",
      tagline: "खेती के आसान बनावे",
      choose: "भाषा चुन:",
    },
  },
  mundari: {
    translation: {
      welcome: "किसान हेल्पर ऐप रे तुमाक सोरीसाकाना!",
      tagline: "खेती आसान कराक",
      choose: "भाषा बाछा:",
    },
  },
  kurukh: {
    translation: {
      welcome: "किसान हेल्पर ऐप रे तोरेन स्वागत आ!",
      tagline: "खेती आसान करना",
      choose: "भाषा चुन:",
    },
  },
};

i18n.use(initReactI18next).init({
  resources,
  lng: "en",
  fallbackLng: "en",
  interpolation: {
    escapeValue: false,
  },
});

export default i18n;
