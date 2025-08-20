import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Search, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { LanguageSwitcher } from "@/components/language-switcher";
import { AdSlot } from "@/components/ad-slot";
import { useLanguage } from "@/hooks/use-language";
import { t } from "@/lib/i18n";

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [location] = useLocation();
  const { language } = useLanguage();

  const navigationItems = [
    { href: `/${language}`, label: t('home', language) },
    { href: `/${language}/categories`, label: t('categories', language) },
    { href: `/${language}/tools`, label: t('tools', language) },
    { href: `/${language}/about`, label: t('about', language) },
  ];

  const isActive = (href: string) => {
    return location === href || (href !== `/${language}` && location.startsWith(href));
  };

  return (
    <header className="sticky top-0 bg-white/95 backdrop-blur-md border-b border-gray-200 z-50">
      {/* Ad Leaderboard Slot */}
      <div className="bg-gray-50 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 py-2">
          <AdSlot size="leaderboard" />
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          {/* Logo */}
          <Link href={`/${language}`}>
            <a className="flex items-center">
              <h1 className="text-2xl font-bold text-brand-primary">The Global Pulse</h1>
              <span className="ml-2 text-xs bg-brand-accent text-white px-2 py-1 rounded-full">PREMIUM</span>
            </a>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8">
            {navigationItems.map((item) => (
              <Link key={item.href} href={item.href}>
                <a className={`transition-colors font-medium ${
                  isActive(item.href) 
                    ? 'text-brand-primary' 
                    : 'text-brand-secondary hover:text-brand-accent'
                }`}>
                  {item.label}
                </a>
              </Link>
            ))}
          </nav>

          {/* Right side actions */}
          <div className="flex items-center space-x-4">
            <LanguageSwitcher />
            
            <Button variant="ghost" size="sm" className="text-brand-secondary hover:text-brand-accent">
              <Search className="h-4 w-4" />
            </Button>

            {/* Mobile Menu */}
            <div className="md:hidden">
              <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
                <SheetTrigger asChild>
                  <Button variant="ghost" size="sm" className="text-brand-secondary hover:text-brand-accent">
                    <Menu className="h-5 w-5" />
                  </Button>
                </SheetTrigger>
                <SheetContent>
                  <div className="flex flex-col space-y-4 mt-8">
                    {navigationItems.map((item) => (
                      <Link key={item.href} href={item.href}>
                        <a 
                          onClick={() => setMobileMenuOpen(false)}
                          className={`text-lg transition-colors ${
                            isActive(item.href) 
                              ? 'text-brand-primary font-semibold' 
                              : 'text-brand-secondary hover:text-brand-accent'
                          }`}
                        >
                          {item.label}
                        </a>
                      </Link>
                    ))}
                  </div>
                </SheetContent>
              </Sheet>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
