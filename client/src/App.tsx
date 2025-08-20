import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { LanguageProvider } from "@/hooks/use-language";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import Home from "@/pages/home";
import CategoryPage from "@/pages/category";
import ArticlePage from "@/pages/article";
import ToolsPage from "@/pages/tools";
import CategoriesPage from "@/pages/categories";
import AboutPage from "@/pages/about";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <Switch>
      {/* Language-prefixed routes */}
      <Route path="/:lang" component={Home} />
      <Route path="/:lang/categories" component={CategoriesPage} />
      <Route path="/:lang/category/:slug" component={CategoryPage} />
      <Route path="/:lang/article/:slug" component={ArticlePage} />
      <Route path="/:lang/tools" component={ToolsPage} />
      <Route path="/:lang/about" component={AboutPage} />
      
      {/* Root redirect */}
      <Route path="/" component={() => {
        // Redirect to default language
        window.location.href = '/en';
        return null;
      }} />
      
      {/* Fallback to 404 */}
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <LanguageProvider>
        <TooltipProvider>
          <div className="flex flex-col min-h-screen">
            <Header />
            <main className="flex-1">
              <Router />
            </main>
            <Footer />
          </div>
          <Toaster />
        </TooltipProvider>
      </LanguageProvider>
    </QueryClientProvider>
  );
}

export default App;
