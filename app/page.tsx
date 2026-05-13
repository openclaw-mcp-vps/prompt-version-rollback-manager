export default function Home() {
  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9] font-sans">
      {/* Hero */}
      <section className="max-w-4xl mx-auto px-6 pt-24 pb-20 text-center">
        <span className="inline-block bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-semibold px-3 py-1 rounded-full mb-6 uppercase tracking-widest">
          Git-like versioning for AI prompts
        </span>
        <h1 className="text-4xl md:text-6xl font-bold text-white leading-tight mb-6">
          Stop losing your best prompts.<br />
          <span className="text-[#58a6ff]">Version, test, and roll back</span> with confidence.
        </h1>
        <p className="text-lg text-[#8b949e] max-w-2xl mx-auto mb-10">
          PromptVault gives AI product teams a full version history for every prompt, built-in A/B testing, and one-click rollbacks — so you ship faster and never lose a winning prompt again.
        </p>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold text-lg px-8 py-4 rounded-lg transition-colors duration-200"
        >
          Start for $29/mo — Get Instant Access
        </a>
        <p className="mt-4 text-sm text-[#8b949e]">No credit card required for 7-day trial. Cancel anytime.</p>
        <div className="mt-16 grid grid-cols-3 gap-6 text-center">
          {[
            ["Full Version History", "Every prompt change tracked with diffs, timestamps, and author info."],
            ["A/B Testing Built-in", "Split traffic between prompt versions and measure real performance."],
            ["Instant Rollbacks", "One click to restore any previous version — no downtime, no drama."]
          ].map(([title, desc]) => (
            <div key={title} className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
              <h3 className="text-white font-semibold mb-2">{title}</h3>
              <p className="text-sm text-[#8b949e]">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-md mx-auto px-6 pb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple, flat pricing</h2>
        <div className="bg-[#161b22] border-2 border-[#58a6ff] rounded-2xl p-8 text-center">
          <p className="text-[#58a6ff] font-semibold uppercase tracking-widest text-sm mb-2">Pro Plan</p>
          <p className="text-5xl font-bold text-white mb-1">$29<span className="text-xl font-normal text-[#8b949e]">/mo</span></p>
          <p className="text-[#8b949e] text-sm mb-8">Everything you need. No seat limits.</p>
          <ul className="text-left space-y-3 mb-8">
            {[
              "Unlimited prompt versions",
              "A/B testing with analytics",
              "One-click rollbacks",
              "Team collaboration",
              "API access",
              "Priority support"
            ].map(item => (
              <li key={item} className="flex items-center gap-3 text-[#c9d1d9]">
                <span className="text-[#58a6ff] font-bold">✓</span> {item}
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-3 rounded-lg transition-colors duration-200"
          >
            Get Started — $29/mo
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Frequently asked questions</h2>
        <div className="space-y-4">
          {[
            [
              "How is this different from storing prompts in a spreadsheet?",
              "Spreadsheets don't track diffs, don't support A/B testing, and have no rollback. PromptVault gives you a full audit trail, performance metrics per version, and the ability to instantly revert — all in one place."
            ],
            [
              "Can my whole team use it?",
              "Yes. The Pro plan has no seat limits. Every team member can view history, create versions, run experiments, and roll back — with full attribution so you always know who changed what."
            ],
            [
              "What AI providers does it work with?",
              "PromptVault is provider-agnostic. It works with OpenAI, Anthropic, Mistral, Cohere, and any other LLM API. You manage prompts; we handle the versioning layer."
            ]
          ].map(([q, a]) => (
            <div key={q} className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
              <h3 className="text-white font-semibold mb-2">{q}</h3>
              <p className="text-[#8b949e] text-sm leading-relaxed">{a}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t border-[#30363d] text-center py-8 text-sm text-[#8b949e]">
        © {new Date().getFullYear()} PromptVault. All rights reserved.
      </footer>
    </main>
  )
}
