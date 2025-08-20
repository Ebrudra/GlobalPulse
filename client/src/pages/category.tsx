import { useQuery } from "@tanstack/react-query";
import { useRoute } from "wouter";
import { ArticleCard } from "@/components/article-card";
import { AdSlot } from "@/components/ad-slot";
import { useLanguage } from "@/hooks/use-language";
import { getTranslation } from "@/lib/i18n";
import { Category, Article } from "@shared/schema";

export default function CategoryPage() {
  const [, params] = useRoute<{ slug: string }>(`/:lang/category/:slug`);
  const { language } = useLanguage();
  const categorySlug = params?.slug;

  const { data: category, isLoading: categoryLoading } = useQuery<Category>({
    queryKey: ["/api/categories", categorySlug],
    enabled: !!categorySlug,
  });

  const { data: articles = [], isLoading: articlesLoading } = useQuery<Article[]>({
    queryKey: ["/api/articles", "category", category?.id],
    queryFn: async () => {
      const res = await fetch(`/api/articles?categoryId=${category?.id}&published=true`);
      return res.json();
    },
    enabled: !!category?.id,
  });

  if (categoryLoading) {
    return (
      <div className="min-h-screen bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-200 rounded w-48 mb-4"></div>
            <div className="h-4 bg-gray-200 rounded w-64 mb-8"></div>
          </div>
        </div>
      </div>
    );
  }

  if (!category) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-brand-primary mb-4">Category Not Found</h1>
          <p className="text-brand-secondary">The category you're looking for doesn't exist.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Category Header */}
      <section className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="w-16 h-16 bg-brand-accent rounded-2xl flex items-center justify-center mx-auto mb-6">
              <i className={`${category.icon} text-white text-2xl`}></i>
            </div>
            <h1 className="text-4xl font-bold text-brand-primary mb-4">
              {getTranslation(category.name, language)}
            </h1>
            <p className="text-brand-secondary text-lg">
              {category.articleCount} articles in this category
            </p>
          </div>
        </div>
      </section>

      {/* Articles Grid with Sidebar */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid lg:grid-cols-4 gap-8">
          {/* Articles */}
          <div className="lg:col-span-3">
            {articlesLoading ? (
              <div className="grid md:grid-cols-2 gap-8">
                {Array.from({ length: 6 }).map((_, i) => (
                  <div key={i} className="animate-pulse">
                    <div className="bg-gray-200 rounded-xl h-48 mb-4"></div>
                    <div className="h-4 bg-gray-200 rounded mb-2"></div>
                    <div className="h-4 bg-gray-200 rounded mb-2 w-3/4"></div>
                    <div className="flex justify-between">
                      <div className="h-3 bg-gray-200 rounded w-20"></div>
                      <div className="h-3 bg-gray-200 rounded w-16"></div>
                    </div>
                  </div>
                ))}
              </div>
            ) : articles.length === 0 ? (
              <div className="text-center py-16">
                <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-4">
                  <i className="fas fa-folder-open text-gray-400 text-xl"></i>
                </div>
                <h3 className="text-xl font-semibold text-brand-primary mb-2">No Articles Yet</h3>
                <p className="text-brand-secondary">
                  We're working on adding content to this category. Check back soon!
                </p>
              </div>
            ) : (
              <div className="grid md:grid-cols-2 gap-8">
                {articles.map((article) => (
                  <ArticleCard 
                    key={article.id} 
                    article={article} 
                    category={category}
                  />
                ))}
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            {/* Ad Slot */}
            <div className="sticky top-24">
              <AdSlot size="banner" className="w-full" />
            </div>

            {/* Categories Navigation */}
            <div className="bg-gray-50 rounded-2xl p-6">
              <h3 className="font-semibold text-brand-primary mb-4">Other Categories</h3>
              <div className="space-y-2">
                {/* This would be populated with other categories */}
                <div className="text-sm text-brand-secondary">
                  Loading other categories...
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
