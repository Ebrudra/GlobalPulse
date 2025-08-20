import { Link } from "wouter";
import { Article, Category } from "@shared/schema";
import { useLanguage } from "@/hooks/use-language";
import { getTranslation, t } from "@/lib/i18n";

interface ArticleCardProps {
  article: Article;
  category?: Category;
  featured?: boolean;
  className?: string;
}

export function ArticleCard({ article, category, featured = false, className = '' }: ArticleCardProps) {
  const { language } = useLanguage();

  const cardClasses = featured 
    ? "md:col-span-2 lg:col-span-1 group cursor-pointer"
    : "group cursor-pointer";

  const imageClasses = featured
    ? "w-full h-64 object-cover group-hover:scale-105 transition-transform duration-500"
    : "w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500";

  const titleClasses = featured
    ? "text-xl font-bold text-brand-primary mb-3 group-hover:text-brand-accent transition-colors leading-tight"
    : "text-lg font-semibold text-brand-primary mb-2 group-hover:text-brand-accent transition-colors";

  return (
    <article className={`${cardClasses} ${className}`}>
      <Link href={`/${language}/article/${article.slug}`}>
        <a className="block">
          <div className={`relative overflow-hidden ${featured ? 'rounded-2xl mb-6' : 'rounded-xl mb-4'}`}>
            <img 
              src={article.featuredImage} 
              alt={getTranslation(article.title, language)}
              className={imageClasses}
            />
            {category && (
              <div className="absolute top-3 left-3">
                <span className="bg-white/90 text-brand-primary text-xs font-medium px-2.5 py-1 rounded-full backdrop-blur">
                  {getTranslation(category.name, language)}
                </span>
              </div>
            )}
            {article.featured && (
              <div className="absolute top-3 right-3">
                <span className="bg-red-100 text-red-800 text-xs font-medium px-2.5 py-0.5 rounded-full">
                  {t('featured', language)}
                </span>
              </div>
            )}
          </div>
          
          <h4 className={titleClasses}>
            {getTranslation(article.title, language)}
          </h4>
          
          {featured && (
            <p className="text-brand-secondary mb-4 line-clamp-3">
              {getTranslation(article.excerpt, language)}
            </p>
          )}
          
          {!featured && (
            <p className="text-brand-secondary text-sm mb-3 line-clamp-2">
              {getTranslation(article.excerpt, language)}
            </p>
          )}
          
          <div className={`flex items-center justify-between ${featured ? 'text-sm' : 'text-xs'} text-brand-secondary`}>
            <span>{getTranslation(article.author, language)}</span>
            <span>{article.readTime} {t('minRead', language)}</span>
          </div>
        </a>
      </Link>
    </article>
  );
}
