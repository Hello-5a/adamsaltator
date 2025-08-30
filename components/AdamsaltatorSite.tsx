"use client";

export default function AdamsaltatorSite() {
  const scrollToId = (id: string) => {
    if (typeof document === "undefined") return;
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };
  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-100 selection:bg-fuchsia-500/40 selection:text-white">
      <header className="sticky top-0 z-50 backdrop-blur bg-neutral-950/70 border-b border-white/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <button type="button" onClick={() => scrollToId("home")} className="flex items-center gap-3 group">
            <span className="inline-grid place-items-center w-9 h-9 rounded-xl bg-gradient-to-br from-fuchsia-500 to-purple-700 shadow-lg shadow-fuchsia-700/30">
              <svg viewBox="0 0 64 64" className="w-6 h-6" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M8 24L32 6l24 18-24 32L8 24Z" className="fill-white/90" />
                <circle cx="32" cy="10" r="5" className="fill-fuchsia-300" />
              </svg>
            </span>
            <span className="font-semibold tracking-tight text-lg">Adamsaltator</span>
          </button>
          <nav className="hidden md:flex items-center gap-8 text-sm">
            <button type="button" className="hover:text-fuchsia-300" onClick={() => scrollToId("features")}>Features</button>
            <button type="button" className="hover:text-fuchsia-300" onClick={() => scrollToId("how")}>How it works</button>
            <button type="button" className="hover:text-fuchsia-300" onClick={() => scrollToId("specs")}>Specs</button>
            <button type="button" className="hover:text-fuchsia-300" onClick={() => scrollToId("faq")}>FAQ</button>
          </nav>
          <button type="button" onClick={() => scrollToId("notify")} className="rounded-xl bg-white text-neutral-900 font-semibold px-4 py-2 hover:bg-fuchsia-300 transition-colors">Coming Soon</button>
        </div>
      </header>
      <section id="home" className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(80%_50%_at_50%_0%,rgba(217,70,239,0.15),transparent_60%)]" />
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 md:py-28">
          <div className="grid md:grid-cols-2 gap-10 md:gap-16 items-center">
            <div>
              <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight leading-tight">A carbon-fibre <span className="text-fuchsia-300">diamond</span> with a disco soul</h1>
              <p className="mt-5 text-neutral-300 md:text-lg leading-relaxed">Meet <strong>Adamsaltator</strong> — an M60-J carbon fibre shell shaped like a soft-edged diamond. On top sits an acrylic sphere with an internal LED, motor-driven to scatter light like a mini disco ball. Battery and drive are tucked inside the chassis; optional audio adds ambience.</p>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <button type="button" onClick={() => scrollToId("notify")} className="rounded-xl bg-fuchsia-500 hover:bg-fuchsia-400 text-white px-5 py-3 font-semibold shadow-lg shadow-fuchsia-600/30">Coming Soon</button>
                <a href="https://youtu.be/dQw4w9WgXcQ?si=OPq3wz8QQ9wuXWDZ" target="_blank" rel="noopener noreferrer" className="rounded-xl border border-white/20 hover:border-white/40 px-5 py-3 font-semibold">Watch teaser</a>
              </div>
              <p className="mt-3 text-xs text-neutral-400">*Motor wattage depends on selected configuration.</p>
            </div>
            <div className="relative">
              <div className="aspect-square rounded-3xl bg-gradient-to-br from-neutral-800 to-neutral-900 border border-white/10 p-6 md:p-10 shadow-2xl">
                <div className="relative h-full w-full grid place-items-center">
                  <div className="absolute -top-6 md:-top-8">
                    <div className="w-24 h-24 md:w-32 md:h-32 rounded-full bg-white/80 backdrop-blur border border-white/50 shadow-[0_0_80px_10px_rgba(217,70,239,0.35)]"></div>
                  </div>
                  <svg viewBox="0 0 200 220" className="w-72 md:w-96 drop-shadow-[0_30px_50px_rgba(0,0,0,0.5)]">
                    <defs>
                      <linearGradient id="cf" x1="0" x2="1">
                        <stop offset="0%" stopColor="#a78bfa" stopOpacity="0.15" />
                        <stop offset="100%" stopColor="#f472b6" stopOpacity="0.35" />
                      </linearGradient>
                    </defs>
                    <path d="M30 70 L100 10 L170 70 L100 210 Z" fill="url(#cf)" stroke="white" strokeOpacity="0.25" strokeWidth="2" />
                    <path d="M30 70 L100 110 L170 70" stroke="white" strokeOpacity="0.25" strokeWidth="2" fill="none"/>
                  </svg>
                </div>
              </div>
              <div className="absolute -bottom-12 left-1/2 -translate-x-1/2 w-3/4 h-24 blur-2xl bg-fuchsia-500/20 rounded-full" />
            </div>
          </div>
        </div>
      </section>
      <section id="features" className="py-20 border-t border-white/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold">Why you'll love it</h2>
          <p className="mt-3 text-neutral-300 max-w-2xl">Purpose-built materials and a compact drive deliver light, motion, and vibe—engineered for desks, shelves, and cozy corners.</p>
          <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { title: "M60-J Carbon Fibre Shell", body: "Ultra-high modulus layup for strength and minimal weight. Soft-edged diamond geometry reduces snag points and feels premium." },
              { title: "Acrylic LED Sphere", body: "Crystal-clear PMMA diffuses an internal LED. Rotational sparkle turns any wall into a light canvas." },
              { title: "Quiet Micro-Motor", body: "Precision motor nested inside the body. Select from multiple torque/wattage profiles at checkout." },
              { title: "All-day Battery", body: "Rechargeable cell with USB-C. Intelligent driver preserves LED life and motor efficiency." },
              { title: "Optional Speaker Module", body: "Swap the shell to an audio-grade composite when adding the speaker. Ambient sound to match the motion." },
              { title: "Bench-tested Reliability", body: "Thermal, endurance, and balance tested. Designed for safe, continuous operation." }
            ].map((f) => (
              <div key={f.title} className="rounded-2xl border border-white/10 p-6 bg-neutral-900/40 hover:bg-neutral-900/60 transition-colors">
                <h3 className="font-semibold text-lg mb-2 text-fuchsia-300">{f.title}</h3>
                <p className="text-neutral-300 text-sm leading-relaxed">{f.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section id="how" className="py-20 border-t border-white/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold">How it works</h2>
          <div className="mt-10 grid md:grid-cols-2 gap-10 items-start">
            <ol className="space-y-6 text-neutral-300">
              <li className="flex gap-4"><span className="w-8 h-8 rounded-full bg-fuchsia-500 text-white grid place-items-center font-bold">1</span><p><strong>LED light</strong> inside the acrylic ball casts prismatic beams.</p></li>
              <li className="flex gap-4"><span className="w-8 h-8 rounded-full bg-fuchsia-500 text-white grid place-items-center font-bold">2</span><p><strong>Micro-motor</strong> in the chassis gently rotates the sphere via a low-noise coupling.</p></li>
              <li className="flex gap-4"><span className="w-8 h-8 rounded-full bg-fuchsia-500 text-white grid place-items-center font-bold">3</span><p><strong>Battery + driver</strong> regulate speed and brightness for hours of play.</p></li>
              <li className="flex gap-4"><span className="w-8 h-8 rounded-full bg-fuchsia-500 text-white grid place-items-center font-bold">4</span><p><strong>Optional speaker</strong> blends ambient audio with the light show.</p></li>
            </ol>
            <div className="rounded-2xl border border-white/10 p-6 bg-neutral-900/40">
              <h3 className="font-semibold mb-4 text-fuchsia-300">Exploded view (concept)</h3>
              <svg viewBox="0 0 600 300" className="w-full">
                <circle cx="100" cy="80" r="40" fill="white" fillOpacity="0.8" />
                <text x="60" y="30" className="fill-white text-sm">Acrylic LED Sphere</text>
                <rect x="90" y="120" width="20" height="30" fill="#e879f9" fillOpacity="0.5" />
                <text x="70" y="170" className="fill-white text-sm">Coupling</text>
                <polygon points="220,80 300,20 380,80 300,260" fill="url(#grad)" stroke="white" strokeOpacity="0.2" />
                <defs>
                  <linearGradient id="grad" x1="0" x2="1">
                    <stop offset="0%" stopColor="#a78bfa" stopOpacity="0.15" />
                    <stop offset="100%" stopColor="#f472b6" stopOpacity="0.35" />
                  </linearGradient>
                </defs>
                <text x="260" y="20" className="fill-white text-sm">M60-J CF shell</text>
                <rect x="285" y="120" width="30" height="30" rx="4" fill="#22d3ee" fillOpacity="0.6" />
                <text x="275" y="175" className="fill-white text-sm">Micro-motor</text>
                <rect x="260" y="190" width="80" height="25" rx="4" fill="#34d399" fillOpacity="0.6" />
                <text x="260" y="230" className="fill-white text-sm">Battery + Driver</text>
                <rect x="440" y="90" width="100" height="120" rx="10" fill="#60a5fa" fillOpacity="0.3" />
                <text x="430" y="80" className="fill-white text-sm">Optional speaker shell</text>
              </svg>
            </div>
          </div>
        </div>
      </section>
      <section id="specs" className="py-20 border-t border-white/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold">Technical specs</h2>
          <div className="mt-8 overflow-hidden rounded-2xl border border-white/10">
            <table className="w-full text-sm md:text-base">
              <tbody className="divide-y divide-white/10">
                {[
                  ["Chassis", "M60-J carbon fibre, soft-edge diamond geometry"],
                  ["Dimensions", "~180 mm tall (sphere included), ~120 mm wide"],
                  ["Acrylic Sphere", "Ø 70–85 mm PMMA, internal LED"],
                  ["Motor", "Micro DC/BLDC (configurable)"],
                  ["Motor Wattage", "Depends on configuration (e.g., 0.8–2.5 W typical)"],
                  ["Battery", "Rechargeable Li-ion, USB-C charging"],
                  ["Run Time", "Target 6–10 hours per charge (mode-dependent)"],
                  ["Controls", "Single multi-function button; speed & brightness profiles"],
                  ["Audio (optional)", "Alternate composite shell with integrated mini-driver"],
                  ["Finish", "Satin clear-coat; carbon weave visible"],
                  ["Safety", "Thermal + overcurrent protection; balanced rotation"]
                ].map(([k, v]) => (
                  <tr key={k} className="odd:bg-white/0 even:bg-white/[0.02]">
                    <td className="w-48 md:w-64 p-4 text-neutral-400">{k}</td>
                    <td className="p-4">{v}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-xs text-neutral-400">Specs subject to change during development.</p>
        </div>
      </section>
      <section id="video" className="py-20 border-t border-white/10">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold">Teaser</h2>
          <p className="mt-3 text-neutral-300">Watch our teaser video on YouTube.</p>
          <div className="mt-8 aspect-video rounded-2xl border border-white/10 bg-neutral-900/50 grid place-items-center">
            <a href="https://youtu.be/dQw4w9WgXcQ?si=OPq3wz8QQ9wuXWDZ" target="_blank" rel="noopener noreferrer" className="text-fuchsia-300 hover:underline">Play Video</a>
          </div>
        </div>
      </section>
      <section id="faq" className="py-20 border-t border-white/10">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold">FAQ</h2>
          <div className="mt-8 space-y-6">
            {[
              ["Why M60-J carbon fibre?", "High modulus for stiffness and low weight, translating to durability and low vibration while looking gorgeous under clear-coat."],
              ["Can I change LED colors?", "Roadmap includes RGB with profile memory. Early units may ship with warm/cool white options."],
              ["Will the motor be audible?", "At normal desk distance, the drive targets a soft hum below common ambient noise levels."],
              ["How does the speaker option work?", "Selecting audio swaps the carbon shell to a tuned composite better suited for acoustics, housing a mini driver and amp."],
              ["When can I buy it?", "We’re preparing pilot units now. Hit ‘Coming Soon’ below to get notified the moment preorders open."]
            ].map(([q, a]) => (
              <details key={q} className="group rounded-xl border border-white/10 p-4 bg-neutral-900/30">
                <summary className="cursor-pointer list-none font-semibold"><span className="group-open:text-fuchsia-300">{q}</span></summary>
                <p className="mt-3 text-neutral-300">{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
      <section id="notify" className="py-24 border-t border-white/10 bg-gradient-to-b from-neutral-950 to-neutral-900">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight">Get launch updates</h2>
          <p className="mt-3 text-neutral-300">Adamsaltator is in development. Leave your email and we’ll ping you when it’s ready.</p>
          <form className="mt-8 max-w-xl mx-auto flex gap-3" onSubmit={(e) => { e.preventDefault(); }}>
            <input type="email" required placeholder="you@example.com" className="flex-1 rounded-xl bg-neutral-800/80 border border-white/10 px-4 py-3 text-white placeholder:text-neutral-500 focus:outline-none focus:ring-2 focus:ring-fuchsia-500" />
            <button className="rounded-xl bg-white text-neutral-900 font-semibold px-5 py-3 hover:bg-fuchsia-300" type="submit">Coming Soon</button>
          </form>
          <p className="mt-3 text-xs text-neutral-400">We’ll only email about Adamsaltator. Unsubscribe anytime.</p>
        </div>
      </section>
      <footer className="py-10 border-t border-white/10 text-sm">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-neutral-400">© {new Date().getFullYear()} Adamsaltator</p>
          <div className="flex items-center gap-6 text-neutral-400">
            <button type="button" onClick={() => scrollToId("specs")} className="hover:text-white">Specs</button>
            <button type="button" onClick={() => scrollToId("faq")} className="hover:text-white">FAQ</button>
            <button type="button" onClick={() => scrollToId("notify")} className="hover:text-white">Updates</button>
          </div>
        </div>
      </footer>
    </div>
  );
}