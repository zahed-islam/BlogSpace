import { Routes, Route } from "react-router-dom";
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import Home from "./pages/Home.jsx";
import Details from "./pages/Details.jsx";

function NotFound() {
  return (
    <main className="mx-auto min-h-[60vh] max-w-7xl px-5 py-20 text-center">
      <h1 className="text-4xl font-black">404</h1>
      <p className="mt-3 text-slate-500">Page not found.</p>
      <a href="/" className="mt-6 inline-block font-bold text-indigo-600">
        Go Home
      </a>
    </main>
  );
}

export default function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/posts/:id" element={<Details />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Footer />
    </>
  );
}
