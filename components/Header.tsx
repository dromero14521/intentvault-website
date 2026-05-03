export default function Header() {
  const navItems = [
    { href: '#problem', label: 'Why Now' },
    { href: '#solution', label: 'How It Works' },
    { href: '#features', label: 'Capabilities' },
    { href: '#roadmap', label: 'Roadmap' },
    { href: '#tokenomics', label: 'Token Model' },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#040912]/75 backdrop-blur-xl">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-5 py-4 md:px-8">
        <a href="#" className="group inline-flex items-center gap-3" aria-label="IntentVault home">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/20 bg-gradient-to-br from-cyan-300/35 to-amber-300/30 text-sm font-bold">
            IV
          </span>
          <span className="text-lg font-semibold tracking-tight text-white md:text-xl">IntentVault</span>
        </a>

        <nav className="hidden items-center gap-7 md:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-slate-300 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300/80"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="#cta"
            className="rounded-full bg-white px-4 py-2 text-xs font-semibold uppercase tracking-[0.13em] text-[#08111f] hover:translate-y-[-1px] hover:bg-cyan-200"
          >
            Join Waitlist
          </a>
          <a
            href="#features"
            className="hidden rounded-full border border-white/25 px-4 py-2 text-xs font-semibold uppercase tracking-[0.13em] text-slate-100 hover:border-cyan-200 hover:text-white sm:inline-flex"
          >
            View Stack
          </a>
        </div>
      </div>
    </header>
  );
}
