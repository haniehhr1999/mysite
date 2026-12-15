import type { Blog } from "@/types/blog";

export type { Blog } from "@/types/blog";

const AUTHOR = {
  name: "حانیه رحیم",
  avatar: "/images/hanieh.png",
  bio: "حانیه رحیم — توسعه‌دهنده فرانت‌اند متخصص React، Next.js و TypeScript.",
} as const;

export const blogs: Blog[] = [
  {
    id: 1,
    title: "SSR، SSG و ISR در Next.js؛ کدام را واقعاً انتخاب کنیم؟",
    description:
      "راهنمای عملی تصمیم‌گیری بین Server Rendering، Static Generation و Incremental Static Regeneration با مثال‌های واقعی پروژه‌های فرانت‌اند.",
    image: "/images/blog/uploads/1797331355716-8d731aa7.jpg",
    date: "1404/09/20",
    slug: "nextjs-ssr-ssg-isr-decision-guide",
    category: "Next.js",
    author: AUTHOR,
    readingTime: "۹ دقیقه",
    words: "۱۶۸۰ کلمه",
    tableOfContents: [
      "مشکل واقعی چیست؟",
      "سه مدل رندر به‌زبان ساده",
      "جدول تصمیم‌گیری",
      "اشتباهات رایج",
      "جمع‌بندی",
    ],
    content: [],
    contentHtml: `
<p>اگر فقط یک سؤال در پروژه‌های Next.js بیشترین بحث را ایجاد کند، همین است: صفحه باید SSR باشد، SSG، یا ISR؟ جواب درست معمولاً «بستگی دارد» نیست؛ جواب درست یک <strong>قانون تصمیم</strong> است.</p>

<h2>مشکل واقعی چیست؟</h2>
<p>خیلی از تیم‌ها همه‌چیز را SSR می‌کنند چون «داده داینامیک است»، یا همه‌چیز را SSG می‌کنند چون «سریع‌تر است». نتیجه؟ یا سرور بی‌جهت شلوغ می‌شود، یا محتوا کهنه می‌ماند، یا Core Web Vitals خراب می‌شود.</p>
<blockquote><p>قانون من: اول بپرس محتوا چند وقت یک‌بار عوض می‌شود، بعد بپرس برای هر کاربر فرق دارد یا نه.</p></blockquote>

<h2>سه مدل رندر به‌زبان ساده</h2>
<h3>SSR (Server-Side Rendering)</h3>
<p>هر درخواست، یک HTML تازه از سرور می‌گیرد. مناسب داشبورد، پنل ادمین، صفحات لاگین‌شده و هر جایی که داده به کاربر وابسته است.</p>
<pre><code>// app/dashboard/page.tsx
export const dynamic = 'force-dynamic';

export default async function Dashboard() {
  const data = await fetchUserDashboard();
  return &lt;DashboardView data={data} /&gt;;
}</code></pre>

<h3>SSG (Static Site Generation)</h3>
<p>صفحه هنگام بیلد ساخته می‌شود و مثل فایل استاتیک سرو می‌شود. عالی برای لندینگ، درباره ما، مستندات ثابت و مقالاتی که کمتر تغییر می‌کنند.</p>

<h3>ISR (Incremental Static Regeneration)</h3>
<p>ترکیب بهترین‌های هر دو: صفحه استاتیک است، اما بعد از یک بازه زمانی (مثلاً ۶۰ ثانیه) در پس‌زمینه تازه می‌شود. برای بلاگ، لیست محصولات و صفحات بازاریابی عالی است.</p>
<pre><code>export const revalidate = 60; // هر ۶۰ ثانیه امکان تازه‌سازی</code></pre>

<h2>جدول تصمیم‌گیری</h2>
<ul>
<li><strong>داده مخصوص کاربر</strong> → SSR / dynamic</li>
<li><strong>محتوای عمومی + تغییر گاه‌به‌گاه</strong> → ISR</li>
<li><strong>محتوای تقریباً ثابت</strong> → SSG</li>
<li><strong>SEO مهم + سرعت اول بازدید</strong> → SSG یا ISR، نه CSR خالص</li>
</ul>

<h2>اشتباهات رایج</h2>
<ol>
<li>استفاده از <code>useEffect</code> برای دیتای مهم SEO</li>
<li>SSR کردن کل سایت بدون نیاز واقعی</li>
<li>فراموش کردن <code>revalidate</code> و ماندن روی محتوای مرده</li>
<li>گذاشتن secretها در Client Component</li>
</ol>

<h2>جمع‌بندی</h2>
<p>Next.js قدرت رندر انعطاف‌پذیر دارد؛ قدرت واقعی‌اش وقتی دیده می‌شود که برای هر صفحه یک استراتژی آگاهانه انتخاب کنی. در سایت شخصی خودم صفحات درباره و پروژه‌ها بیشتر استاتیک‌اند، بلاگ با ISR، و پنل مدیریت کاملاً داینامیک.</p>
`,
    comments: [
      {
        id: 1,
        name: "سارا نوری",
        avatar: "/images/hanieh.png",
        date: "1404/09/21",
        text: "جدول تصمیم‌گیری‌ت عالی بود؛ دقیقاً چیزی بود که توی تیم بحثش را داشتیم.",
      },
    ],
    status: "published",
  },

  {
    id: 2,
    title: "React Server Components در عمل؛ کجا Server، کجا Client؟",
    description:
      "از تئوری عبور می‌کنیم و با الگوهای واقعی نشان می‌دهیم چه چیزی باید Server Component بماند و چه چیزی Client Component شود.",
    image: "/images/blog/uploads/1797331329571-6964c4d9.jpg",
    date: "1404/09/18",
    slug: "react-server-components-in-practice",
    category: "React",
    author: AUTHOR,
    readingTime: "۸ دقیقه",
    words: "۱۴۵۰ کلمه",
    tableOfContents: [
      "چرا RSC مهم شد؟",
      "قانون طلایی مرزبندی",
      "الگوی Composition",
      "چه کارهایی را روی کلاینت نگه داریم",
      "جمع‌بندی",
    ],
    content: [],
    contentHtml: `
<p>Server Components فقط یک فیچر Next.js نیست؛ تغییر مدل ذهنی ساخت UI است. اگر مرز Server/Client را درست نکشی، یا باندل باد می‌کند یا تعاملات می‌شکنند.</p>

<h2>چرا RSC مهم شد؟</h2>
<p>در مدل قدیمی تقریباً همه‌چیز Client بود: داده می‌آمد، state می‌ساختیم، و JavaScript زیادی به مرورگر می‌فرستادیم. با RSC می‌توانی بخش‌های سنگینِ بدون تعامل را روی سرور نگه داری و فقط جزیره‌های تعاملی را hydrate کنی.</p>

<h2>قانون طلایی مرزبندی</h2>
<ul>
<li>اگر به <code>useState</code>، <code>useEffect</code>، event handler یا browser API نیاز داری → Client</li>
<li>اگر فقط fetch، خواندن DB، یا رندر محتواست → Server</li>
<li>اگر شک داری، پیش‌فرض را Server بگذار و فقط جایی که لازم است <code>"use client"</code> بزن</li>
</ul>

<h2>الگوی Composition</h2>
<p>اشتباه رایج: کل صفحه را Client کردن فقط برای یک دکمه. درست‌تر این است که صفحه Server بماند و فقط ویجت تعاملی Client شود.</p>
<pre><code>// Server Component
export default async function ArticlePage() {
  const article = await getArticle();
  return (
    &lt;article&gt;
      &lt;h1&gt;{article.title}&lt;/h1&gt;
      &lt;LikeButton id={article.id} /&gt; {/* Client */}
    &lt;/article&gt;
  );
}</code></pre>

<h2>چه کارهایی را روی کلاینت نگه داریم</h2>
<ol>
<li>فرم‌های پیچیده با validation زنده</li>
<li>انیمیشن و gesture</li>
<li>تم تاریک/روشن مبتنی بر localStorage</li>
<li>کامپوننت‌های مبتنی بر window/document</li>
</ol>
<blockquote><p>نکته: پاس دادن children از Server به Client یکی از قوی‌ترین الگوهاست؛ باندل کوچک می‌ماند و ساختار تمیز.</p></blockquote>

<h2>جمع‌بندی</h2>
<p>RSC یعنی کمتر JS، رندر سریع‌تر، و معماری تمیزتر — به شرطی که Client را استثنا بدانی نه قانون پیش‌فرض.</p>
`,
    comments: [],
    status: "published",
  },

  {
    id: 3,
    title: "TypeScript برای React Developerها؛ تایپ‌هایی که واقعاً به درد می‌خورند",
    description:
      "به‌جای تئوری خشک، سراغ Props امن، API response typing، Discriminated Unions و الگوهایی می‌رویم که باگ‌های واقعی را قبل از ران‌تایم می‌گیرند.",
    image: "/images/blog/uploads/1797331291101-408727f4.jpg",
    date: "1404/09/15",
    slug: "typescript-for-react-developers",
    category: "TypeScript",
    author: AUTHOR,
    readingTime: "۱۰ دقیقه",
    words: "۱۷۲۰ کلمه",
    tableOfContents: [
      "چرا any دشمن پنهان است",
      "تایپ کردن Props درست",
      "Discriminated Unions",
      "تایپ پاسخ API",
      "جمع‌بندی",
    ],
    content: [],
    contentHtml: `
<p>خیلی‌ها TypeScript را نصب می‌کنند ولی هنوز مثل JavaScript می‌نویسند: <code>any</code> همه‌جا، assertionهای بی‌دلیل، و تایپ‌هایی که فقط ظاهر پروژه را حرفه‌ای می‌کند. این مقاله درباره تایپ‌هایی است که واقعاً جلوی باگ را می‌گیرند.</p>

<h2>چرا any دشمن پنهان است</h2>
<p><code>any</code> کامپایلر را خاموش می‌کند. اگر مجبوری، حداقل <code>unknown</code> بگیر و با type guard باریک کن. هدف TypeScript حذف حدس در زمان اجراست.</p>

<h2>تایپ کردن Props درست</h2>
<pre><code>type ButtonProps = {
  variant: 'primary' | 'ghost';
  loading?: boolean;
  onClick?: () => void;
  children: React.ReactNode;
};

export function Button({ variant, loading, onClick, children }: ButtonProps) {
  return (
    &lt;button data-variant={variant} disabled={loading} onClick={onClick}&gt;
      {children}
    &lt;/button&gt;
  );
}</code></pre>
<p>به‌جای <code>string</code> برای variant، از union استفاده کن تا autocomplete و safety واقعی داشته باشی.</p>

<h2>Discriminated Unions</h2>
<p>برای stateهای ناسازگار (مثل loading / success / error) این الگو طلاست:</p>
<pre><code>type AsyncState&lt;T&gt; =
  | { status: 'idle' }
  | { status: 'loading' }
  | { status: 'success'; data: T }
  | { status: 'error'; message: string };</code></pre>
<p>حالا اگر <code>status === 'success'</code> باشد، TypeScript می‌داند <code>data</code> وجود دارد — بدون optional chainingهای ترسناک.</p>

<h2>تایپ پاسخ API</h2>
<ul>
<li>اسکیما را در یک لایه <code>types/</code> متمرکز کن</li>
<li>برای فرم و API از Zod برای parse در مرز سیستم استفاده کن</li>
<li>هرگز به shape داده از بک‌اند «اعتماد کور» نکن</li>
</ul>

<h2>جمع‌بندی</h2>
<p>TypeScript خوب یعنی مدل دامنه را در تایپ منعکس کنی. وقتی unionها، Props سخت‌گیر و validation مرزی داشته باشی، ریفکتور ترسناک نیست — لذت‌بخش است.</p>
`,
    comments: [
      {
        id: 2,
        name: "امیر حسینی",
        avatar: "/images/hanieh.png",
        date: "1404/09/16",
        text: "Discriminated Unions را تازه فهمیدم چرا این‌قدر مهمه. دمت گرم.",
      },
    ],
    status: "published",
  },

  {
    id: 4,
    title: "RTL فارسی در Next.js و Tailwind؛ فونت، جهت و تله‌های پنهان",
    description:
      "چطور یک تجربه کاملاً راست‌چین، خوانا و پایدار برای کاربران فارسی بسازیم — از dir و فونت تا spacing آینه‌ای و کامپوننت‌های شکننده.",
    image: "/images/blog/uploads/1797331247704-0f564e66.jpg",
    date: "1404/09/12",
    slug: "nextjs-tailwind-persian-rtl",
    category: "CSS",
    author: AUTHOR,
    readingTime: "۷ دقیقه",
    words: "۱۳۲۰ کلمه",
    tableOfContents: [
      "RTL فقط dir=rtl نیست",
      "فونت فارسی درست",
      "Utilityهای منطقی در Tailwind",
      "کامپوننت‌هایی که می‌شکنند",
      "چک‌لیست انتشار",
    ],
    content: [],
    contentHtml: `
<p>ساخت UI فارسی فقط ترجمه متن نیست. اگر spacing، آیکون‌ها، اسلایدرها و فونت را درست نچینی، سایت «انگلیسیِ برعکس‌شده» به نظر می‌رسد نه محصول فارسی واقعی.</p>

<h2>RTL فقط dir=rtl نیست</h2>
<p>باید <code>lang</code> و <code>dir</code> را در سطح سند درست تنظیم کنی، و برای سایت دو زبانه (مثل همین پورتفولیو) بر اساس locale سوییچ کنی. در غیر این صورت اسکرین ریدر و موتور جستجو سیگنال اشتباه می‌گیرند.</p>

<h2>فونت فارسی درست</h2>
<ul>
<li>فونت نمایشی و متن را جدا کن (display vs body)</li>
<li>وزن‌های غیرضروری را لود نکن؛ LCP را خراب می‌کنند</li>
<li><code>font-display: swap</code> را جدی بگیر</li>
<li>اعداد؛ گاهی <code>font-feature-settings</code> یا فونت با ارقام فارسی لازم است</li>
</ul>

<h2>Utilityهای منطقی در Tailwind</h2>
<p>به‌جای <code>ml-4</code> و <code>pl-6</code>، از نسخه‌های منطقی استفاده کن:</p>
<pre><code>className="ms-4 ps-6 text-start"</code></pre>
<p>این کلاس‌ها در LTR و RTL درست رفتار می‌کنند و دوگانه‌سازی استایل را کم می‌کنند.</p>

<h2>کامپوننت‌هایی که می‌شکنند</h2>
<ol>
<li>کاروسل‌ها و swipe direction</li>
<li>آیکون‌های فلش که آینه نشده‌اند</li>
<li>Toast و Drawer با موقعیت fixed</li>
<li>Editorهای rich text مثل TipTap</li>
</ol>
<blockquote><p>در پروژه وانیلا و همین سایت، RTL را از روز اول در layout گذاشتم؛ retrofit کردن بعداً هزینه‌بر است.</p></blockquote>

<h2>چک‌لیست انتشار</h2>
<ul>
<li>صفحه در موبایل و دسکتاپ با فونت فارسی خوانا است؟</li>
<li>margin/padding آینه‌ای درست‌اند؟</li>
<li>فرم‌ها، مودال‌ها و منو در RTL نمی‌پرند؟</li>
<li>محتوای انگلیسی وسط صفحه فارسی قاطی جهت نشده؟</li>
</ul>
`,
    comments: [],
    status: "published",
  },

  {
    id: 5,
    title: "پورتفولیو فرانت‌اند که استخدام می‌کند؛ نه فقط قشنگ است",
    description:
      "چه چیزهایی در سایت شخصی یک Frontend Developer توجه جذب می‌کند، چه چیزهایی نویز است، و چطور مقاله و پروژه را به مسیر شغلی وصل کنیم.",
    image: "/images/blog/uploads/1797331194401-3f19500b.jpg",
    date: "1404/09/08",
    slug: "frontend-portfolio-that-gets-hired",
    category: "کاریر",
    author: AUTHOR,
    readingTime: "۶ دقیقه",
    words: "۱۱۸۰ کلمه",
    tableOfContents: [
      "استخدام‌کننده در ۳۰ ثانیه چه می‌بیند؟",
      "سه لایه ضروری پورتفولیو",
      "پروژه را چطور روایت کنیم",
      "محتوا به‌عنوان سیگنال تخصص",
      "جمع‌بندی",
    ],
    content: [],
    contentHtml: `
<p>پورتفولیو قشنگ زیاد است. پورتفولیویی که در ۳۰ ثانیه بگوید «این فرد مشکل واقعی را حل می‌کند» کمیاب است. اگر هدفت رشد شغلی است، سایت شخصی باید مثل یک کیس‌استادی جمع‌وجور کار کند.</p>

<h2>استخدام‌کننده در ۳۰ ثانیه چه می‌بیند؟</h2>
<ol>
<li>تو کی هستی و روی چه استکی قوی هستی</li>
<li>۲–۳ پروژه واقعی با نتیجه مشخص</li>
<li>نشانه‌های کیفیت: سرعت، دسترسی‌پذیری، کد تمیز، نوشته‌های فنی</li>
</ol>
<p>اگر هیرو پر از آمار و بج و انیمیشن باشد ولی پیام اصلی گم شود، باختی.</p>

<h2>سه لایه ضروری پورتفولیو</h2>
<ul>
<li><strong>هویت:</strong> نام، نقش، یک جمله ارزش</li>
<li><strong>اثبات:</strong> پروژه‌ها + لینک دمو/گیت‌هاب</li>
<li><strong>عمق:</strong> مقالات و توضیح تصمیم‌های فنی</li>
</ul>

<h2>پروژه را چطور روایت کنیم</h2>
<p>به‌جای «یک فروشگاه با Next.js ساختم»، بنویس:</p>
<blockquote><p>فروشگاه محتوایی فارسی با کاتالوگ، مجله آموزشی و پنل ادمین — تمرکز روی RTL، SEO و مدیریت محتوا با TipTap.</p></blockquote>
<p>مشکل، محدودیت، تصمیم فنی، و نتیجه را بگو. همین روایت، مصاحبه را نیمه‌آماده می‌کند.</p>

<h2>محتوا به‌عنوان سیگنال تخصص</h2>
<p>مقاله خوب سه کار می‌کند: ترافیک می‌آورد، تخصص را ثابت می‌کند، و کلمات کلیدی اسم + مهارت را تقویت می‌کند. نیازی به روزی یک پست نیست؛ نیاز به پست‌های دقیق و قابل ارجاع داری.</p>

<h2>جمع‌بندی</h2>
<p>سایت شخصی ویترین است، نه موزه انیمیشن. کم‌حرف، واضح، و متصل به کارهای واقعی باش — بقیه خودش می‌آید.</p>
`,
    comments: [],
    status: "published",
  },

  {
    id: 6,
    title: "کیس‌استادی وانیلا: از ایده تا فروشگاه Next.js با پنل TipTap",
    description:
      "پشت‌صحنه ساخت فروشگاه کیک و شیرینی خانگی با کاتالوگ، مجله آموزشی، نظرات و پنل مدیریت — درس‌هایی از RTL، SEO و معماری فرانت.",
    image: "/images/blog/uploads/1797331144408-969bdac9.jpg",
    date: "1404/09/05",
    slug: "case-study-vanilla-nextjs-store",
    category: "پروژه",
    author: AUTHOR,
    readingTime: "۱۱ دقیقه",
    words: "۱۹۵۰ کلمه",
    tableOfContents: [
      "صورت مسئله",
      "انتخاب استک",
      "معماری صفحات",
      "چالش‌های واقعی",
      "نتیجه و درس‌ها",
    ],
    content: [],
    contentHtml: `
<p>وانیلا فقط یک دمو قشنگ نبود؛ می‌خواستم یک فروشگاه محتوایی فارسی بسازم که هم مشتری نهایی راحت بخرد/بخواند، هم صاحب کسب‌وکار بدون دردسر محتوا را مدیریت کند.</p>

<h2>صورت مسئله</h2>
<ul>
<li>کاتالوگ محصولات با جزئیات جذاب</li>
<li>مجله آموزشی برای جذب ترافیک و اعتماد</li>
<li>سیستم نظرات</li>
<li>پنل ادمین محافظت‌شده برای محتوا و کاتالوگ</li>
<li>تجربه کامل RTL و فارسی</li>
</ul>

<h2>انتخاب استک</h2>
<p><strong>Next.js + React + TypeScript + Tailwind + TipTap</strong>. دلیلها ساده بودند: SEO قوی، DX خوب، و ادیتور غنی برای مجله بدون ساخت CMS از صفر.</p>

<h2>معماری صفحات</h2>
<ol>
<li>فروت‌استور عمومی: سریع، قابل ایندکس، تمرکز روی تبدیل</li>
<li>مجله: محتوای بلند با ساختار هدینگ و لینک داخلی</li>
<li>ادمین: داینامیک، احراز هویت، فرم‌های پیچیده</li>
</ol>
<p>این تفکیک باعث شد استراتژی رندر هر بخش شفاف بماند و باندل کلاینت بی‌خودی بزرگ نشود.</p>

<h2>چالش‌های واقعی</h2>
<h3>۱) RTL و ادیتور</h3>
<p>TipTap و بعضی کنترل‌ها پیش‌فرض LTR دارند. باید جهت، placeholder و استایل پروسه‌میرور را برای فارسی تنظیم می‌کردم.</p>
<h3>۲) تصویر و پرفورمنس</h3>
<p>محصولات غذایی بدون تصویر خوب نمی‌فروشند؛ پس بهینه‌سازی تصویر و LCP اولویت شد.</p>
<h3>۳) مدل محتوا</h3>
<p>جدا کردن «محصول» از «مقاله مجله» از روز اول جلوی درهم‌ریختگی دیتامدل را گرفت.</p>

<blockquote><p>دمو زنده: <a href="https://vanilla-seven-brown.vercel.app" target="_blank" rel="noreferrer">vanilla-seven-brown.vercel.app</a></p></blockquote>

<h2>نتیجه و درس‌ها</h2>
<ul>
<li>اول محصول و محتوا را مدل کن، بعد UI را براق کن</li>
<li>RTL را فیچر اضافی ندان؛ از اسکلت پروژه ببین</li>
<li>پنل ادمین را مثل محصول جدا طراحی کن، نه صفحه اضافی</li>
<li>کیس‌استادی بنویس؛ پروژه بدون روایت نصف قدرت جذبش را از دست می‌دهد</li>
</ul>
`,
    comments: [
      {
        id: 3,
        name: "نگین رضایی",
        avatar: "/images/hanieh.png",
        date: "1404/09/06",
        text: "کیس‌استادی‌ها خیلی کم‌اند توی بلاگ‌های فارسی. این یکی واقعاً کاربردی بود.",
      },
    ],
    status: "published",
  },
];
