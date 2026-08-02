import Image from "next/image";
import Link from "next/link";

interface BlogsCardProps {
  title: string;
  description: string;
  image: string;
  date: string;
  slug: string;
}


const BlogsCard = ({
  title,
  description,
  image,
  date,
  slug,
}: BlogsCardProps) => {
  return (
    <article
      className="
      group
      overflow-hidden
      rounded-2xl
      border
      border-gray-200
      bg-white
      shadow-sm
      transition-all
      duration-300
      hover:-translate-y-2
      hover:shadow-xl
      "
    >

      {/* Image */}

      <div className="relative h-52 overflow-hidden">

        <Image
          src={image}
          alt={title}
          fill
          className="
          object-cover
          transition-transform
          duration-500
          group-hover:scale-110
          "
        />

      </div>


      <div className="p-5">


        {/* Date */}

        <div className="
        mb-3
        text-sm
        text-blue-600
        ">
          {date}
        </div>


        {/* Title */}

        <h2
          className="
          mb-3
          text-xl
          font-bold
          text-gray-900
          line-clamp-2
          "
        >
          {title}
        </h2>



        {/* Description */}

        <p
          className="
          mb-5
          text-sm
          leading-7
          text-gray-600
          line-clamp-3
          "
        >
          {description}
        </p>



        {/* Button */}

        <Link
          href={`/fa/blogs/${slug}`}
          className="
          inline-flex
          items-center
          rounded-xl
          bg-blue-600
          px-5
          py-2.5
          text-sm
          font-medium
          text-white
          transition
          hover:bg-blue-700
          "
        >
          مطالعه مقاله
        </Link>


      </div>


    </article>
  );
};


export default BlogsCard;