export interface Comment {
  id: number;
  name: string;
  avatar: string;
  date: string;
  text: string;
}

export interface Blog {
  id: number;
  title: string;
  description: string;
  image: string;
  date: string;
  slug: string;
  category: string;

  author: {
    name: string;
    avatar: string;
    bio: string;
  };

  readingTime: string;
  words: string;

  content: {
    title: string;
    text: string;
  }[];

  tableOfContents: string[];
  comments: Comment[];
}

const blogs: Blog[] = [
  {
    id: 1,
    title: "شروع مسیر یادگیری Next.js",
    description:
      "در این مقاله با مفاهیم پایه Next.js، معماری App Router و تفاوت آن با React آشنا می‌شویم.",
    image: "/images/hanieh.png",
    date: "1405/05/10",
    slug: "getting-started-nextjs",
    category: "Next.js",

    author: {
      name: "حانیه رحیم",
      avatar: "/images/hanieh.png",
      bio: "توسعه‌دهنده فرانت‌اند علاقه‌مند به ساخت تجربه‌های کاربری سریع و مدرن.",
    },

    readingTime: "۸ دقیقه",
    words: "۱۲۵۰ کلمه",

    tableOfContents: [
      "مقدمه",
      "Next.js چیست؟",
      "معماری App Router",
      "ساخت اولین پروژه",
      "جمع‌بندی",
    ],

    content: [
      {
        title: "مقدمه",
        text: "امروزه سرعت و تجربه کاربری یکی از مهم‌ترین عوامل موفقیت وب‌سایت‌ها محسوب می‌شود. Next.js یکی از محبوب‌ترین فریمورک‌های React است که امکانات زیادی برای ساخت برنامه‌های سریع و بهینه ارائه می‌دهد.",
      },
      {
        title: "Next.js چیست؟",
        text: "Next.js یک فریمورک مدرن برای React است که قابلیت‌هایی مانند Server Side Rendering، Static Generation و Routing قدرتمند را در اختیار توسعه‌دهندگان قرار می‌دهد.",
      },
      {
        title: "معماری App Router",
        text: "در نسخه‌های جدید Next.js معماری App Router معرفی شد که باعث ساده‌تر شدن مدیریت صفحات، Layoutها و Server Components شده است.",
      },
    ],

    comments: [
      {
        id: 1,
        name: "علی محمدی",
        avatar: "/images/avatar1.png",
        date: "1405/05/12",
        text: "مقاله خیلی مفیدی بود. مخصوصاً بخش مربوط به App Router.",
      },
      {
        id: 2,
        name: "رضا کریمی",
        avatar: "/images/avatar2.png",
        date: "1405/05/13",
        text: "ممنون از توضیحات کاملتون.",
      },
    ],
  },

  {
    id: 2,
    title: "آشنایی با React Server Components",
    description:
      "بررسی مفهوم Server Components و تاثیر آن روی عملکرد برنامه‌های React و Next.js.",
    image: "/images/hanieh.png",
    date: "1405/05/05",
    slug: "react-server-components",
    category: "React",

    author: {
      name: "حانیه رحیم",
      avatar: "/images/hanieh.png",
      bio: "توسعه‌دهنده فرانت‌اند و علاقه‌مند به معماری مدرن وب.",
    },

    readingTime: "۶ دقیقه",
    words: "۹۰۰ کلمه",

    tableOfContents: [
      "مقدمه",
      "Server Component چیست؟",
      "تفاوت با Client Component",
      "چه زمانی استفاده کنیم؟",
    ],

    content: [
      {
        title: "Server Component چیست؟",
        text: "React Server Components روشی جدید برای اجرای بخشی از کامپوننت‌ها در سمت سرور است که باعث کاهش حجم JavaScript ارسالی به مرورگر می‌شود.",
      },
      {
        title: "تفاوت با Client Component",
        text: "کامپوننت‌های کلاینت برای تعاملات کاربری استفاده می‌شوند اما Server Components بیشتر برای دریافت داده و رندر اولیه کاربرد دارند.",
      },
    ],

    comments: [],
  },

  {
    id: 3,
    title: "بهینه‌سازی Performance در وب",
    description:
      "روش‌های افزایش سرعت سایت، کاهش زمان Load و بهبود تجربه کاربری در پروژه‌های مدرن وب.",
    image: "/images/hanieh.png",
    date: "1405/04/20",
    slug: "web-performance",
    category: "Performance",

    author: {
      name: "حانیه رحیم",
      avatar: "/images/hanieh.png",
      bio: "فعال در حوزه توسعه وب و بهینه‌سازی تجربه کاربری.",
    },

    readingTime: "۱۰ دقیقه",
    words: "۱۵۰۰ کلمه",

    tableOfContents: [
      "مقدمه",
      "بهینه‌سازی تصاویر",
      "Lazy Loading",
      "Caching",
      "جمع‌بندی",
    ],

    content: [
      {
        title: "بهینه‌سازی تصاویر",
        text: "تصاویر بخش بزرگی از حجم صفحات وب را تشکیل می‌دهند. استفاده از فرمت‌های جدید مانند WebP باعث کاهش حجم صفحات می‌شود.",
      },
      {
        title: "Lazy Loading",
        text: "با بارگذاری تنبل می‌توان منابع غیرضروری را فقط در زمان نیاز دانلود کرد.",
      },
    ],

    comments: [],
  },

  {
    id: 4,
    title: "مقایسه TypeScript و JavaScript",
    description:
      "بررسی تفاوت‌های TypeScript و JavaScript و دلیل استفاده از TypeScript در پروژه‌های بزرگ.",
    image: "/images/hanieh.png",
    date: "1405/04/12",
    slug: "typescript-vs-javascript",
    category: "TypeScript",

    author: {
      name: "حانیه رحیم",
      avatar: "/images/hanieh.png",
      bio: "توسعه‌دهنده Frontend.",
    },

    readingTime: "۷ دقیقه",
    words: "۱۱۰۰ کلمه",

    tableOfContents: [
      "JavaScript",
      "TypeScript",
      "مزایا",
      "انتخاب مناسب",
    ],

    content: [
      {
        title: "TypeScript چیست؟",
        text: "TypeScript نسخه توسعه‌یافته JavaScript است که قابلیت Type Safety را به پروژه اضافه می‌کند.",
      },
    ],

    comments: [],
  },

  {
    id: 5,
    title: "آشنایی با Tailwind CSS",
    description:
      "چگونه با Tailwind CSS رابط‌های کاربری سریع و مدرن طراحی کنیم.",
    image: "/images/hanieh.png",
    date: "1405/03/28",
    slug: "learn-tailwind-css",
    category: "CSS",

    author: {
      name: "حانیه رحیم",
      avatar: "/images/hanieh.png",
      bio: "علاقه‌مند به طراحی UI مدرن.",
    },

    readingTime: "۵ دقیقه",
    words: "۸۰۰ کلمه",

    tableOfContents: [
      "Tailwind چیست؟",
      "Utility Class",
      "Responsive Design",
    ],

    content: [
      {
        title: "Tailwind چیست؟",
        text: "Tailwind یک فریمورک CSS مبتنی بر Utility Class است که سرعت طراحی رابط کاربری را افزایش می‌دهد.",
      },
    ],

    comments: [],
  },

  {
    id: 6,
    title: "مدیریت State در React",
    description:
      "بررسی روش‌های مختلف مدیریت State در React و ابزارهای محبوب آن.",
    image: "/images/hanieh.png",
    date: "1405/03/15",
    slug: "react-state-management",
    category: "React",

    author: {
      name: "حانیه رحیم",
      avatar: "/images/hanieh.png",
      bio: "Frontend Developer",
    },

    readingTime: "۹ دقیقه",
    words: "۱۳۰۰ کلمه",

    tableOfContents: [
      "State چیست؟",
      "Context API",
      "Redux",
      "React Query",
    ],

    content: [
      {
        title: "State چیست؟",
        text: "State اطلاعاتی است که وضعیت فعلی یک کامپوننت یا برنامه را نگهداری می‌کند.",
      },
    ],

    comments: [],
  },

  {
    id: 7,
    title: "معماری مناسب برای پروژه‌های Frontend",
    description:
      "اصول ساختاردهی پروژه‌های React و Next.js برای پروژه‌های بزرگ.",
    image: "/images/hanieh.png",
    date: "1405/02/25",
    slug: "frontend-architecture",
    category: "Architecture",

    author: {
      name: "حانیه رحیم",
      avatar: "/images/hanieh.png",
      bio: "توسعه‌دهنده نرم‌افزار",
    },

    readingTime: "۱۲ دقیقه",
    words: "۲۰۰۰ کلمه",

    tableOfContents: [
      "Component Structure",
      "Folder Architecture",
      "Scalable Code",
    ],

    content: [
      {
        title: "ساختار پروژه",
        text: "یک معماری مناسب باعث افزایش خوانایی، توسعه‌پذیری و نگهداری بهتر پروژه می‌شود.",
      },
    ],

    comments: [],
  },

  {
    id: 8,
    title: "اهمیت SEO در پروژه‌های Next.js",
    description:
      "بررسی تکنیک‌های بهبود SEO در Next.js و ساخت سایت‌های بهینه برای موتورهای جستجو.",
    image: "/images/hanieh.png",
    date: "1405/02/10",
    slug: "nextjs-seo-guide",
    category: "SEO",

    author: {
      name: "حانیه رحیم",
      avatar: "/images/hanieh.png",
      bio: "Frontend Developer",
    },

    readingTime: "۸ دقیقه",
    words: "۱۲۰۰ کلمه",

    tableOfContents: [
      "SEO چیست؟",
      "Metadata",
      "Server Rendering",
      "Optimization",
    ],

    content: [
      {
        title: "SEO در Next.js",
        text: "Next.js امکانات مختلفی برای ساخت صفحات بهینه و قابل ایندکس شدن توسط موتورهای جستجو فراهم می‌کند.",
      },
    ],

    comments: [],
  },
];

