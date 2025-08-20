import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { UnitConverter } from "@/components/tools/unit-converter";
import { ImageCompressor } from "@/components/tools/image-compressor";
import { AIPromptGenerator } from "@/components/tools/ai-prompt-generator";
import { AdSlot } from "@/components/ad-slot";
import { useLanguage } from "@/hooks/use-language";
import { getTranslation } from "@/lib/i18n";
import { Tool } from "@shared/schema";

export default function ToolsPage() {
  const { language } = useLanguage();

  const { data: tools = [], isLoading } = useQuery<Tool[]>({
    queryKey: ["/api/tools"],
  });

  const toolComponents = {
    UnitConverter,
    ImageCompressor,
    AIPromptGenerator,
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <section className="bg-gradient-to-br from-blue-50 to-indigo-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-bold text-brand-primary mb-4">Utility Tools</h1>
          <p className="text-brand-secondary text-lg max-w-2xl mx-auto">
            A collection of useful tools designed to enhance your reading experience and provide immediate value
          </p>
        </div>
      </section>

      {/* Tools Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid lg:grid-cols-4 gap-8">
          {/* Tools */}
          <div className="lg:col-span-3">
            {isLoading ? (
              <div className="grid md:grid-cols-2 gap-8">
                {Array.from({ length: 4 }).map((_, i) => (
                  <div key={i} className="animate-pulse">
                    <div className="bg-gray-200 rounded-2xl h-96"></div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="grid md:grid-cols-2 gap-8">
                {tools.map((tool) => {
                  const ToolComponent = toolComponents[tool.component as keyof typeof toolComponents];
                  
                  if (!ToolComponent) {
                    return (
                      <Card key={tool.id} className="p-8">
                        <CardHeader>
                          <CardTitle className="flex items-center space-x-2">
                            <div className={`w-12 h-12 rounded-xl flex items-center justify-center bg-${tool.color}-500`}>
                              <i className={`${tool.icon} text-white`}></i>
                            </div>
                            <span>{getTranslation(tool.name, language)}</span>
                          </CardTitle>
                        </CardHeader>
                        <CardContent>
                          <p className="text-brand-secondary mb-4">
                            {getTranslation(tool.description, language)}
                          </p>
                          <p className="text-sm text-red-500">Tool component not found</p>
                        </CardContent>
                      </Card>
                    );
                  }

                  return (
                    <div key={tool.id} className="bg-white rounded-2xl p-8 shadow-lg">
                      <div className="mb-6">
                        <div className="flex items-center space-x-3 mb-4">
                          <div className={`w-12 h-12 rounded-xl flex items-center justify-center bg-${tool.color}-500`}>
                            <i className={`${tool.icon} text-white text-lg`}></i>
                          </div>
                          <div>
                            <h2 className="text-xl font-semibold text-brand-primary">
                              {getTranslation(tool.name, language)}
                            </h2>
                            <p className="text-brand-secondary text-sm">
                              {getTranslation(tool.description, language)}
                            </p>
                          </div>
                        </div>
                      </div>
                      
                      <ToolComponent embedded />
                      
                      <div className="mt-6 pt-6 border-t border-gray-200">
                        <Link href={`/${language}/tools/${tool.slug}`}>
                          <a className="text-brand-accent hover:underline text-sm font-medium">
                            Open in full view →
                          </a>
                        </Link>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            {/* Ad Slot */}
            <div className="sticky top-24">
              <AdSlot size="banner" className="w-full" />
            </div>

            {/* Tool Tips */}
            <div className="bg-blue-50 rounded-2xl p-6">
              <h3 className="font-semibold text-brand-primary mb-4 flex items-center">
                <i className="fas fa-lightbulb text-brand-accent mr-2"></i>
                Tips for Using Tools
              </h3>
              <ul className="space-y-2 text-sm text-brand-secondary">
                <li>• Tools work directly in your browser</li>
                <li>• No data is sent to external servers</li>
                <li>• All processing happens locally</li>
                <li>• Tools are embedded in relevant articles</li>
              </ul>
            </div>

            {/* Upcoming Tools */}
            <div className="bg-gray-50 rounded-2xl p-6">
              <h3 className="font-semibold text-brand-primary mb-4">Coming Soon</h3>
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-gray-300 rounded-lg flex items-center justify-center">
                    <i className="fas fa-calculator text-white text-sm"></i>
                  </div>
                  <div>
                    <p className="font-medium text-sm text-brand-primary">Currency Converter</p>
                    <p className="text-xs text-brand-secondary">Real-time exchange rates</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-gray-300 rounded-lg flex items-center justify-center">
                    <i className="fas fa-palette text-white text-sm"></i>
                  </div>
                  <div>
                    <p className="font-medium text-sm text-brand-primary">Color Picker</p>
                    <p className="text-xs text-brand-secondary">Extract colors from images</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-gray-300 rounded-lg flex items-center justify-center">
                    <i className="fas fa-qrcode text-white text-sm"></i>
                  </div>
                  <div>
                    <p className="font-medium text-sm text-brand-primary">QR Generator</p>
                    <p className="text-xs text-brand-secondary">Create QR codes instantly</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Integration Info */}
      <section className="bg-brand-primary py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Tools Embedded in Articles</h2>
          <p className="text-gray-300 text-lg mb-8 max-w-2xl mx-auto">
            Our tools are seamlessly integrated into relevant articles, providing contextual utility exactly when you need it.
          </p>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white/10 rounded-xl p-6 text-white">
              <i className="fas fa-newspaper text-2xl mb-4"></i>
              <h3 className="font-semibold mb-2">Contextual Integration</h3>
              <p className="text-sm opacity-90">Tools appear in articles where they add value</p>
            </div>
            <div className="bg-white/10 rounded-xl p-6 text-white">
              <i className="fas fa-bolt text-2xl mb-4"></i>
              <h3 className="font-semibold mb-2">Instant Access</h3>
              <p className="text-sm opacity-90">No need to leave the article you're reading</p>
            </div>
            <div className="bg-white/10 rounded-xl p-6 text-white">
              <i className="fas fa-shield-alt text-2xl mb-4"></i>
              <h3 className="font-semibold mb-2">Privacy Focused</h3>
              <p className="text-sm opacity-90">All processing happens in your browser</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
