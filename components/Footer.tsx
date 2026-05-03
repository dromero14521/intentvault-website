export default function Footer() {
  const groups = [
    {
      title: 'Protocol',
      links: ['Whitepaper', 'Documentation', 'Audit Reports', 'Developer SDK'],
    },
    {
      title: 'Community',
      links: ['Discord', 'X / Twitter', 'Forum', 'Validator Program'],
    },
    {
      title: 'Company',
      links: ['Careers', 'Press Kit', 'Contact', 'Partner Network'],
    },
  ];

  return (
    <footer className="border-t border-white/10 bg-[#040811] px-5 py-14 md:px-8">
      <div className="mx-auto w-full max-w-7xl">
        <div className="grid gap-10 md:grid-cols-[1.2fr_repeat(3,minmax(0,1fr))]">
          <div className="max-w-sm space-y-4">
            <div className="inline-flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/20 bg-gradient-to-br from-cyan-300/35 to-amber-300/30 text-xs font-semibold">
                IV
              </span>
              <span className="text-lg font-semibold">IntentVault</span>
            </div>
            <p className="text-sm leading-relaxed text-slate-400">
              Threshold-encrypted intent infrastructure that eliminates extractive ordering and restores value to users.
            </p>
          </div>

          {groups.map((group) => (
            <div key={group.title}>
              <h4 className="text-sm font-semibold uppercase tracking-[0.14em] text-slate-200">{group.title}</h4>
              <ul className="mt-4 space-y-2 text-sm text-slate-400">
                {group.links.map((link) => (
                  <li key={link}>
                    <a href="#" className="hover:text-white">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-white/10 pt-7 text-sm text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; 2026 IntentVault Labs. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <a href="#" className="hover:text-white">X</a>
            <a href="#" className="hover:text-white">Discord</a>
            <a href="#" className="hover:text-white">GitHub</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
