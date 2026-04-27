export default function Header() {
  return (
    <header className="sticky top-0 z-50 backdrop-blur-md bg-slate-950/80 border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <div className="flex items-center space-x-2">
          <div className="w-10 h-10 bg-gradient-to-br from-blue-400 to-purple-500 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-lg">IV</span>
          </div>
          <span className="text-xl font-bold gradient-text">IntentVault</span>
        </div>

        <nav className="hidden md:flex space-x-8">
          <a href="#problem" className="text-slate-300 hover:text-white smooth-transition">
            Problem
          </a>
          <a href="#solution" className="text-slate-300 hover:text-white smooth-transition">
            Solution
          </a>
          <a href="#features" className="text-slate-300 hover:text-white smooth-transition">
            Features
          </a>
          <a href="#roadmap" className="text-slate-300 hover:text-white smooth-transition">
            Roadmap
          </a>
          <a href="#tokenomics" className="text-slate-300 hover:text-white smooth-transition">
            Tokenomics
          </a>
        </nav>

        <button className="bg-gradient-to-r from-blue-500 to-purple-600 px-6 py-2 rounded-lg font-semibold hover:shadow-lg glow-hover smooth-transition">
          Contact Us
        </button>
      </div>
    </header>
  );
}
