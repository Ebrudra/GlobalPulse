type Language = 'en' | 'ar';

interface TranslationContent {
  en: string;
  ar: string;
}

// Common translations used throughout the app
export const translations = {
  // Navigation
  home: { en: "Home", ar: "الرئيسية" },
  categories: { en: "Categories", ar: "التصنيفات" },
  tools: { en: "Tools", ar: "الأدوات" },
  about: { en: "About", ar: "حول" },
  
  // Common UI elements
  featured: { en: "FEATURED", ar: "مميز" },
  articles: { en: "articles", ar: "مقالات" },
  article: { en: "article", ar: "مقال" },
  advertisement: { en: "Advertisement", ar: "إعلان" },
  search: { en: "Search", ar: "بحث" },
  menu: { en: "Menu", ar: "القائمة" },
  loading: { en: "Loading...", ar: "جاري التحميل..." },
  
  // Article elements
  readMore: { en: "Read More", ar: "اقرأ المزيد" },
  readArticle: { en: "Read Article", ar: "اقرأ المقال" },
  shareArticle: { en: "Share Article", ar: "شارك المقال" },
  relatedArticles: { en: "Related Articles", ar: "مقالات ذات صلة" },
  publishedOn: { en: "Published on", ar: "نشر في" },
  by: { en: "by", ar: "بواسطة" },
  minRead: { en: "min read", ar: "دقيقة قراءة" },
  
  // 404 Page
  pageNotFound: { en: "404 Page Not Found", ar: "404 الصفحة غير موجودة" },
  pageNotFoundDesc: { en: "The page you are looking for could not be found.", ar: "لا يمكن العثور على الصفحة التي تبحث عنها." },
  goHome: { en: "Go Home", ar: "العودة للرئيسية" },
  
  // Article not found
  articleNotFound: { en: "Article Not Found", ar: "المقال غير موجود" },
  articleNotFoundDesc: { en: "The article you are looking for could not be found.", ar: "لا يمكن العثور على المقال الذي تبحث عنه." },
  
  // Social Media
  shareOn: { en: "Share on", ar: "شارك على" },
  facebook: { en: "Facebook", ar: "فيسبوك" },
  twitter: { en: "Twitter", ar: "تويتر" },
  linkedin: { en: "LinkedIn", ar: "لينكد إن" },
  copyLink: { en: "Copy Link", ar: "نسخ الرابط" },
  linkCopied: { en: "Link copied!", ar: "تم نسخ الرابط!" },
  
  // Footer
  quickLinks: { en: "Quick Links", ar: "روابط سريعة" },
  followUs: { en: "Follow Us", ar: "تابعنا" },
  newsletter: { en: "Newsletter", ar: "النشرة الإخبارية" },
  subscribe: { en: "Subscribe", ar: "اشترك" },
  enterEmail: { en: "Enter your email", ar: "أدخل بريدك الإلكتروني" },
  allRightsReserved: { en: "All rights reserved", ar: "جميع الحقوق محفوظة" },
  
  // Tools
  toolsTitle: { en: "Utility Tools", ar: "الأدوات المساعدة" },
  toolsDesc: { en: "Enhance your productivity with our collection of useful tools.", ar: "عزز إنتاجيتك مع مجموعة أدواتنا المفيدة." },
  useThisTool: { en: "Use This Tool", ar: "استخدم هذه الأداة" },
  
  // Categories
  exploreCategories: { en: "Explore Categories", ar: "استكشف التصنيفات" },
  allCategories: { en: "All Categories", ar: "جميع التصنيفات" },
  latestIn: { en: "Latest in", ar: "الأحدث في" },
};

export const getTranslation = (content: TranslationContent | string, language: Language): string => {
  if (typeof content === 'string') {
    return content;
  }
  return content[language] || content.en;
};

// Helper function to get common translations
export const t = (key: keyof typeof translations, language: Language): string => {
  return getTranslation(translations[key], language);
};

export const isRTL = (language: Language): boolean => {
  return language === 'ar';
};

export const getLanguageDirection = (language: Language): 'ltr' | 'rtl' => {
  return isRTL(language) ? 'rtl' : 'ltr';
};
