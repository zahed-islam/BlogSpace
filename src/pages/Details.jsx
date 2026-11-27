import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

export default function Details() {
  const { id } = useParams();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();
    async function fetchPost() {
      try {
        setLoading(true);
        setError("");
        const response = await fetch(
          `https://jsonplaceholder.typicode.com/posts/${id}`,
          { signal: controller.signal },
        );
        if (!response.ok) throw new Error("Post not found");
        const data = await response.json();
        setPost(data);
      } catch (err) {
        if (err.name !== "AbortError")
          setError(
            "এই Blog টি পাওয়া যায়নি অথবা API থেকে Data আনা সম্ভব হচ্ছে না।",
          );
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }
    fetchPost();
    return () => controller.abort();
  }, [id]);

  return (
    <main className="mx-auto min-h-[60vh] max-w-4xl px-5 py-12 md:py-16">
      <Link
        to="/"
        className="inline-flex items-center gap-2 text-sm font-bold text-indigo-600 hover:text-indigo-800"
      >
        ← Back to Home
      </Link>
      {loading && (
        <div className="mt-8 rounded-xl bg-indigo-50 p-6 text-center text-indigo-700">
          Loading blog details…
        </div>
      )}
      {error && (
        <div
          role="alert"
          className="mt-8 rounded-xl bg-red-50 p-6 text-red-700"
        >
          {error}
        </div>
      )}
      {!loading && !error && post && (
        <article className="mt-8 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10">
          <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-bold uppercase tracking-wide text-indigo-600">
            Article · Post #{post.id}
          </span>
          <h1 className="mt-5 text-3xl font-black leading-tight text-slate-900 md:text-5xl capitalize">
            {post.title}
          </h1>
          <div className="mt-6 flex items-center gap-3 border-b border-slate-100 pb-6">
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-indigo-100 font-black text-indigo-700">
              A
            </div>
            <div>
              <p className="font-semibold text-slate-800">
                Author #{post.userId}
              </p>
              <p className="text-sm text-slate-500">Blog contributor</p>
            </div>
          </div>
          <p className="mt-8 whitespace-pre-line text-base leading-8 text-slate-700 md:text-lg">
            {post.body}
          </p>
        </article>
      )}
    </main>
  );
}
