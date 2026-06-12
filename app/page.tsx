import Image from "next/image";
import Navbar from "@/components/NavBar";
import NewsCard from "@/components/NewsCard";
import Footer from "@/components/Footer";

const trendingStories = [
  {
    tag: "Economy • 5 min read",
    title: "Digital Yuan: The Shift in Global Reserve Strategy",
    text: "How centralized digital currencies are reshaping the international trade landscape.",
    image: "https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?auto=format&fit=crop&w=900&q=80",
  },
  {
    tag: "Science • 8 min read",
    title: "Mars Colony: The First 100 Days Plan Revealed",
    text: "Inside the ambitious roadmap for humanity's first permanent off-world settlement.",
    image: "https://images.unsplash.com/photo-1462331940025-496dfbfc7564?auto=format&fit=crop&w=900&q=80",
  },
  {
    tag: "Culture • 4 min read",
    title: "Esports Enters the Olympic Arena",
    text: "Virtual sports recognized as a legitimate category for future games.",
    image: "https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&w=900&q=80",
  },
];

const latestFeed = [
  {
    category: "BUSINESS",
    title: "Urban Infrastructure 2.0: Designing the Carbon-Neutral City",
    text: "Architects are pivoting to sustainable materials as cities face unprecedented climate challenges and rising sea levels.",
    author: "Sarah Jenkins",
    time: "2 hours ago",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=900&q=80",
  },
  {
    category: "LIFESTYLE",
    title: "The Rebirth of Slow Travel: Why 2024 is the Year of the Train",
    text: "From high-speed sleepers in Europe to scenic routes in Japan, luxury rail is making a significant comeback.",
    author: "Marcus Thorne",
    time: "5 hours ago",
    image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=80",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <Navbar />

      <section className="relative overflow-hidden bg-slate-950 text-white">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1495020689067-958852a7765e?auto=format&fit=crop&w=1600&q=80"
            alt="News hero"
            className="h-full w-full object-cover opacity-35"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/70 to-slate-900/30" />
        </div>

        <div className="relative mx-auto flex max-w-7xl flex-col gap-8 px-4 py-20 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-6">
            <p className="inline-flex rounded-full border border-white/15 bg-white/10 px-4 py-1 text-xs font-semibold uppercase tracking-[0.25em] text-rose-200">FEATURED REPORT</p>
            <h1 className="text-4xl font-black tracking-tight text-white sm:text-5xl lg:text-6xl">The Future of AI Regulation</h1>
            <p className="max-w-xl text-lg text-slate-200">A premium-looking newsroom layout with search, hero storytelling, featured cards, and a clean footer — ready for your real API integration.</p>
            <div className="flex flex-wrap gap-3">
              <button className="rounded-xl bg-rose-500 px-6 py-3 text-sm font-semibold text-white hover:bg-rose-600">Read full story</button>
              <button className="rounded-xl border border-white/15 bg-white/8 px-6 py-3 text-sm font-semibold text-white hover:bg-white/10">Save for later</button>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 lg:grid-cols-[1.2fr_0.8fr] lg:px-8">
        <div className="rounded-3xl bg-white p-6 shadow-xl shadow-slate-200/70 lg:p-8">
          <div className="mb-8 flex items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-rose-600">Trending Stories</p>
              <h2 className="mt-2 text-2xl font-black text-slate-900">What is moving right now</h2>
            </div>
            <button className="rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100">View all</button>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {trendingStories.map((item) => (
              <article key={item.title} className="group overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
                <Image src={item.image} alt={item.title} width={900} height={600} className="h-40 w-full object-cover transition duration-500 group-hover:scale-105" />
                <div className="p-4">
                  <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-rose-600">{item.tag}</p>
                  <h3 className="mt-2 text-xl font-bold text-slate-900">{item.title}</h3>
                  <p className="mt-2 text-sm text-slate-500">{item.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>

        <aside className="rounded-3xl bg-slate-900 p-6 text-white shadow-xl shadow-slate-300/60 lg:p-8">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-rose-200">Search</p>
          <h3 className="mt-2 text-xl font-black">Find a story</h3>
          <div className="mt-6 rounded-2xl border border-white/10 bg-white/5 p-4">
            <label className="text-sm text-slate-200">Search news</label>
            <div className="mt-3 flex items-center gap-3 rounded-2xl border border-white/10 bg-slate-950 px-3 py-3">
              <svg viewBox="0 0 24 24" className="h-5 w-5 text-slate-400" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 21l-4.35-4.35" /><circle cx="11" cy="11" r="6" /></svg>
              <input type="text" placeholder="Search topics or authors" className="w-full border-0 bg-transparent text-sm text-white outline-none placeholder:text-slate-400" />
            </div>
          </div>
          <div className="mt-6 space-y-3">
            {['Technology', 'Business', 'Sports', 'Politics'].map((chip) => (
              <button key={chip} className="w-full rounded-2xl border border-white/10 bg-white/8 px-4 py-3 text-left text-sm font-semibold text-slate-100 hover:bg-rose-500/15">{chip}</button>
            ))}
          </div>
        </aside>
      </section>

      <section className="mx-auto grid max-w-7xl gap-8 px-4 pb-10 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:px-8">
        <div className="rounded-3xl bg-white p-6 shadow-xl shadow-slate-200/70 lg:p-8">
          <div className="mb-8 flex items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-rose-600">Latest News Feed</p>
              <h2 className="mt-2 text-2xl font-black text-slate-900">Fresh reports from the newsroom</h2>
            </div>
            <button className="rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100">Refresh</button>
          </div>

          <div className="space-y-8">
            {latestFeed.map((item) => (
              <article key={item.title} className="flex flex-col gap-6 rounded-3xl border border-slate-100 p-4 shadow-sm lg:flex-row lg:p-5">
                <Image src={item.image} alt={item.title} width={900} height={600} className="h-48 w-full rounded-2xl object-cover lg:w-56" />
                <div className="flex-1">
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-xs font-bold uppercase tracking-[0.25em] text-rose-600">{item.category}</span>
                    <div className="flex gap-2 text-slate-400">
                      <button className="rounded-full bg-slate-100 px-2 py-1">🔖</button>
                      <button className="rounded-full bg-slate-100 px-2 py-1">↗</button>
                    </div>
                  </div>
                  <h3 className="mt-3 text-xl font-black text-slate-900 lg:text-2xl">{item.title}</h3>
                  <p className="mt-3 text-sm text-slate-500">{item.text}</p>
                  <div className="mt-4 flex items-center gap-4 text-xs text-slate-500">
                    <span className="font-semibold text-slate-700">{item.author}</span>
                    <span>{item.time}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>

        <aside className="space-y-8">
          <div className="rounded-3xl bg-white p-6 shadow-xl shadow-slate-200/70 lg:p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-rose-600">Most Read</p>
            <h3 className="mt-2 text-xl font-black text-slate-900">Top stories this week</h3>
            <div className="mt-6 space-y-5">
              {[
                ['Global supply chains face new disruption in Red Sea', 'Politics'],
                ['The rise of synthetic media: Can we trust what we see?', 'Technology'],
                ['Why modern minimalist architecture is facing a backlash', 'Culture'],
              ].map(([title, label], index) => (
                <article key={title as string} className="flex gap-4 rounded-2xl border border-slate-100 bg-slate-50 p-4">
                  <span className="text-2xl font-black text-rose-200">0{index + 1}</span>
                  <div>
                    <h4 className="text-sm font-bold text-slate-800">{title as string}</h4>
                    <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-slate-400">{label as string}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <div className="rounded-3xl bg-slate-900 p-6 text-white shadow-xl shadow-slate-300/60 lg:p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-rose-200">Trending Topics</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {['#QuantumComputing', '#ClimateAccord', '#FedRates', '#SpaceX', '#ElectricVehicles', '#AIEthics'].map((tag) => (
                <span key={tag} className="rounded-full border border-white/10 bg-white/8 px-3 py-2 text-xs font-semibold text-slate-100">{tag}</span>
              ))}
            </div>
          </div>
        </aside>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
        <div className="rounded-[32px] border border-slate-200 bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 p-8 text-white shadow-2xl shadow-slate-200/70 lg:p-10">
          <div className="grid gap-8 lg:grid-cols-[1fr_0.9fr] lg:items-center">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-rose-200">Newsletter</p>
              <h2 className="mt-2 text-3xl font-black text-white lg:text-4xl">Stitch Weekly</h2>
              <p className="mt-4 max-w-xl text-slate-200">Get important stories delivered to your inbox every Sunday morning. No noise, just the needle-movers.</p>
            </div>
            <form className="rounded-3xl bg-white/8 p-3 backdrop-blur">
              <input type="email" placeholder="your@email.com" className="w-full rounded-2xl border border-white/10 bg-slate-950 px-4 py-3 text-sm text-white placeholder:text-slate-400 focus:outline-none" />
              <button className="mt-3 w-full rounded-2xl bg-rose-500 px-4 py-3 text-sm font-semibold text-white hover:bg-rose-600">Subscribe</button>
            </form>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
