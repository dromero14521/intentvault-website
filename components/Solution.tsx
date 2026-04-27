export default function Solution() {
  return (
    <section id="solution" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4">
          <span className="gradient-text">The Solution</span>
        </h2>
        <p className="text-center text-slate-400 text-lg mb-16 max-w-2xl mx-auto">
          Threshold encryption + Byzantine consensus architecture that eliminates MEV while preserving privacy and enabling cross-chain settlement.
        </p>

        <div className="space-y-8">
          {/* Step 1 */}
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center font-bold text-white">
                  1
                </div>
                <h3 className="text-2xl font-bold">Threshold Encryption</h3>
              </div>
              <p className="text-slate-300">
                Intent transactions are encrypted under a threshold scheme: no single validator or solver can decrypt without 2/3+1 committee consensus. Prevents front-running at cryptographic layer.
              </p>
            </div>
            <div className="bg-gradient-to-br from-blue-500/10 to-blue-600/5 border border-blue-800/30 rounded-lg p-8 h-64 flex items-center justify-center">
              <div className="text-center">
                <div className="text-5xl mb-4">🔐</div>
                <p className="text-slate-300">Shares: t/n committee</p>
              </div>
            </div>
          </div>

          {/* Step 2 */}
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div className="bg-gradient-to-br from-purple-500/10 to-purple-600/5 border border-purple-800/30 rounded-lg p-8 h-64 flex items-center justify-center order-last md:order-first">
              <div className="text-center">
                <div className="text-5xl mb-4">✓</div>
                <p className="text-slate-300">Byzantine PBFT</p>
              </div>
            </div>
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-purple-500 rounded-full flex items-center justify-center font-bold text-white">
                  2
                </div>
                <h3 className="text-2xl font-bold">Byzantine PBFT Consensus</h3>
              </div>
              <p className="text-slate-300">
                Distributed Key Generation (DKG) ensures no single entity controls decryption keys. Byzantine Fault Tolerance handles up to 1/3 malicious validators. Decryption happens transparently during settlement.
              </p>
            </div>
          </div>

          {/* Step 3 */}
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-pink-500 rounded-full flex items-center justify-center font-bold text-white">
                  3
                </div>
                <h3 className="text-2xl font-bold">Cross-Chain Intent Settlement</h3>
              </div>
              <p className="text-slate-300">
                Intents settle across Ethereum, Arbitrum, Optimism, Solana, and beyond. LayerZero integration enables atomic multi-chain transactions. Solvers compete for fair execution without access to plaintext.
              </p>
            </div>
            <div className="bg-gradient-to-br from-pink-500/10 to-pink-600/5 border border-pink-800/30 rounded-lg p-8 h-64 flex items-center justify-center">
              <div className="text-center">
                <div className="text-5xl mb-4">🌉</div>
                <p className="text-slate-300">5 chains native</p>
              </div>
            </div>
          </div>

          {/* Outcome */}
          <div className="bg-gradient-to-r from-blue-500/10 to-purple-600/10 border border-blue-800/30 rounded-lg p-8 mt-16">
            <h3 className="text-2xl font-bold mb-4">Outcome</h3>
            <div className="grid md:grid-cols-3 gap-6">
              <div>
                <div className="text-2xl font-bold text-green-400 mb-2">70%</div>
                <p className="text-slate-300">MEV recovered to users</p>
              </div>
              <div>
                <div className="text-2xl font-bold text-green-400 mb-2">15-25%</div>
                <p className="text-slate-300">Slippage reduction</p>
              </div>
              <div>
                <div className="text-2xl font-bold text-green-400 mb-2">100%</div>
                <p className="text-slate-300">Private execution</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