export async function GET() {
  return Response.json({
    success: true,
    data: blogs,
  });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();

    if (!body.title || !body.description) {
      return Response.json(
        {
          success: false,
          message: "عنوان و توضیحات مقاله الزامی هستند",
        },
        {
          status: 400,
        },
      );
    }

    const newBlog: Blog = {
      id: Date.now(),

      title: body.title,

      description: body.description,

      image: body.image ?? "/images/hanieh.png",

      date: body.date ?? new Date().toLocaleDateString("fa-IR"),

      slug:
        body.slug ??
        `blog-${Date.now()}`,

      category: body.category ?? "عمومی",

      author: body.author ?? {
        name: "حانیه رحیم",
        avatar: "/images/hanieh.png",
        bio: "توسعه‌دهنده فرانت‌اند علاقه‌مند به ساخت تجربه‌های کاربری سریع و مدرن.",
      },

      readingTime: body.readingTime ?? "۵ دقیقه",

      words: body.words ?? "۰ کلمه",

      content: body.content ?? [],

      tableOfContents: body.tableOfContents ?? [],

      comments: body.comments ?? [],
    };

    blogs.push(newBlog);

    return Response.json(
      {
        success: true,
        message: "مقاله با موفقیت ساخته شد",
        data: newBlog,
      },
      {
        status: 201,
      },
    );
  } catch {
    return Response.json(
      {
        success: false,
        message: "اطلاعات ارسال‌شده معتبر نیست",
      },
      {
        status: 400,
      },
    );
  }
}