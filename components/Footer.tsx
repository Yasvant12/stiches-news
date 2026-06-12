export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-950 text-slate-200">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-4 lg:px-8">
        <div className="lg:col-span-1">
          <h2 className="text-3xl font-black tracking-tighter text-rose-400">NewsStitch</h2>
          <p className="mt-4 text-sm text-slate-300">Connecting the dots in a complex world through rigorous reporting and innovative digital storytelling.</p>
        </div>
        <div>
          <h3 className="text-xs font-bold uppercase tracking-[0.25em] text-slate-400">Categories</h3>
          <ul className="mt-4 space-y-3 text-sm text-slate-200">
            <li>Technology</li>
            <li>Business</li>
            <li>Sports</li>
            <li>Culture</li>
          </ul>
        </div>
        <div>
          <h3 className="text-xs font-bold uppercase tracking-[0.25em] text-slate-400">Company</h3>
          <ul className="mt-4 space-y-3 text-sm text-slate-200">
            <li>About Us</li>
            <li>Careers</li>
            <li>Masthead</li>
            <li>Press</li>
          </ul>
        </div>
        <div>
          <h3 className="text-xs font-bold uppercase tracking-[0.25em] text-slate-400">Support</h3>
          <ul className="mt-4 space-y-3 text-sm text-slate-200">
            <li>Help Center</li>
            <li>Privacy Policy</li>
            <li>Terms of Service</li>
            <li>Cookie Settings</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/5">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-4 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <p>© 2026 NewsStitch. Crafted for the modern web.</p>
          <p>Ready for your real API integration.</p>
        </div>
      </div>
    </footer>
  );
}
