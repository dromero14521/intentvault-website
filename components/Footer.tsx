export default function Footer() {
  return (
    <footer className="bg-slate-950 border-t border-slate-800 py-12 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-4 gap-8 mb-12">
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-br from-blue-400 to-purple-500 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold">IV</span>
              </div>
              <span className="font-bold gradient-text">IntentVault</span>
            </div>
            <p className="text-slate-400 text-sm">
              Threshold encryption + MEV elimination for fair DeFi.
            </p>
          </div>

          <div className="space-y-4">
            <h4 className="font-bold">Protocol</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#" className="text-slate-400 hover:text-white smooth-transition">
                  Whitepaper
                </a>
              </li>
              <li>
                <a href="#" className="text-slate-400 hover:text-white smooth-transition">
                  Documentation
                </a>
              </li>
              <li>
                <a href="#" className="text-slate-400 hover:text-white smooth-transition">
                  GitHub
                </a>
              </li>
              <li>
                <a href="#" className="text-slate-400 hover:text-white smooth-transition">
                  Audits
                </a>
              </li>
            </ul>
          </div>

          <div className="space-y-4">
            <h4 className="font-bold">Community</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#" className="text-slate-400 hover:text-white smooth-transition">
                  Discord
                </a>
              </li>
              <li>
                <a href="#" className="text-slate-400 hover:text-white smooth-transition">
                  Twitter
                </a>
              </li>
              <li>
                <a href="#" className="text-slate-400 hover:text-white smooth-transition">
                  Forum
                </a>
              </li>
              <li>
                <a href="#" className="text-slate-400 hover:text-white smooth-transition">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          <div className="space-y-4">
            <h4 className="font-bold">Legal</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#" className="text-slate-400 hover:text-white smooth-transition">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="text-slate-400 hover:text-white smooth-transition">
                  Terms of Service
                </a>
              </li>
              <li>
                <a href="#" className="text-slate-400 hover:text-white smooth-transition">
                  Disclaimer
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-8 flex justify-between items-center text-sm text-slate-400">
          <p>&copy; 2026 IntentVault Labs. All rights reserved.</p>
          <div className="flex space-x-4">
            <a href="#" className="hover:text-white smooth-transition">
              Twitter
            </a>
            <a href="#" className="hover:text-white smooth-transition">
              Discord
            </a>
            <a href="#" className="hover:text-white smooth-transition">
              GitHub
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
