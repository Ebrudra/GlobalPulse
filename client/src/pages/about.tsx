import { useLanguage } from "@/hooks/use-language";
import { getTranslation } from "@/lib/i18n";
import { Globe, Users, BookOpen, Zap } from "lucide-react";

export default function AboutPage() {
  const { language } = useLanguage();

  const features = [
    {
      icon: Globe,
      title: {
        en: "Global Perspective",
        ar: "منظور عالمي"
      },
      description: {
        en: "Content that bridges cultures and connects diverse global communities through shared stories and experiences.",
        ar: "محتوى يربط بين الثقافات ويصل المجتمعات العالمية المتنوعة من خلال القصص والتجارب المشتركة."
      }
    },
    {
      icon: Users,
      title: {
        en: "Expert Contributors",
        ar: "مساهمون خبراء"
      },
      description: {
        en: "Our diverse team of writers, researchers, and subject matter experts deliver authentic, well-researched content.",
        ar: "فريقنا المتنوع من الكتاب والباحثين وخبراء المواضيع يقدم محتوى أصيل ومدروس جيداً."
      }
    },
    {
      icon: BookOpen,
      title: {
        en: "Multilingual Content",
        ar: "محتوى متعدد اللغات"
      },
      description: {
        en: "Breaking language barriers with content available in multiple languages, making knowledge accessible to all.",
        ar: "كسر حواجز اللغة مع المحتوى المتاح بلغات متعددة، مما يجعل المعرفة في متناول الجميع."
      }
    },
    {
      icon: Zap,
      title: {
        en: "Interactive Tools",
        ar: "أدوات تفاعلية"
      },
      description: {
        en: "Enhanced reading experience with embedded tools and utilities that complement our editorial content.",
        ar: "تجربة قراءة محسنة مع أدوات ومرافق مدمجة تكمل محتوانا التحريري."
      }
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Hero Section */}
        <div className="text-center mb-20">
          <h1 className="text-4xl lg:text-6xl font-bold text-brand-primary mb-8 leading-tight">
            {getTranslation({
              en: "About The Global Pulse",
              ar: "حول النبضة العالمية"
            }, language)}
          </h1>
          <p className="text-xl text-brand-secondary leading-relaxed max-w-3xl mx-auto">
            {getTranslation({
              en: "We are a premier digital magazine designed as a content-first, multilingual platform serving a curious global audience. Our mission is to deliver insightful, engaging content that connects cultures and sparks meaningful conversations.",
              ar: "نحن مجلة رقمية رائدة مصممة كمنصة متعددة اللغات تركز على المحتوى وتخدم جمهوراً عالمياً فضولياً. مهمتنا هي تقديم محتوى ثاقب وجذاب يربط بين الثقافات ويثير محادثات هادفة."
            }, language)}
          </p>
        </div>

        {/* Mission Statement */}
        <div className="bg-gradient-to-br from-brand-light to-brand-accent/10 rounded-2xl p-12 mb-20">
          <h2 className="text-3xl font-bold text-brand-primary mb-6 text-center">
            {getTranslation({
              en: "Our Mission",
              ar: "مهمتنا"
            }, language)}
          </h2>
          <p className="text-lg text-brand-secondary leading-relaxed text-center">
            {getTranslation({
              en: "To create a bridge between cultures through high-quality, accessible content that informs, inspires, and connects readers from around the world. We believe in the power of diverse perspectives to enrich understanding and foster global dialogue.",
              ar: "إنشاء جسر بين الثقافات من خلال محتوى عالي الجودة ومتاح يعلم ويلهم ويربط القراء من جميع أنحاء العالم. نؤمن بقوة وجهات النظر المتنوعة لإثراء الفهم وتعزيز الحوار العالمي."
            }, language)}
          </p>
        </div>

        {/* Features Grid */}
        <div className="mb-20">
          <h2 className="text-3xl font-bold text-brand-primary mb-12 text-center">
            {getTranslation({
              en: "What Sets Us Apart",
              ar: "ما يميزنا"
            }, language)}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {features.map((feature, index) => {
              const IconComponent = feature.icon;
              return (
                <div key={index} className="bg-white p-8 rounded-xl border border-gray-100 shadow-sm hover:shadow-lg transition-shadow">
                  <div className="flex items-center mb-4">
                    <div className="bg-brand-accent/10 p-3 rounded-lg mr-4">
                      <IconComponent className="h-6 w-6 text-brand-accent" />
                    </div>
                    <h3 className="text-xl font-semibold text-brand-primary">
                      {getTranslation(feature.title, language)}
                    </h3>
                  </div>
                  <p className="text-brand-secondary leading-relaxed">
                    {getTranslation(feature.description, language)}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Values Section */}
        <div className="mb-20">
          <h2 className="text-3xl font-bold text-brand-primary mb-8 text-center">
            {getTranslation({
              en: "Our Values",
              ar: "قيمنا"
            }, language)}
          </h2>
          <div className="space-y-8">
            <div className="text-center">
              <h3 className="text-xl font-semibold text-brand-primary mb-3">
                {getTranslation({
                  en: "Authenticity",
                  ar: "الأصالة"
                }, language)}
              </h3>
              <p className="text-brand-secondary">
                {getTranslation({
                  en: "We prioritize genuine, well-researched content that provides real value to our readers.",
                  ar: "نعطي الأولوية للمحتوى الحقيقي والمدروس جيداً الذي يوفر قيمة حقيقية لقرائنا."
                }, language)}
              </p>
            </div>
            <div className="text-center">
              <h3 className="text-xl font-semibold text-brand-primary mb-3">
                {getTranslation({
                  en: "Inclusivity",
                  ar: "الشمولية"
                }, language)}
              </h3>
              <p className="text-brand-secondary">
                {getTranslation({
                  en: "Every voice matters. We strive to represent diverse perspectives and experiences in our content.",
                  ar: "كل صوت مهم. نسعى لتمثيل وجهات النظر والخبرات المتنوعة في محتوانا."
                }, language)}
              </p>
            </div>
            <div className="text-center">
              <h3 className="text-xl font-semibold text-brand-primary mb-3">
                {getTranslation({
                  en: "Innovation",
                  ar: "الابتكار"
                }, language)}
              </h3>
              <p className="text-brand-secondary">
                {getTranslation({
                  en: "We continuously evolve our platform and content delivery to enhance the reader experience.",
                  ar: "نطور باستمرار منصتنا وتقديم المحتوى لتعزيز تجربة القارئ."
                }, language)}
              </p>
            </div>
          </div>
        </div>

        {/* Contact CTA */}
        <div className="text-center bg-brand-primary text-white rounded-2xl p-12">
          <h2 className="text-3xl font-bold mb-6">
            {getTranslation({
              en: "Join Our Global Community",
              ar: "انضم إلى مجتمعنا العالمي"
            }, language)}
          </h2>
          <p className="text-lg mb-8 opacity-90">
            {getTranslation({
              en: "Be part of the conversation that shapes our interconnected world. Follow us on social media and never miss an update.",
              ar: "كن جزءاً من المحادثة التي تشكل عالمنا المترابط. تابعنا على وسائل التواصل الاجتماعي ولن تفوت أي تحديث."
            }, language)}
          </p>
        </div>
      </div>
    </div>
  );
}