import { Link } from "wouter";
import { Facebook, Twitter, Instagram, Linkedin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { AdSlot } from "@/components/ad-slot";
import { useLanguage } from "@/hooks/use-language";
import { t } from "@/lib/i18n";

export function Footer() {
  const { language, setLanguage } = useLanguage();

  const categoryLinks = [
    { slug: 'technology', name: 'Technology' },
    { slug: 'travel', name: 'Travel' },
    { slug: 'agriculture', name: 'Agriculture' },
    { slug: 'aviation', name: 'Aviation' },
    { slug: 'culture', name: 'Culture' },
    { slug: 'finance', name: 'Finance' },
  ];

  const toolLinks = [
    { slug: 'unit-converter', name: 'Unit Converter' },
    { slug: 'image-compressor', name: 'Image Compressor' },
    { slug: 'ai-prompt-generator', name: 'AI Prompt Generator' },
  ];

  const socialLinks = [
    { icon: Facebook, href: '#', name: 'Facebook' },
    { icon: Twitter, href: '#', name: 'Twitter' },
    { icon: Instagram, href: '#', name: 'Instagram' },
    { icon: Linkedin, href: '#', name: 'LinkedIn' },
  ];

  return (
    <footer className="bg-white border-t border-gray-200">
      {/* Footer Ad Slot */}
      <div className="bg-gray-50 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <AdSlot size="banner" />
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div className="md:col-span-1">
            <h4 className="text-xl font-bold text-brand-primary mb-4">The Global Pulse</h4>
            <p className="text-brand-secondary text-sm mb-6">
              {language === 'ar' ? 'مجلة رقمية رائدة تخدم العقول الفضولية في جميع أنحاء العالم بمحتوى عالي الجودة وأدوات مبتكرة.' : 'A premier digital magazine serving curious minds worldwide with quality content and innovative tools.'}
            </p>
            
            {/* Social Media Links */}
            <div className="flex space-x-4">
              {socialLinks.map((social) => (
                <Button
                  key={social.name}
                  variant="ghost"
                  size="sm"
                  asChild
                  className="text-brand-secondary hover:text-brand-accent p-2"
                >
                  <a href={social.href} target="_blank" rel="noopener noreferrer">
                    <social.icon className="h-5 w-5" />
                    <span className="sr-only">{social.name}</span>
                  </a>
                </Button>
              ))}
            </div>
          </div>

          {/* Categories */}
          <div>
            <h5 className="font-semibold text-brand-primary mb-4">{t('categories', language)}</h5>
            <ul className="space-y-2 text-sm">
              {categoryLinks.map((category) => (
                <li key={category.slug}>
                  <Link href={`/${language}/category/${category.slug}`}>
                    <a className="text-brand-secondary hover:text-brand-accent transition-colors">
                      {category.name}
                    </a>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Tools */}
          <div>
            <h5 className="font-semibold text-brand-primary mb-4">{t('tools', language)}</h5>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href={`/${language}/tools`}>
                  <a className="text-brand-secondary hover:text-brand-accent transition-colors">
                    All Tools
                  </a>
                </Link>
              </li>
              {toolLinks.map((tool) => (
                <li key={tool.slug}>
                  <Link href={`/${language}/tools/${tool.slug}`}>
                    <a className="text-brand-secondary hover:text-brand-accent transition-colors">
                      {tool.name}
                    </a>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h5 className="font-semibold text-brand-primary mb-4">Company</h5>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href={`/${language}/about`}>
                  <a className="text-brand-secondary hover:text-brand-accent transition-colors">About Us</a>
                </Link>
              </li>
              <li>
                <Link href={`/${language}/contact`}>
                  <a className="text-brand-secondary hover:text-brand-accent transition-colors">Contact</a>
                </Link>
              </li>
              <li>
                <Link href={`/${language}/privacy`}>
                  <a className="text-brand-secondary hover:text-brand-accent transition-colors">Privacy Policy</a>
                </Link>
              </li>
              <li>
                <Link href={`/${language}/terms`}>
                  <a className="text-brand-secondary hover:text-brand-accent transition-colors">Terms of Service</a>
                </Link>
              </li>
              <li>
                <Link href={`/${language}/advertise`}>
                  <a className="text-brand-secondary hover:text-brand-accent transition-colors">Advertise</a>
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-200 pt-8 flex flex-col sm:flex-row justify-between items-center">
          <p className="text-brand-secondary text-sm">
            © 2024 The Global Pulse. {t('allRightsReserved', language)}.
          </p>
          <div className="flex items-center space-x-4 mt-4 sm:mt-0">
            <span className="text-brand-secondary text-sm">Available in:</span>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setLanguage('en')}
              className={`text-sm font-medium ${
                language === 'en' ? 'text-brand-accent' : 'text-brand-secondary hover:text-brand-accent'
              }`}
            >
              English
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setLanguage('ar')}
              className={`text-sm font-medium ${
                language === 'ar' ? 'text-brand-accent' : 'text-brand-secondary hover:text-brand-accent'
              }`}
            >
              العربية
            </Button>
          </div>
        </div>
      </div>
    </footer>
  );
}
