import BlogsCard from "@/components/BlogsCard";
import { blogs } from "@/data/blog";


export default function BlogsPage() {

  return (
    <main className="
    min-h-screen
    bg-gray-50
    py-20
    ">

      <section className="
      container
      mx-auto
      px-5
      ">


        <h1
          className="
          mb-12
          text-center
          text-4xl
          font-bold
          text-gray-900
          "
        >
          مقالات
        </h1>



        <div
          className="
          grid
          gap-8
          md:grid-cols-2
          lg:grid-cols-4
          "
        >

          {
            blogs.map((blog)=>(
              <BlogsCard
                key={blog.id}
                {...blog}
              />
            ))
          }


        </div>


      </section>


    </main>
  );
}