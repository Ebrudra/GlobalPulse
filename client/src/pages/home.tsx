import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { CategoryCard } from "@/components/category-card";
import { ArticleCard } from "@/components/article-card";
import { SocialShare } from "@/components/social-share";
import { UnitConverter } from "@/components/tools/unit-converter";
import { ImageCompressor } from "@/components/tools/image-compressor";
import { AIPromptGenerator } from "@/components/tools/ai-prompt-generator";
import { useLanguage } from "@/hooks/use-language";
import { getTranslation, t } from "@/lib/i18n";
import { Category, Article } from "@shared/schema";

export default function Home() {
  const { language } = useLanguage();

  const { data: categories = [], isLoading: categoriesLoading } = useQuery<Category[]>({
    queryKey: ["/api/categories"],
  });

  const { data: featuredArticles = [], isLoading: featuredLoading } = useQuery<Article[]>({
    queryKey: ["/api/articles", "featured"],
    queryFn: async () => {
      const res = await fetch("/api/articles?featured=true&limit=1");
      return res.json();
    },
  });

  const { data: recentArticles = [], isLoading: recentLoading } = useQuery<Article[]>({
    queryKey: ["/api/articles", "recent"],
    queryFn: async () => {
      const res = await fetch("/api/articles?published=true&limit=6");
      return res.json();
    },
  });

  const featuredArticle = featuredArticles[0];
  const featuredCategory = categories.find(cat => cat.id === featuredArticle?.categoryId);

  const currentUrl = typeof window !== 'undefined' ? window.location.href : '';

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {featuredArticle ? (
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <span className="bg-red-100 text-red-800 text-xs font-medium px-2.5 py-0.5 rounded-full">
                  {t('featured', language)}
                </span>
                {featuredCategory && (
                  <span className="text-brand-secondary text-sm">
                    {getTranslation(featuredCategory.name, language)} • {featuredArticle.readTime} {t('minRead', language)}
                  </span>
                )}
              </div>
              <h2 className="text-4xl lg:text-5xl font-bold text-brand-primary mb-6 leading-tight">
                {getTranslation(featuredArticle.title, language)}
              </h2>
              <p className="text-lg text-brand-secondary mb-8 leading-relaxed">
                {getTranslation(featuredArticle.excerpt, language)}
              </p>
              <div className="flex items-center space-x-6">
                <Link href={`/${language}/article/${featuredArticle.slug}`}>
                  <Button className="bg-brand-primary text-white px-6 py-3 rounded-lg font-medium hover:bg-opacity-90 transition-colors">
                    {t('readArticle', language)}
                  </Button>
                </Link>
                <SocialShare 
                  url={`${currentUrl}${language}/article/${featuredArticle.slug}`}
                  title={getTranslation(featuredArticle.title, language)}
                />
              </div>
            </div>
            <div className="relative">
              <img 
                src={featuredArticle.featuredImage} 
                alt={getTranslation(featuredArticle.title, language)}
                className="rounded-2xl shadow-2xl w-full h-auto"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-2xl"></div>
            </div>
          </div>
        ) : (
          <div className="text-center py-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-brand-primary mb-6">
              Welcome to The Global Pulse
            </h2>
            <p className="text-lg text-brand-secondary mb-8 max-w-2xl mx-auto">
              Your premier destination for global content and innovative tools
            </p>
          </div>
        )}
      </section>

      {/* Categories Section */}
      <section className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-brand-primary mb-4">Explore Our Categories</h3>
            <p className="text-brand-secondary text-lg max-w-2xl mx-auto">
              Discover content across diverse topics that matter to a global audience
            </p>
          </div>
          
          {categoriesLoading ? (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="bg-white rounded-xl p-6 text-center animate-pulse">
                  <div className="w-12 h-12 bg-gray-200 rounded-full mx-auto mb-4"></div>
                  <div className="h-4 bg-gray-200 rounded mb-1"></div>
                  <div className="h-3 bg-gray-200 rounded w-16 mx-auto"></div>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {categories.map((category) => (
                <CategoryCard key={category.id} category={category} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Articles Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex justify-between items-center mb-12">
          <h3 className="text-3xl font-bold text-brand-primary">Latest Articles</h3>
          <Link href={`/${language}/articles`}>
            <a className="text-brand-accent hover:underline font-medium">View All Articles →</a>
          </Link>
        </div>
        
        {recentLoading ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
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
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {recentArticles.map((article) => {
              const category = categories.find(cat => cat.id === article.categoryId);
              return (
                <ArticleCard 
                  key={article.id} 
                  article={article} 
                  category={category}
                />
              );
            })}
          </div>
        )}
      </section>

      {/* Tools Showcase */}
      <section className="bg-gradient-to-br from-blue-50 to-indigo-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-brand-primary mb-4">Utility Tools</h3>
            <p className="text-brand-secondary text-lg max-w-2xl mx-auto mb-6">
              Enhance your reading experience with our integrated tools that provide immediate value within articles
            </p>
            <Link href={`/${language}/tools`}>
              <a className="text-brand-accent hover:underline font-medium">View All Tools →</a>
            </Link>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <div className="w-12 h-12 bg-brand-accent rounded-xl flex items-center justify-center mb-6">
                <i className="fas fa-exchange-alt text-white text-lg"></i>
              </div>
              <h4 className="text-xl font-semibold text-brand-primary mb-4">Unit Converter</h4>
              <p className="text-brand-secondary mb-6 text-sm">
                Convert between different units instantly while reading articles about international topics
              </p>
              <UnitConverter embedded />
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <div className="w-12 h-12 bg-green-500 rounded-xl flex items-center justify-center mb-6">
                <i className="fas fa-compress-alt text-white text-lg"></i>
              </div>
              <h4 className="text-xl font-semibold text-brand-primary mb-4">Image Compressor</h4>
              <p className="text-brand-secondary mb-6 text-sm">
                Compress your images directly in the browser while reading photography and tech articles
              </p>
              <ImageCompressor embedded />
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <div className="w-12 h-12 bg-purple-500 rounded-xl flex items-center justify-center mb-6">
                <i className="fas fa-lightbulb text-white text-lg"></i>
              </div>
              <h4 className="text-xl font-semibold text-brand-primary mb-4">AI Prompt Generator</h4>
              <p className="text-brand-secondary mb-6 text-sm">
                Generate creative prompts based on article keywords for AI tools and creative writing
              </p>
              <AIPromptGenerator embedded />
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter Subscription */}
      <section className="bg-brand-primary py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h3 className="text-3xl font-bold text-white mb-4">Stay Connected with The Global Pulse</h3>
          <p className="text-gray-300 text-lg mb-8 max-w-2xl mx-auto">
            Get the latest articles, tools updates, and exclusive content delivered to your inbox weekly
          </p>
          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <Input 
              type="email" 
              placeholder="Enter your email address" 
              className="flex-1 px-4 py-3 rounded-lg text-brand-primary"
            />
            <Button className="bg-brand-accent text-white px-6 py-3 rounded-lg font-medium hover:bg-opacity-90 transition-colors whitespace-nowrap">
              Subscribe
            </Button>
          </div>
          <p className="text-gray-400 text-sm mt-4">
            No spam. Unsubscribe at any time.
          </p>
        </div>
      </section>
    </div>
  );
}
