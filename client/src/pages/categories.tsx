import { useQuery } from "@tanstack/react-query";
import { useLanguage } from "@/hooks/use-language";
import { getTranslation } from "@/lib/i18n";
import { CategoryCard } from "@/components/category-card";
import { Category } from "@shared/schema";

export default function CategoriesPage() {
  const { language } = useLanguage();

  const { data: categories = [], isLoading } = useQuery<Category[]>({
    queryKey: ["/api/categories"],
  });

  if (isLoading) {
    return (
      <div className="min-h-screen bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="animate-pulse">
            <div className="h-12 bg-gray-200 rounded w-1/3 mb-4"></div>
            <div className="h-6 bg-gray-200 rounded w-2/3 mb-12"></div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="h-32 bg-gray-200 rounded-lg"></div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Page Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl lg:text-5xl font-bold text-brand-primary mb-6">
            {getTranslation({
              en: "Explore Categories",
              ar: "استكشف التصنيفات"
            }, language)}
          </h1>
          <p className="text-xl text-brand-secondary max-w-3xl mx-auto leading-relaxed">
            {getTranslation({
              en: "Discover diverse content across our curated categories. From cutting-edge technology to cultural insights, find stories that matter to you.",
              ar: "اكتشف محتوى متنوع عبر فئاتنا المختارة بعناية. من التكنولوجيا المتطورة إلى الرؤى الثقافية، ابحث عن القصص التي تهمك."
            }, language)}
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((category) => (
            <CategoryCard key={category.id} category={category} />
          ))}
        </div>

        {/* Categories CTA */}
        <div className="mt-20 text-center bg-gradient-to-br from-brand-light to-brand-accent/10 rounded-2xl p-12">
          <h2 className="text-3xl font-bold text-brand-primary mb-4">
            {getTranslation({
              en: "Can't find what you're looking for?",
              ar: "لا تستطيع العثور على ما تبحث عنه؟"
            }, language)}
          </h2>
          <p className="text-brand-secondary mb-8 text-lg">
            {getTranslation({
              en: "Our content library is constantly growing. Check back regularly for new categories and fresh perspectives.",
              ar: "مكتبة المحتوى الخاصة بنا تنمو باستمرار. تحقق بانتظام من الفئات الجديدة ووجهات النظر الجديدة."
            }, language)}
          </p>
        </div>
      </div>
    </div>
  );
}