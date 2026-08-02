import Image from "next/image";
import Link from "next/link";

export default function AboutPage() {
  const skills = [
    "React.js",
    "Next.js",
    "TypeScript",
    "Tailwind CSS",
    "JavaScript",
    "UI/UX",
  ];

  const stats = [
    {
      number: "3+",
      title: "سال تجربه",
    },
    {
      number: "20+",
      title: "پروژه انجام شده",
    },
    {
      number: "10+",
      title: "تکنولوژی",
    },
  ];

  return (
    <main
      className="
    min-h-screen
    bg-gray-50
    overflow-hidden
    "
    >
      {/* Hero */}

      <section
        className="
      relative
      py-24
      "
      >
        {/* Background */}

        <div
          className="
        absolute
        inset-0
        -z-10
        "
        >
          <div
            className="
          absolute
          top-20
          left-20
          h-72
          w-72
          rounded-full
          bg-blue-200/40
          blur-3xl
          "
          />

          <div
            className="
          absolute
          bottom-20
          right-20
          h-72
          w-72
          rounded-full
          bg-indigo-200/40
          blur-3xl
          "
          />
        </div>

        <div
          className="
        container
        mx-auto
        px-5
        "
        >
          <div
            className="
          grid
          items-center
          gap-12
          lg:grid-cols-2
          "
          >
            {/* Text */}

            <div
              className="
            text-right
            "
            >
              <span
                className="
              inline-block
              rounded-full
              bg-blue-100
              px-5
              py-2
              text-sm
              text-blue-600
              "
              >
                Frontend Developer
              </span>

              <h1
                className="
              mt-6
              text-5xl
              font-black
              leading-tight
              text-gray-900
              "
              >
                سلام، من
                <span
                  className="
                text-blue-600
                "
                >
                  حانیه رحیم
                </span>
                هستم
              </h1>

              <p
                className="
              mt-6
              max-w-xl
              text-lg
              leading-9
              text-gray-600
              "
              >
                توسعه‌دهنده فرانت‌اند هستم و علاقه‌مندم تجربه‌های کاربری سریع،
                زیبا و مدرن با استفاده از تکنولوژی‌های روز وب ایجاد کنم. تمرکز
                اصلی من روی React، Next.js و ساخت رابط‌های کاربری حرفه‌ای است.
              </p>

              <div
                className="
              mt-8
              flex
              gap-4
              "
              >
                <Link
                  href="/contact"
                  className="
                rounded-xl
                bg-blue-600
                px-7
                py-3
                text-white
                transition
                hover:bg-blue-700
                "
                >
                  ارتباط با من
                </Link>

                <Link
                  href="/resume"
                  className="
                rounded-xl
                border
                border-blue-600
                px-7
                py-3
                text-blue-600
                transition
                hover:bg-blue-50
                "
                >
                  مشاهده رزومه
                </Link>
              </div>
            </div>

            {/* Image */}

            <div
              className="
            relative
            flex
            justify-center
            "
            >
              <div
                className="
              absolute
              h-80
              w-80
              rounded-full
              bg-blue-500/20
              blur-2xl
              "
              />

              <div
                className="
              relative
              overflow-hidden
              rounded-[40px]
              border
              border-white
              shadow-2xl
              "
              >
                <Image
                  src="/images/hanieh.png"
                  alt="Hanieh"
                  width={450}
                  height={550}
                  className="
                object-cover
                "
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}

      <section
        className="
      container
      mx-auto
      px-5
      pb-20
      "
      >
        <div
          className="
        grid
        gap-6
        md:grid-cols-3
        "
        >
          {stats.map((item) => (
            <div
              key={item.title}
              className="
            rounded-2xl
            bg-white
            p-8
            text-center
            shadow-sm
            transition
            hover:-translate-y-2
            hover:shadow-xl
            "
            >
              <h3
                className="
              text-4xl
              font-black
              text-blue-600
              "
              >
                {item.number}
              </h3>

              <p
                className="
              mt-3
              text-gray-600
              "
              >
                {item.title}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Skills */}

      <section
        className="
      container
      mx-auto
      px-5
      pb-24
      "
      >
        <div
          className="
        rounded-3xl
        bg-white
        p-10
        shadow-sm
        "
        >
          <h2
            className="
          text-3xl
          font-bold
          text-gray-900
          "
          >
            مهارت‌های من
          </h2>

          <div
            className="
          mt-8
          flex
          flex-wrap
          gap-4
          "
          >
            {skills.map((skill) => (
              <span
                key={skill}
                className="
              rounded-full
              bg-blue-50
              px-5
              py-3
              text-blue-600
              "
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
