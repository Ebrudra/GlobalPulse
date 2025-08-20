import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Lightbulb, Copy, RefreshCw } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface AIPromptGeneratorProps {
  embedded?: boolean;
}

const promptTemplates = [
  {
    category: "Creative Writing",
    templates: [
      "Write a {genre} story about {keyword} set in {setting}",
      "Create a character who {action} because of {keyword}",
      "Describe a world where {keyword} is the most important thing",
    ],
  },
  {
    category: "Visual Art",
    templates: [
      "Create a detailed illustration of {keyword} in {style} style",
      "Design a futuristic {keyword} with {adjective} elements",
      "Imagine {keyword} as seen through the eyes of {perspective}",
    ],
  },
  {
    category: "Business",
    templates: [
      "Develop a marketing strategy for {keyword} targeting {audience}",
      "Create a business plan for a {keyword}-related startup",
      "Write a product description for an innovative {keyword} solution",
    ],
  },
  {
    category: "Education",
    templates: [
      "Explain {keyword} to a {audience} using simple analogies",
      "Create a lesson plan about {keyword} for {level} students",
      "Design an interactive activity to teach {keyword} concepts",
    ],
  },
];

export function AIPromptGenerator({ embedded = false }: AIPromptGeneratorProps) {
  const [keyword, setKeyword] = useState("");
  const [generatedPrompts, setGeneratedPrompts] = useState<string[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const { toast } = useToast();

  const generatePrompts = () => {
    if (!keyword.trim()) return;

    setIsGenerating(true);
    
    // Simulate generation delay
    setTimeout(() => {
      const prompts: string[] = [];
      
      promptTemplates.forEach(category => {
        const template = category.templates[Math.floor(Math.random() * category.templates.length)];
        let prompt = template.replace('{keyword}', keyword);
        
        // Replace other placeholders with random options
        const replacements = {
          '{genre}': ['science fiction', 'fantasy', 'mystery', 'romance', 'thriller'][Math.floor(Math.random() * 5)],
          '{setting}': ['a distant planet', 'an underwater city', 'a magical forest', 'a cyberpunk metropolis', 'ancient ruins'][Math.floor(Math.random() * 5)],
          '{action}': ['discovers a secret', 'makes a difficult choice', 'embarks on a journey', 'faces their fears', 'changes the world'][Math.floor(Math.random() * 5)],
          '{style}': ['watercolor', 'digital art', 'oil painting', 'minimalist', 'surrealist'][Math.floor(Math.random() * 5)],
          '{adjective}': ['glowing', 'crystalline', 'organic', 'mechanical', 'ethereal'][Math.floor(Math.random() * 5)],
          '{perspective}': ['a child', 'an artist', 'a scientist', 'an alien', 'a time traveler'][Math.floor(Math.random() * 5)],
          '{audience}': ['young professionals', 'families', 'tech enthusiasts', 'creative individuals', 'small businesses'][Math.floor(Math.random() * 5)],
          '{level}': ['elementary', 'high school', 'college', 'beginner', 'advanced'][Math.floor(Math.random() * 5)],
        };
        
        Object.entries(replacements).forEach(([placeholder, value]) => {
          prompt = prompt.replace(placeholder, value);
        });
        
        prompts.push(prompt);
      });
      
      setGeneratedPrompts(prompts.slice(0, 4)); // Show 4 prompts
      setIsGenerating(false);
    }, 1000);
  };

  const copyToClipboard = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      toast({
        title: "Copied!",
        description: "Prompt copied to clipboard",
      });
    } catch (err) {
      toast({
        title: "Copy failed",
        description: "Could not copy to clipboard",
        variant: "destructive",
      });
    }
  };

  const content = (
    <div className="space-y-4">
      <div className="space-y-2">
        <Label className="text-sm font-medium text-brand-secondary">Keyword</Label>
        <div className="flex space-x-2">
          <Input
            type="text"
            placeholder="Enter a keyword..."
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            className="flex-1"
            onKeyDown={(e) => e.key === 'Enter' && generatePrompts()}
          />
          <Button 
            onClick={generatePrompts}
            disabled={!keyword.trim() || isGenerating}
            className="bg-brand-accent hover:bg-brand-accent/90"
          >
            {isGenerating ? (
              <RefreshCw className="h-4 w-4 animate-spin" />
            ) : (
              <Lightbulb className="h-4 w-4" />
            )}
          </Button>
        </div>
      </div>

      {generatedPrompts.length > 0 && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h4 className="font-semibold text-brand-primary">Generated Prompts</h4>
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={generatePrompts}
              disabled={!keyword.trim()}
            >
              <RefreshCw className="h-3 w-3 mr-1" />
              Regenerate
            </Button>
          </div>
          
          <div className="space-y-3">
            {generatedPrompts.map((prompt, index) => (
              <div key={index} className="bg-gray-50 rounded-lg p-4 space-y-2">
                <div className="flex items-start justify-between">
                  <Badge variant="secondary" className="text-xs">
                    {promptTemplates[index]?.category}
                  </Badge>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => copyToClipboard(prompt)}
                    className="p-1"
                  >
                    <Copy className="h-3 w-3" />
                  </Button>
                </div>
                <p className="text-sm text-brand-primary italic leading-relaxed">
                  "{prompt}"
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {generatedPrompts.length === 0 && !isGenerating && (
        <div className="bg-blue-50 rounded-lg p-4 text-center">
          <Lightbulb className="h-8 w-8 text-blue-500 mx-auto mb-2" />
          <p className="text-sm text-blue-700">
            Enter a keyword and click generate to create AI prompts
          </p>
        </div>
      )}

      {isGenerating && (
        <div className="bg-gray-50 rounded-lg p-4">
          <div className="flex items-center space-x-2">
            <RefreshCw className="h-4 w-4 animate-spin text-brand-accent" />
            <p className="text-sm text-brand-secondary">Generating creative prompts...</p>
          </div>
        </div>
      )}
    </div>
  );

  if (embedded) {
    return content;
  }

  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-purple-500 rounded-lg flex items-center justify-center">
            <Lightbulb className="h-4 w-4 text-white" />
          </div>
          <span>AI Prompt Generator</span>
        </CardTitle>
      </CardHeader>
      <CardContent>{content}</CardContent>
    </Card>
  );
}
