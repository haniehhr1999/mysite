import Image from "next/image";
import { blogs } from "@/data/blog";

interface Props {
  params: Promise<{
    locale: string;
    slug: string;
  }>;
}

export default async function BlogDetail({ params }: Props) {
  const { slug } = await params;

  const blog = blogs.find((item) => item.slug === slug);

  if (!blog) {
    return <div className="py-20 text-center">مقاله پیدا نشد</div>;
  }

  return (
    <main
      className="
bg-gray-50
py-16
"
    >
      <div
        className="
container
mx-auto
grid
grid-cols-1
lg:grid-cols-4
gap-8
px-5
"
      >
        

        {/* Article */}

        <article
          className="
lg:col-span-3
rounded-2xl
bg-white
p-6
shadow-sm
"
        >
          <span
            className="
rounded-full
bg-blue-100
px-4
py-2
text-sm
text-blue-600
"
          >
            {blog.category}
          </span>

          <h1
            className="
mt-6
text-3xl
font-bold
text-gray-900
"
          >
            {blog.title}
          </h1>

          <p
            className="
mt-4
text-gray-600
leading-8
"
          >
            {blog.description}
          </p>

          <div
            className="
flex
gap-6
mt-6
text-sm
text-gray-500
"
          >
            <span>✍ {blog.author.name}</span>

            <span>📅 {blog.date}</span>

            <span>⏱ {blog.readingTime}</span>
          </div>

          <Image
            src={blog.image}
            alt={blog.title}
            width={1200}
            height={500}
            className="
mt-8
rounded-2xl
"
          />

          <div
            className="
mt-10
space-y-8
"
          >
            {blog.content.map((section) => (
              <section key={section.title}>
                <h2
                  className="
text-2xl
font-bold
mb-4
border-r-4
border-blue-600
pr-3
"
                >
                  {section.title}
                </h2>

                <p
                  className="
leading-9
text-gray-700
"
                >
                  {section.text}
                </p>
              </section>
            ))}
          </div>

          {/* Comments */}

          <div
            className="
mt-14
"
          >
            <h2
              className="
text-2xl
font-bold
mb-6
"
            >
              دیدگاه‌ها ({blog.comments.length})
            </h2>

            <div
              className="
space-y-4
"
            >
              {blog.comments.map((comment) => (
                <div
                  key={comment.id}
                  className="
border
rounded-xl
p-5
"
                >
                  <div
                    className="
flex
items-center
gap-3
"
                  >
                    <Image
                      src={comment.avatar}
                      alt=""
                      width={45}
                      height={45}
                      className="rounded-full"
                    />

                    <div>
                      <h4 className="font-bold">{comment.name}</h4>

                      <span className="text-xs text-gray-500">
                        {comment.date}
                      </span>
                    </div>
                  </div>

                  <p
                    className="
mt-4
text-gray-600
"
                  >
                    {comment.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </article>


        {/* Sidebar */}

        <aside
          className="
lg:col-span-1
space-y-5
"
        >
          <div
            className="
rounded-2xl
bg-white
p-5
shadow-sm
"
          >
            <h3
              className="
font-bold
mb-5
"
            >
              فهرست مطالب
            </h3>

            <ul
              className="
space-y-3
text-sm
text-gray-600
"
            >
              {blog.tableOfContents.map((item) => (
                <li key={item}>• {item}</li>
              ))}
            </ul>
          </div>

          <div
            className="
rounded-2xl
bg-white
p-5
text-center
"
          >
            <h3 className="font-bold mb-4">درباره نویسنده</h3>

            <Image
              src={blog.author.avatar}
              alt=""
              width={80}
              height={80}
              className="
mx-auto
rounded-full
"
            />

            <h4 className="mt-3 font-bold">{blog.author.name}</h4>

            <p
              className="
text-sm
text-gray-500
mt-3
"
            >
              {blog.author.bio}
            </p>
          </div>
        </aside>
      </div>
    </main>
  );
}
