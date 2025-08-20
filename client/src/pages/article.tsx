import { useQuery } from "@tanstack/react-query";
import { useRoute } from "wouter";
import { SocialShare } from "@/components/social-share";
import { AdSlot } from "@/components/ad-slot";
import { useLanguage } from "@/hooks/use-language";
import { getTranslation } from "@/lib/i18n";
import { Article, Category } from "@shared/schema";
import { Clock, User, Calendar } from "lucide-react";

export default function ArticlePage() {
  const [, params] = useRoute<{ slug: string }>(`/:lang/article/:slug`);
  const { language } = useLanguage();
  const articleSlug = params?.slug;

  const { data: article, isLoading: articleLoading } = useQuery<Article>({
    queryKey: ["/api/articles", articleSlug],
    enabled: !!articleSlug,
  });

  const { data: category } = useQuery<Category>({
    queryKey: ["/api/categories", article?.categoryId],
    enabled: !!article?.categoryId,
    queryFn: async () => {
      const res = await fetch(`/api/categories/id/${article?.categoryId}`);
      if (!res.ok) {
        throw new Error('Category not found');
      }
      return res.json();
    },
  });

  const { data: relatedArticles = [] } = useQuery<Article[]>({
    queryKey: ["/api/articles", "related", article?.categoryId],
    queryFn: async () => {
      const res = await fetch(`/api/articles?categoryId=${article?.categoryId}&limit=3`);
      const articles = await res.json();
      return articles.filter((a: Article) => a.id !== article?.id);
    },
    enabled: !!article?.categoryId,
  });

  if (articleLoading) {
    return (
      <div className="min-h-screen bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="animate-pulse space-y-4">
            <div className="h-8 bg-gray-200 rounded w-3/4"></div>
            <div className="h-4 bg-gray-200 rounded w-1/2"></div>
            <div className="h-64 bg-gray-200 rounded"></div>
            <div className="space-y-2">
              <div className="h-4 bg-gray-200 rounded"></div>
              <div className="h-4 bg-gray-200 rounded"></div>
              <div className="h-4 bg-gray-200 rounded w-3/4"></div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!article) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">
            Article Not Found
          </h1>
          <p className="text-gray-600">
            The article you are looking for could not be found.
          </p>
        </div>
      </div>
    );
  }

  const currentUrl = typeof window !== 'undefined' ? window.location.href : '';
  const publishedDate = new Date(article.createdAt!).toLocaleDateString(
    language === 'ar' ? 'ar-EG' : 'en-US',
    { year: 'numeric', month: 'long', day: 'numeric' }
  );

  return (
    <div className="min-h-screen bg-white">
      {/* Article Header */}
      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Category Badge */}
        {category && (
          <div className="mb-6">
            <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-brand-accent text-white">
              <i className={`${category.icon} mr-2`}></i>
              {getTranslation(category.name, language)}
            </span>
          </div>
        )}

        {/* Title */}
        <h1 className="text-4xl lg:text-5xl font-bold text-brand-primary mb-6 leading-tight">
          {getTranslation(article.title, language)}
        </h1>

        {/* Meta Information */}
        <div className="flex flex-wrap items-center gap-6 mb-8 text-sm text-brand-secondary">
          <div className="flex items-center">
            <User className="h-4 w-4 mr-2" />
            <span>{getTranslation(article.author, language)}</span>
          </div>
          <div className="flex items-center">
            <Calendar className="h-4 w-4 mr-2" />
            <span>{publishedDate}</span>
          </div>
          <div className="flex items-center">
            <Clock className="h-4 w-4 mr-2" />
            <span>{article.readTime} min read</span>
          </div>
        </div>

        {/* Social Share - Top */}
        <div className="mb-8">
          <SocialShare 
            url={currentUrl}
            title={getTranslation(article.title, language)}
          />
        </div>

        {/* Featured Image */}
        <div className="mb-8">
          <img 
            src={article.featuredImage}
            alt={getTranslation(article.title, language)}
            className="w-full h-96 object-cover rounded-2xl shadow-lg"
          />
        </div>

        {/* Article Content */}
        <div className="prose prose-lg max-w-none">
          <div className="text-lg text-brand-secondary leading-relaxed mb-8">
            {getTranslation(article.excerpt, language)}
          </div>
          
          {/* In-Content Ad after first paragraph */}
          <div className="my-8">
            <AdSlot size="banner" className="w-full" />
          </div>
          
          {/* Article content would be parsed from HTML/Markdown */}
          <div 
            className="text-brand-primary leading-relaxed"
            dangerouslySetInnerHTML={{ 
              __html: getTranslation(article.content, language) 
            }}
          />
          
          {/* Tool embedding area - this would be where tools get embedded */}
          <div className="my-8 p-6 bg-blue-50 rounded-xl border border-blue-200">
            <div className="text-center text-brand-secondary">
              <i className="fas fa-tools text-2xl mb-2 text-brand-accent"></i>
              <p>Interactive tools can be embedded here based on article content</p>
            </div>
          </div>
        </div>

        {/* Social Share - Bottom */}
        <div className="mt-12 pt-8 border-t border-gray-200">
          <h3 className="text-lg font-semibold text-brand-primary mb-4">Share this article</h3>
          <SocialShare 
            url={currentUrl}
            title={getTranslation(article.title, language)}
          />
        </div>
      </article>

      {/* Sidebar with Related Articles */}
      <aside className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-4 gap-8">
            <div className="lg:col-span-1">
              <AdSlot size="banner" className="w-full" />
            </div>
            
            <div className="lg:col-span-3">
              {relatedArticles.length > 0 && (
                <>
                  <h2 className="text-2xl font-bold text-brand-primary mb-8">Related Articles</h2>
                  <div className="grid md:grid-cols-3 gap-6">
                    {relatedArticles.map((relatedArticle) => (
                      <article key={relatedArticle.id} className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                        <img 
                          src={relatedArticle.featuredImage}
                          alt={getTranslation(relatedArticle.title, language)}
                          className="w-full h-40 object-cover"
                        />
                        <div className="p-4">
                          <h3 className="font-semibold text-brand-primary mb-2 line-clamp-2">
                            {getTranslation(relatedArticle.title, language)}
                          </h3>
                          <p className="text-sm text-brand-secondary line-clamp-2 mb-3">
                            {getTranslation(relatedArticle.excerpt, language)}
                          </p>
                          <div className="flex justify-between text-xs text-brand-secondary">
                            <span>{getTranslation(relatedArticle.author, language)}</span>
                            <span>{relatedArticle.readTime} min read</span>
                          </div>
                        </div>
                      </article>
                    ))}
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </aside>
    </div>
  );
}
