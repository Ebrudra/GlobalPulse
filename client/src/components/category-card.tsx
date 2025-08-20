import { Link } from "wouter";
import { Category } from "@shared/schema";
import { useLanguage } from "@/hooks/use-language";
import { getTranslation, t } from "@/lib/i18n";

interface CategoryCardProps {
  category: Category;
}

const colorClasses = {
  blue: 'bg-blue-100 text-blue-600 group-hover:bg-brand-accent group-hover:text-white',
  green: 'bg-green-100 text-green-600 group-hover:bg-brand-accent group-hover:text-white',
  purple: 'bg-purple-100 text-purple-600 group-hover:bg-brand-accent group-hover:text-white',
  orange: 'bg-orange-100 text-orange-600 group-hover:bg-brand-accent group-hover:text-white',
  indigo: 'bg-indigo-100 text-indigo-600 group-hover:bg-brand-accent group-hover:text-white',
  red: 'bg-red-100 text-red-600 group-hover:bg-brand-accent group-hover:text-white',
};

export function CategoryCard({ category }: CategoryCardProps) {
  const { language } = useLanguage();
  
  return (
    <Link href={`/${language}/category/${category.slug}`}>
      <a className="group bg-white rounded-xl p-6 text-center hover:shadow-lg transition-all duration-300 hover:-translate-y-1 block">
        <div className={`w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4 transition-colors ${colorClasses[category.color as keyof typeof colorClasses] || colorClasses.blue}`}>
          <i className={`${category.icon} group-hover:text-white`}></i>
        </div>
        <h4 className="font-semibold text-brand-primary mb-1">
          {getTranslation(category.name, language)}
        </h4>
        <p className="text-xs text-brand-secondary">
          {category.articleCount} {t('articles', language)}
        </p>
      </a>
    </Link>
  );
}
