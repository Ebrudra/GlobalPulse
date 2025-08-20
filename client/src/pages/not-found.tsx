import { Card, CardContent } from "@/components/ui/card";
import { AlertCircle } from "lucide-react";
import { Link } from "wouter";
import { useLanguage } from "@/hooks/use-language";
import { t } from "@/lib/i18n";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  const { language } = useLanguage();
  
  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-gray-50">
      <Card className="w-full max-w-md mx-4">
        <CardContent className="pt-6 text-center">
          <AlertCircle className="h-16 w-16 text-brand-accent mx-auto mb-4" />
          <h1 className="text-2xl font-bold text-brand-primary mb-4">
            {t('pageNotFound', language)}
          </h1>
          <p className="text-brand-secondary mb-6">
            {t('pageNotFoundDesc', language)}
          </p>
          <Link href={`/${language}`}>
            <a>
              <Button className="bg-brand-accent hover:bg-brand-primary">
                {t('goHome', language)}
              </Button>
            </a>
          </Link>
        </CardContent>
      </Card>
    </div>
  );
}
