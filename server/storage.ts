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

    // Get category IDs for reference
    const techCategory = Array.from(this.categories.values()).find(cat => cat.slug === "technology");
    const travelCategory = Array.from(this.categories.values()).find(cat => cat.slug === "travel");
    const agricultureCategory = Array.from(this.categories.values()).find(cat => cat.slug === "agriculture");
    const lifestyleCategory = Array.from(this.categories.values()).find(cat => cat.slug === "lifestyle");
    const financeCategory = Array.from(this.categories.values()).find(cat => cat.slug === "finance");
    const cultureCategory = Array.from(this.categories.values()).find(cat => cat.slug === "culture");

    // Sample articles
    const sampleArticles: Article[] = [
      {
        id: randomUUID(),
        title: { 
          en: "The Future of Artificial Intelligence in Global Technology", 
          ar: "مستقبل الذكاء الاصطناعي في التكنولوجيا العالمية" 
        },
        slug: "future-ai-global-technology",
        excerpt: { 
          en: "Exploring how AI is reshaping industries worldwide and what it means for the future of work, creativity, and human interaction in our increasingly connected world.", 
          ar: "استكشاف كيف يعيد الذكاء الاصطناعي تشكيل الصناعات في جميع أنحاء العالم وما يعنيه ذلك لمستقبل العمل والإبداع والتفاعل البشري في عالمنا المترابط بشكل متزايد." 
        },
        content: { 
          en: "<p>Artificial Intelligence is transforming every aspect of our digital lives, from the way we work to how we communicate. In this comprehensive analysis, we explore the latest developments in AI technology and their global implications.</p><p>The rapid advancement of machine learning algorithms has opened new possibilities for automation, creativity, and problem-solving across industries. From healthcare to finance, AI is not just changing how we work—it's redefining what's possible.</p><p>As we look toward the future, the integration of AI into our daily lives will only deepen, creating both opportunities and challenges that require careful consideration and planning.</p>", 
          ar: "<p>الذكاء الاصطناعي يحول كل جانب من جوانب حياتنا الرقمية، من طريقة عملنا إلى كيفية تواصلنا. في هذا التحليل الشامل، نستكشف أحدث التطورات في تكنولوجيا الذكاء الاصطناعي وتأثيراتها العالمية.</p><p>التقدم السريع في خوارزميات التعلم الآلي فتح إمكانيات جديدة للأتمتة والإبداع وحل المشكلات عبر الصناعات. من الرعاية الصحية إلى المالية، الذكاء الاصطناعي لا يغير فقط كيف نعمل - بل يعيد تعريف ما هو ممكن.</p><p>بينما ننظر نحو المستقبل، سيزداد تكامل الذكاء الاصطناعي في حياتنا اليومية، مما يخلق فرصاً وتحديات تتطلب دراسة وتخطيطاً دقيقين.</p>" 
        },
        featuredImage: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1000&q=80",
        categoryId: techCategory?.id || "",
        author: { en: "Dr. Sarah Chen", ar: "د. سارة تشين" },
        readTime: 8,
        featured: true,
        published: true,
        createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000), // 1 day ago
        updatedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
      },
      {
        id: randomUUID(),
        title: { 
          en: "Hidden Gems of Southeast Asia: A Cultural Journey", 
          ar: "جواهر مخفية في جنوب شرق آسيا: رحلة ثقافية" 
        },
        slug: "hidden-gems-southeast-asia-cultural-journey",
        excerpt: { 
          en: "Discover the lesser-known destinations that offer authentic cultural experiences, from ancient temples to vibrant local markets that showcase the true spirit of Southeast Asia.", 
          ar: "اكتشف الوجهات الأقل شهرة التي تقدم تجارب ثقافية أصيلة، من المعابد القديمة إلى الأسواق المحلية النابضة بالحياة التي تعرض الروح الحقيقية لجنوب شرق آسيا." 
        },
        content: { 
          en: "<p>Southeast Asia is home to some of the world's most captivating cultural experiences, many of which remain untouched by mass tourism. This journey takes you beyond the typical tourist trails to discover authentic local traditions.</p><p>From the floating markets of Vietnam to the ancient silk weaving villages of Laos, each destination offers unique insights into centuries-old traditions that continue to thrive in the modern world.</p><p>Join us as we explore these hidden cultural treasures and learn from the communities that have preserved them for generations.</p>", 
          ar: "<p>جنوب شرق آسيا موطن لبعض من أكثر التجارب الثقافية سحراً في العالم، والتي لا يزال الكثير منها بعيداً عن السياحة الجماعية. هذه الرحلة تأخذك إلى ما وراء المسارات السياحية النمطية لاكتشاف التقاليد المحلية الأصيلة.</p><p>من الأسواق العائمة في فيتنام إلى قرى نسج الحرير القديمة في لاوس، تقدم كل وجهة رؤى فريدة للتقاليد العريقة التي تستمر في الازدهار في العالم الحديث.</p><p>انضم إلينا بينما نستكشف هذه الكنوز الثقافية المخفية ونتعلم من المجتمعات التي حافظت عليها لأجيال.</p>" 
        },
        featuredImage: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=1000&q=80",
        categoryId: travelCategory?.id || "",
        author: { en: "Michael Torres", ar: "مايكل توريس" },
        readTime: 12,
        featured: false,
        published: true,
        createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000), // 2 days ago
        updatedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
      },
      {
        id: randomUUID(),
        title: { 
          en: "Sustainable Farming: Innovation Meets Tradition", 
          ar: "الزراعة المستدامة: الابتكار يلتقي بالتقليد" 
        },
        slug: "sustainable-farming-innovation-tradition",
        excerpt: { 
          en: "How modern technology is revolutionizing agriculture while honoring traditional farming methods that have sustained communities for centuries.", 
          ar: "كيف تحدث التكنولوجيا الحديثة ثورة في الزراعة مع احترام الطرق الزراعية التقليدية التي استدامت المجتمعات لقرون." 
        },
        content: { 
          en: "<p>The future of agriculture lies in the perfect balance between cutting-edge technology and time-tested traditional methods. Farmers worldwide are discovering innovative ways to increase yields while preserving soil health and biodiversity.</p><p>From precision agriculture using drones and IoT sensors to ancient crop rotation techniques, this fusion of old and new is creating more resilient and sustainable food systems.</p><p>We explore successful case studies from around the globe where farmers are achieving remarkable results by combining the wisdom of their ancestors with the tools of tomorrow.</p>", 
          ar: "<p>مستقبل الزراعة يكمن في التوازن المثالي بين التكنولوجيا المتطورة والطرق التقليدية المجربة. المزارعون في جميع أنحاء العالم يكتشفون طرقاً مبتكرة لزيادة المحاصيل مع الحفاظ على صحة التربة والتنوع البيولوجي.</p><p>من الزراعة الدقيقة باستخدام الطائرات المسيّرة وأجهزة استشعار إنترنت الأشياء إلى تقنيات تناوب المحاصيل القديمة، هذا الدمج بين القديم والجديد ينشئ أنظمة غذائية أكثر مرونة واستدامة.</p><p>نستكشف دراسات حالة ناجحة من جميع أنحاء العالم حيث يحقق المزارعون نتائج رائعة من خلال الجمع بين حكمة أسلافهم وأدوات المستقبل.</p>" 
        },
        featuredImage: "https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=1000&q=80",
        categoryId: agricultureCategory?.id || "",
        author: { en: "Dr. Elena Vasquez", ar: "د. إيلينا فاسكيز" },
        readTime: 6,
        featured: false,
        published: true,
        createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000), // 3 days ago
        updatedAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
      },
      {
        id: randomUUID(),
        title: { 
          en: "Digital Minimalism: Reclaiming Your Focus in a Hyperconnected World", 
          ar: "البساطة الرقمية: استعادة تركيزك في عالم مفرط الاتصال" 
        },
        slug: "digital-minimalism-reclaiming-focus",
        excerpt: { 
          en: "Learn practical strategies to reduce digital overwhelm and create meaningful connections with technology that enhance rather than distract from your life goals.", 
          ar: "تعلم استراتيجيات عملية لتقليل الإرهاق الرقمي وإنشاء اتصالات هادفة مع التكنولوجيا تعزز أهداف حياتك بدلاً من إلهائك عنها." 
        },
        content: { 
          en: "<p>In our hyperconnected world, the constant buzz of notifications and endless scroll of social media feeds can leave us feeling overwhelmed and unfocused. Digital minimalism offers a path to reclaim our attention and use technology intentionally.</p><p>This philosophy isn't about rejecting technology entirely, but rather being selective about which digital tools add genuine value to our lives. By implementing simple but effective strategies, we can reduce digital clutter and enhance our well-being.</p><p>Discover how to create boundaries, curate your digital environment, and develop habits that support your goals rather than derail them.</p>", 
          ar: "<p>في عالمنا مفرط الاتصال، يمكن أن يتركنا الضجيج المستمر للإشعارات والتمرير اللانهائي لموجز وسائل التواصل الاجتماعي نشعر بالإرهاق وعدم التركيز. البساطة الرقمية تقدم طريقاً لاستعادة انتباهنا واستخدام التكنولوجيا بقصد.</p><p>هذه الفلسفة لا تتعلق برفض التكنولوجيا كلياً، بل بالاختيار الانتقائي للأدوات الرقمية التي تضيف قيمة حقيقية لحياتنا. من خلال تطبيق استراتيجيات بسيطة لكن فعالة، يمكننا تقليل الفوضى الرقمية وتعزيز رفاهيتنا.</p><p>اكتشف كيفية إنشاء حدود، وتنسيق بيئتك الرقمية، وتطوير عادات تدعم أهدافك بدلاً من إفشالها.</p>" 
        },
        featuredImage: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1000&q=80",
        categoryId: lifestyleCategory?.id || "",
        author: { en: "Anna Kowalski", ar: "آنا كوفالسكي" },
        readTime: 7,
        featured: false,
        published: true,
        createdAt: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000), // 4 days ago
        updatedAt: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000),
      },
      {
        id: randomUUID(),
        title: { 
          en: "Cryptocurrency and the Future of Global Finance", 
          ar: "العملة المشفرة ومستقبل التمويل العالمي" 
        },
        slug: "cryptocurrency-future-global-finance",
        excerpt: { 
          en: "An in-depth analysis of how digital currencies are reshaping international trade, central banking policies, and the very concept of money itself.", 
          ar: "تحليل متعمق لكيفية إعادة تشكيل العملات الرقمية للتجارة الدولية وسياسات البنوك المركزية ومفهوم المال نفسه." 
        },
        content: { 
          en: "<p>The emergence of cryptocurrency has fundamentally challenged traditional financial systems and opened new possibilities for global economic interaction. From Bitcoin's inception to the rise of Central Bank Digital Currencies (CBDCs), the financial landscape is evolving rapidly.</p><p>This transformation extends beyond mere technology to questions of monetary sovereignty, financial inclusion, and economic stability. Nations worldwide are grappling with how to regulate, adopt, or integrate these new forms of digital value.</p><p>We examine the current state of cryptocurrency adoption, regulatory developments, and what the future might hold for money in an increasingly digital world.</p>", 
          ar: "<p>ظهور العملة المشفرة تحدى بشكل جوهري الأنظمة المالية التقليدية وفتح إمكانيات جديدة للتفاعل الاقتصادي العالمي. من بداية البيتكوين إلى صعود العملات الرقمية للبنوك المركزية، المشهد المالي يتطور بسرعة.</p><p>هذا التحول يمتد إلى ما هو أبعد من التكنولوجيا المجردة ليشمل أسئلة السيادة النقدية والشمول المالي والاستقرار الاقتصادي. الدول في جميع أنحاء العالم تتصارع مع كيفية تنظيم أو اعتماد أو دمج هذه الأشكال الجديدة من القيمة الرقمية.</p><p>نفحص الحالة الحالية لاعتماد العملة المشفرة والتطورات التنظيمية وما قد يحمله المستقبل للمال في عالم رقمي متزايد.</p>" 
        },
        featuredImage: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?auto=format&fit=crop&w=1000&q=80",
        categoryId: financeCategory?.id || "",
        author: { en: "James Richardson", ar: "جيمس ريتشاردسون" },
        readTime: 10,
        featured: false,
        published: true,
        createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000), // 5 days ago
        updatedAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
      },
      {
        id: randomUUID(),
        title: { 
          en: "The Renaissance of Indigenous Art in Contemporary Culture", 
          ar: "نهضة الفن الأصلي في الثقافة المعاصرة" 
        },
        slug: "renaissance-indigenous-art-contemporary-culture",
        excerpt: { 
          en: "Exploring how traditional indigenous art forms are finding new expression and recognition in modern galleries, fashion, and digital media worldwide.", 
          ar: "استكشاف كيف تجد أشكال الفن الأصلي التقليدية تعبيراً واعترافاً جديداً في المعارض الحديثة والأزياء والإعلام الرقمي في جميع أنحاء العالم." 
        },
        content: { 
          en: "<p>Indigenous art forms, long marginalized by mainstream cultural institutions, are experiencing a powerful renaissance in contemporary culture. From museum exhibitions to high fashion runways, traditional techniques and motifs are being celebrated and reinterpreted for new audiences.</p><p>This cultural movement goes beyond mere appreciation to encompass questions of cultural ownership, collaboration, and the preservation of traditional knowledge. Artists are navigating the delicate balance between honoring ancestral traditions and creating contemporary relevance.</p><p>We explore how this artistic renaissance is reshaping cultural conversations and creating new opportunities for indigenous communities worldwide.</p>", 
          ar: "<p>أشكال الفن الأصلي، التي همشتها المؤسسات الثقافية السائدة طويلاً، تشهد نهضة قوية في الثقافة المعاصرة. من معارض المتاحف إلى منصات الأزياء الراقية، يتم الاحتفاء بالتقنيات والزخارف التقليدية وإعادة تفسيرها لجماهير جديدة.</p><p>هذه الحركة الثقافية تتجاوز التقدير المجرد لتشمل أسئلة الملكية الثقافية والتعاون والحفاظ على المعرفة التقليدية. الفنانون يتنقلون في التوازن الدقيق بين تكريم التقاليد الأجدادية وخلق الصلة المعاصرة.</p><p>نستكشف كيف تعيد هذه النهضة الفنية تشكيل الحوارات الثقافية وتخلق فرصاً جديدة للمجتمعات الأصلية في جميع أنحاء العالم.</p>" 
        },
        featuredImage: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?auto=format&fit=crop&w=1000&q=80",
        categoryId: cultureCategory?.id || "",
        author: { en: "Dr. Maria Gonzalez", ar: "د. ماريا غونزاليز" },
        readTime: 9,
        featured: false,
        published: true,
        createdAt: new Date(Date.now() - 6 * 24 * 60 * 60 * 1000), // 6 days ago
        updatedAt: new Date(Date.now() - 6 * 24 * 60 * 60 * 1000),
      }
    ];

    // Add articles and update category counts
    sampleArticles.forEach(article => {
      this.articles.set(article.id, article);
      const category = this.categories.get(article.categoryId);
      if (category) {
        category.articleCount = (category.articleCount || 0) + 1;
        this.categories.set(category.id, category);
      }
    });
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
