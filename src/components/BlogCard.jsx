import { Link } from "react-router-dom";

export default function BlogCard({ post }) {
  const excerpt =
    post.body.length > 110 ? `${post.body.slice(0, 110)}…` : post.body;
  return (
    <article className="group flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg">
      <div className="mb-4 flex items-center justify-between">
        <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-bold uppercase tracking-wide text-indigo-600">
          Article
        </span>
        <span className="text-xs text-slate-400">Post #{post.id}</span>
      </div>
      <h2 className="text-xl font-bold leading-snug text-slate-800 capitalize group-hover:text-indigo-600">
        {post.title}
      </h2>
      <p className="mt-3 flex-1 text-sm leading-7 text-slate-600">{excerpt}</p>
      <Link
        to={`/posts/${post.id}`}
        className="mt-6 inline-flex w-fit items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700"
      >
        Read Details <span aria-hidden="true">→</span>
      </Link>
    </article>
  );
}
