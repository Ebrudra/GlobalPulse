type Language = 'en' | 'ar';

interface TranslationContent {
  en: string;
  ar: string;
}

export const getTranslation = (content: TranslationContent, language: Language): string => {
  return content[language] || content.en;
};

export const isRTL = (language: Language): boolean => {
  return language === 'ar';
};

export const getLanguageDirection = (language: Language): 'ltr' | 'rtl' => {
  return isRTL(language) ? 'rtl' : 'ltr';
};
