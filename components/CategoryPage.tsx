import Image from "next/image";
import Footer from "@/components/Footer";
import Navbar from "@/components/NavBar";

export type CategoryCard = {
  title: string;
  description: string;
  tag: string;
  readTime: string;
  image: string;
};

export default function CategoryPage({
  category,
  headline,
  lead,
  highlight,
  cards,
  topics,
}: {
  category: string;
  headline: string;
  lead: string;
  highlight: string;
  cards: CategoryCard[];
  topics: string[];
}) {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <Navbar />

      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="rounded-4xl bg-slate-950 p-8 text-white shadow-2xl shadow-slate-200/70 lg:p-10">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-rose-200">Category</p>
          <h1 className="mt-3 text-3xl font-black text-white lg:text-5xl">{category}</h1>
          <p className="mt-4 max-w-3xl text-slate-200">{lead}</p>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-8 px-4 pb-10 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:px-8">
        <div className="rounded-3xl bg-white p-6 shadow-xl shadow-slate-200/70 lg:p-8">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-rose-600">Featured</p>
          <h2 className="mt-2 text-2xl font-black text-slate-900">{headline}</h2>
          <p className="mt-3 text-slate-500">{highlight}</p>

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {cards.map((item) => (
              <article key={item.title} className="overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
                <Image src={item.image} alt={item.title} width={900} height={600} className="h-40 w-full object-cover" />
                <div className="p-4">
                  <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-rose-600">{item.tag}</p>
                  <h3 className="mt-2 text-xl font-bold text-slate-900">{item.title}</h3>
                  <p className="mt-2 text-sm text-slate-500">{item.description}</p>
                  <p className="mt-3 text-xs text-slate-400">{item.readTime}</p>
                </div>
              </article>
            ))}
          </div>
        </div>

        <aside className="space-y-8">
          <div className="rounded-3xl bg-slate-900 p-6 text-white shadow-xl shadow-slate-300/60 lg:p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-rose-200">Trending topics</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {topics.map((topic) => (
                <span key={topic} className="rounded-full border border-white/10 bg-white/8 px-3 py-2 text-xs font-semibold text-slate-100">{topic}</span>
              ))}
            </div>
          </div>

          <div className="rounded-3xl bg-white p-6 shadow-xl shadow-slate-200/70 lg:p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-rose-600">Why this category matters</p>
            <p className="mt-3 text-sm text-slate-500">This page is ready for your real API later. Replace the dummy cards with live results from your chosen provider.</p>
          </div>
        </aside>
      </section>

      <Footer />
    </main>
  );
}
