import { type Category, type InsertCategory, type Article, type InsertArticle, type Tool, type InsertTool, type User, type InsertUser } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // User methods (existing)
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;

  // Category methods
  getCategories(): Promise<Category[]>;
  getCategory(id: string): Promise<Category | undefined>;
  getCategoryBySlug(slug: string): Promise<Category | undefined>;
  createCategory(category: InsertCategory): Promise<Category>;
  updateCategory(id: string, updates: Partial<InsertCategory>): Promise<Category | undefined>;
  deleteCategory(id: string): Promise<boolean>;

  // Article methods
  getArticles(options?: { categoryId?: string; featured?: boolean; published?: boolean; limit?: number }): Promise<Article[]>;
  getArticle(id: string): Promise<Article | undefined>;
  getArticleBySlug(slug: string): Promise<Article | undefined>;
  createArticle(article: InsertArticle): Promise<Article>;
  updateArticle(id: string, updates: Partial<InsertArticle>): Promise<Article | undefined>;
  deleteArticle(id: string): Promise<boolean>;

  // Tool methods
  getTools(): Promise<Tool[]>;
  getTool(id: string): Promise<Tool | undefined>;
  getToolBySlug(slug: string): Promise<Tool | undefined>;
  createTool(tool: InsertTool): Promise<Tool>;
  updateTool(id: string, updates: Partial<InsertTool>): Promise<Tool | undefined>;
  deleteTool(id: string): Promise<boolean>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private categories: Map<string, Category>;
  private articles: Map<string, Article>;
  private tools: Map<string, Tool>;

  constructor() {
    this.users = new Map();
    this.categories = new Map();
    this.articles = new Map();
    this.tools = new Map();
    
    // Initialize with sample data
    this.initializeData();
  }

  private initializeData() {
    // Sample categories
    const sampleCategories: Category[] = [
      {
        id: randomUUID(),
        name: { en: "Technology", ar: "التكنولوجيا" },
        slug: "technology",
        icon: "fas fa-laptop-code",
        color: "blue",
        articleCount: 0,
        createdAt: new Date(),
      },
      {
        id: randomUUID(),
        name: { en: "Travel", ar: "السفر" },
        slug: "travel",
        icon: "fas fa-plane",
        color: "green",
        articleCount: 0,
        createdAt: new Date(),
      },
      {
        id: randomUUID(),
        name: { en: "Agriculture", ar: "الزراعة" },
        slug: "agriculture",
        icon: "fas fa-seedling",
        color: "purple",
        articleCount: 0,
        createdAt: new Date(),
      },
      {
        id: randomUUID(),
        name: { en: "Lifestyle", ar: "نمط الحياة" },
        slug: "lifestyle",
        icon: "fas fa-heart",
        color: "orange",
        articleCount: 0,
        createdAt: new Date(),
      },
      {
        id: randomUUID(),
        name: { en: "Finance", ar: "المالية" },
        slug: "finance",
        icon: "fas fa-coins",
        color: "indigo",
        articleCount: 0,
        createdAt: new Date(),
      },
      {
        id: randomUUID(),
        name: { en: "Culture", ar: "الثقافة" },
        slug: "culture",
        icon: "fas fa-palette",
        color: "red",
        articleCount: 0,
        createdAt: new Date(),
      },
    ];

    sampleCategories.forEach(cat => this.categories.set(cat.id, cat));

    // Sample tools
    const sampleTools: Tool[] = [
      {
        id: randomUUID(),
        name: { en: "Unit Converter", ar: "محول الوحدات" },
        description: { en: "Convert between different units instantly", ar: "تحويل بين وحدات مختلفة فورياً" },
        slug: "unit-converter",
        icon: "fas fa-exchange-alt",
        color: "blue",
        component: "UnitConverter",
        createdAt: new Date(),
      },
      {
        id: randomUUID(),
        name: { en: "Image Compressor", ar: "ضاغط الصور" },
        description: { en: "Compress images directly in your browser", ar: "ضغط الصور مباشرة في المتصفح" },
        slug: "image-compressor",
        icon: "fas fa-compress-alt",
        color: "green",
        component: "ImageCompressor",
        createdAt: new Date(),
      },
      {
        id: randomUUID(),
        name: { en: "AI Prompt Generator", ar: "مولد الطلبات الذكية" },
        description: { en: "Generate creative prompts for AI tools", ar: "توليد طلبات إبداعية لأدوات الذكاء الاصطناعي" },
        slug: "ai-prompt-generator",
        icon: "fas fa-lightbulb",
        color: "purple",
        component: "AIPromptGenerator",
        createdAt: new Date(),
      },
    ];

    sampleTools.forEach(tool => this.tools.set(tool.id, tool));
  }

  // User methods
  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  // Category methods
  async getCategories(): Promise<Category[]> {
    return Array.from(this.categories.values());
  }

  async getCategory(id: string): Promise<Category | undefined> {
    return this.categories.get(id);
  }

  async getCategoryBySlug(slug: string): Promise<Category | undefined> {
    return Array.from(this.categories.values()).find(cat => cat.slug === slug);
  }

  async createCategory(insertCategory: InsertCategory): Promise<Category> {
    const id = randomUUID();
    const category: Category = {
      ...insertCategory,
      id,
      articleCount: 0,
      createdAt: new Date(),
    };
    this.categories.set(id, category);
    return category;
  }

  async updateCategory(id: string, updates: Partial<InsertCategory>): Promise<Category | undefined> {
    const category = this.categories.get(id);
    if (!category) return undefined;
    
    const updated = { ...category, ...updates };
    this.categories.set(id, updated);
    return updated;
  }

  async deleteCategory(id: string): Promise<boolean> {
    return this.categories.delete(id);
  }

  // Article methods
  async getArticles(options: { categoryId?: string; featured?: boolean; published?: boolean; limit?: number } = {}): Promise<Article[]> {
    let articles = Array.from(this.articles.values());
    
    if (options.categoryId) {
      articles = articles.filter(a => a.categoryId === options.categoryId);
    }
    
    if (options.featured !== undefined) {
      articles = articles.filter(a => a.featured === options.featured);
    }
    
    if (options.published !== undefined) {
      articles = articles.filter(a => a.published === options.published);
    }
    
    // Sort by creation date descending
    articles.sort((a, b) => new Date(b.createdAt!).getTime() - new Date(a.createdAt!).getTime());
    
    if (options.limit) {
      articles = articles.slice(0, options.limit);
    }
    
    return articles;
  }

  async getArticle(id: string): Promise<Article | undefined> {
    return this.articles.get(id);
  }

  async getArticleBySlug(slug: string): Promise<Article | undefined> {
    return Array.from(this.articles.values()).find(a => a.slug === slug);
  }

  async createArticle(insertArticle: InsertArticle): Promise<Article> {
    const id = randomUUID();
    const article: Article = {
      ...insertArticle,
      id,
      featured: insertArticle.featured ?? false,
      published: insertArticle.published ?? false,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    this.articles.set(id, article);
    
    // Update category article count
    const category = this.categories.get(article.categoryId);
    if (category) {
      category.articleCount = (category.articleCount || 0) + 1;
      this.categories.set(category.id, category);
    }
    
    return article;
  }

  async updateArticle(id: string, updates: Partial<InsertArticle>): Promise<Article | undefined> {
    const article = this.articles.get(id);
    if (!article) return undefined;
    
    const updated = { ...article, ...updates, updatedAt: new Date() };
    this.articles.set(id, updated);
    return updated;
  }

  async deleteArticle(id: string): Promise<boolean> {
    const article = this.articles.get(id);
    if (!article) return false;
    
    const deleted = this.articles.delete(id);
    if (deleted) {
      // Update category article count
      const category = this.categories.get(article.categoryId);
      if (category && (category.articleCount || 0) > 0) {
        category.articleCount = (category.articleCount || 0) - 1;
        this.categories.set(category.id, category);
      }
    }
    
    return deleted;
  }

  // Tool methods
  async getTools(): Promise<Tool[]> {
    return Array.from(this.tools.values());
  }

  async getTool(id: string): Promise<Tool | undefined> {
    return this.tools.get(id);
  }

  async getToolBySlug(slug: string): Promise<Tool | undefined> {
    return Array.from(this.tools.values()).find(t => t.slug === slug);
  }

  async createTool(insertTool: InsertTool): Promise<Tool> {
    const id = randomUUID();
    const tool: Tool = {
      ...insertTool,
      id,
      createdAt: new Date(),
    };
    this.tools.set(id, tool);
    return tool;
  }

  async updateTool(id: string, updates: Partial<InsertTool>): Promise<Tool | undefined> {
    const tool = this.tools.get(id);
    if (!tool) return undefined;
    
    const updated = { ...tool, ...updates };
    this.tools.set(id, updated);
    return updated;
  }

  async deleteTool(id: string): Promise<boolean> {
    return this.tools.delete(id);
  }
}

export const storage = new MemStorage();
