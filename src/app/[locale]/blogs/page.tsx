"use client";

import { useEffect, useState } from "react";

import BlogsCard from "@/components/BlogsCard";
import { getBlogs } from "@/services";
import { getApiErrorMessage } from "@/lib/getApiErrorMessage";

import type { Blog } from "@/types/blog";

export default function BlogsPage() {
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let isMounted = true;

    getBlogs()
      .then((blogsData) => {
        if (!isMounted) {
          return;
        }

        setBlogs(blogsData);
      })
      .catch((error: unknown) => {
        if (!isMounted) {
          return;
        }

        setError(getApiErrorMessage(error));
      })
      .finally(() => {
        if (!isMounted) {
          return;
        }

        setLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, []);

  const handleRetry = async () => {
    try {
      setLoading(true);
      setError("");

      const blogsData = await getBlogs();

      setBlogs(blogsData);
    } catch (error: unknown) {
      setError(getApiErrorMessage(error));
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-gray-50 py-20">
      <section className="container mx-auto px-5">
        <h1 className="mb-12 text-center text-4xl font-bold text-gray-900">
          مقالات
        </h1>

        {loading && (
          <div className="flex min-h-72 items-center justify-center">
            <div className="text-center">
              <div
                className="
                  mx-auto
                  mb-4
                  h-10
                  w-10
                  animate-spin
                  rounded-full
                  border-4
                  border-gray-200
                  border-t-blue-600
                "
              />

              <p className="text-gray-600">
                در حال دریافت مقالات...
              </p>
            </div>
          </div>
        )}

        {!loading && error && (
          <div
            className="
              mx-auto
              max-w-xl
              rounded-2xl
              border
              border-red-200
              bg-red-50
              p-6
              text-center
            "
          >
            <p className="mb-4 text-red-700">
              {error}
            </p>

            <button
              type="button"
              onClick={handleRetry}
              className="
                rounded-xl
                bg-red-600
                px-5
                py-2.5
                font-medium
                text-white
                transition
                hover:bg-red-700
                disabled:cursor-not-allowed
                disabled:opacity-60
              "
              disabled={loading}
            >
              تلاش دوباره
            </button>
          </div>
        )}

        {!loading && !error && blogs.length === 0 && (
          <div
            className="
              rounded-2xl
              border
              border-gray-200
              bg-white
              px-6
              py-16
              text-center
              shadow-sm
            "
          >
            <h2 className="mb-2 text-xl font-semibold text-gray-900">
              هنوز مقاله‌ای وجود ندارد
            </h2>

            <p className="text-gray-500">
              به‌زودی مقاله‌های جدید در این بخش قرار می‌گیرند.
            </p>
          </div>
        )}

        {!loading && !error && blogs.length > 0 && (
          <div
            className="
              grid
              gap-8
              md:grid-cols-2
              lg:grid-cols-4
            "
          >
            {blogs.map((blog) => (
              <BlogsCard
                key={blog.id}
                {...blog}
              />
            ))}
          </div>
        )}
      </section>
    </main>
  );
}