import { useLanguage } from "@/hooks/use-language";
import { t } from "@/lib/i18n";

interface AdSlotProps {
  size: 'leaderboard' | 'banner' | 'square';
  className?: string;
}

const adDimensions = {
  leaderboard: 'h-20',
  banner: 'h-24',
  square: 'h-64 w-64',
};

export function AdSlot({ size, className = '' }: AdSlotProps) {
  const { language } = useLanguage();
  
  const adContent = {
    leaderboard: {
      title: language === 'ar' ? 'مساحة إعلانية مميزة' : 'Premium Ad Space',
      subtitle: language === 'ar' ? 'اتصل بنا لوضع إعلانك هنا' : 'Contact us to place your ad here',
      dimensions: 'w-full h-20'
    },
    banner: {
      title: language === 'ar' ? 'أعلن معنا' : 'Advertise Here',
      subtitle: language === 'ar' ? 'وصل إلى جمهور عالمي' : 'Reach a global audience',
      dimensions: 'w-full h-24'
    },
    square: {
      title: language === 'ar' ? 'مساحة إعلانية' : 'Ad Space Available',
      subtitle: language === 'ar' ? 'احجز مكانك اليوم' : 'Book your spot today',
      dimensions: 'h-64 w-64'
    }
  };

  const current = adContent[size];
  
  return (
    <div className={`relative bg-gradient-to-br from-blue-50 to-indigo-100 border-2 border-dashed border-blue-300 rounded-lg flex flex-col items-center justify-center text-center p-4 hover:from-blue-100 hover:to-indigo-200 transition-all duration-300 cursor-pointer group ${current.dimensions} ${className}`}>
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="w-full h-full bg-gradient-to-r from-transparent via-blue-200 to-transparent transform rotate-45"></div>
      </div>
      
      {/* Content */}
      <div className="relative z-10">
        <div className="bg-blue-500 text-white px-3 py-1 rounded-full text-xs font-medium mb-2 group-hover:bg-blue-600 transition-colors">
          {language === 'ar' ? 'إعلان' : 'AD'}
        </div>
        
        <h3 className={`font-bold text-blue-700 mb-1 group-hover:text-blue-800 ${size === 'leaderboard' ? 'text-sm' : size === 'banner' ? 'text-base' : 'text-lg'}`}>
          {current.title}
        </h3>
        
        <p className={`text-blue-600 group-hover:text-blue-700 ${size === 'leaderboard' ? 'text-xs' : size === 'banner' ? 'text-sm' : 'text-sm'}`}>
          {current.subtitle}
        </p>
        
        {size === 'square' && (
          <div className="mt-3 px-4 py-2 bg-blue-500 text-white rounded-lg text-sm font-medium group-hover:bg-blue-600 transition-colors">
            {language === 'ar' ? 'ابدأ الآن' : 'Get Started'}
          </div>
        )}
      </div>
      
      {/* Decorative elements */}
      <div className="absolute top-2 right-2 w-3 h-3 bg-blue-300 rounded-full opacity-50"></div>
      <div className="absolute bottom-2 left-2 w-2 h-2 bg-indigo-300 rounded-full opacity-50"></div>
    </div>
  );
}
