export type PortfolioProject = {
  slug: string;
  title: {
    fa: string;
    en: string;
  };
  description: {
    fa: string;
    en: string;
  };
  tech: string[];
  githubUrl: string;
  demoUrl?: string;
  featured: boolean;
};

export const portfolioProjects: PortfolioProject[] = [
  {
    slug: "vanilla",
    title: {
      fa: "وانیلا",
      en: "Vanilla",
    },
    description: {
      fa: "سایت کیک و شیرینی خانگی با منوی محصولات، مجله آموزشی و پنل مدیریت حرفه‌ای برای محتوا، کاتالوگ و نظرات — تجربه کامل فارسی و RTL.",
      en: "A homemade cake & pastry storefront with product catalog, educational magazine, and a protected admin panel for content, catalog, and comments — fully Persian/RTL.",
    },
    tech: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS 4", "TipTap"],
    githubUrl: "https://github.com/haniehhr1999/vanilla",
    demoUrl: "https://vanilla-seven-brown.vercel.app",
    featured: true,
  },
  {
    slug: "dashboard-seller-resume",
    title: {
      fa: "عمده‌یاب",
      en: "Omdeyab Seller Dashboard",
    },
    description: {
      fa: "داشبورد فروشنده برای بازار عمده B2B — مدیریت فروشگاه، محصولات، درخواست خرید، پیشنهاد قیمت، مذاکره و گزارش عملکرد فروش.",
      en: "Seller dashboard for a B2B wholesale marketplace — shop, products, purchase requests, price offers, negotiation, and sales analytics.",
    },
    tech: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    githubUrl: "https://github.com/haniehhr1999/dashboard-seller-resume",
    demoUrl: "https://dashboard-seller-resume.vercel.app",
    featured: true,
  },
];

export const featuredProjects = portfolioProjects.filter((p) => p.featured);
