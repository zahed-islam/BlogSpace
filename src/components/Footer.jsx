export default function Footer() {
  return (
    <footer id="footer" className="mt-16 border-t border-slate-200 bg-white">
      <div className="mx-auto max-w-7xl px-5 py-8 text-center">
        <p className="text-lg font-bold text-slate-800">
          Blog<span className="text-indigo-600">Space.</span>
        </p>
        <p className="mt-2 text-sm text-slate-500">
          Stories, ideas and inspiration for curious minds.
        </p>
        <p className="mt-5 text-xs text-slate-400">
          © {new Date().getFullYear()} BlogSpace Reserve All Rights.
        </p>
      </div>
    </footer>
  );
}
