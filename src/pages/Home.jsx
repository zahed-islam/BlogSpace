import { useEffect, useState } from "react";
import BlogCard from "../components/BlogCard.jsx";

export default function Home() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();
    async function fetchPosts() {
      try {
        setLoading(true);
        setError("");
        const response = await fetch(
          "https://jsonplaceholder.typicode.com/posts",
          { signal: controller.signal },
        );
        if (!response.ok)
          throw new Error(`Request failed (${response.status})`);
        const data = await response.json();
        setPosts(data);
      } catch (err) {
        if (err.name !== "AbortError")
          setError("Data not found");
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }
    fetchPosts();
    return () => controller.abort();
  }, []);

  return (
    <main>
      <section className="bg-linear-to-br from-indigo-950 via-indigo-800 to-violet-700 text-white">
        <div className="mx-auto max-w-7xl px-5 py-16 md:py-24">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-indigo-200">
            Ideas worth sharing
          </p>
          <h1 className="mt-4 max-w-3xl text-4xl font-black leading-tight md:text-6xl">
            Discover stories.
            <br />
            Explore new ideas.
          </h1>
          <p className="mt-5 max-w-xl text-base leading-7 text-indigo-100 md:text-lg">
            A collection of thoughts, conversations and stories to inspire your
            everyday life.
          </p>
          <a
            href="#posts"
            className="mt-8 inline-flex rounded-lg bg-white px-5 py-3 font-bold text-indigo-800 transition hover:bg-indigo-100"
          >
            Explore Blogs ↓
          </a>
        </div>
      </section>

      <section id="posts" className="mx-auto max-w-7xl px-5 py-14 md:py-16">
        <div className="mb-8 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-bold uppercase tracking-widest text-indigo-600">
              Our Blog
            </p>
            <h2 className="mt-2 text-3xl font-black text-slate-900">
              Latest Articles
            </h2>
          </div>
        </div>

        {loading && (
          <div className="rounded-xl border border-indigo-100 bg-indigo-50 p-6 text-center font-medium text-indigo-700">
            Loading blog posts… Please wait.
          </div>
        )}
        {error && (
          <div
            role="alert"
            className="rounded-xl border border-red-200 bg-red-50 p-6 text-center text-red-700"
          >
            {error}
            <button
              onClick={() => window.location.reload()}
              className="ml-3 font-bold underline"
            >
              Retry
            </button>
          </div>
        )}
        {!loading && !error && posts.length === 0 && (
          <p className="text-center text-slate-500">No posts found.</p>
        )}
        {!loading && !error && posts.length > 0 && (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => (
              <BlogCard key={post.id} post={post} />
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
