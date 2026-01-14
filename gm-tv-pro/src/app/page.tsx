export default function Home() {
  return (
    <div className="relative flex min-h-screen flex-col overflow-hidden bg-slate-950 text-slate-100">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(56,189,248,0.25),_transparent_55%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom,_rgba(16,185,129,0.2),_transparent_60%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(120deg,_rgba(15,118,110,0.15),_rgba(56,189,248,0.15)_35%,_transparent_70%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(0deg,_rgba(255,255,255,0.04)_1px,_transparent_0)] bg-[length:100%_32px] opacity-20" />
      </div>

      <header className="relative z-10 flex flex-col items-center gap-6 px-6 pt-20 text-center md:pt-24">
        <span className="rounded-full border border-white/10 bg-white/5 px-4 py-1 text-xs font-semibold uppercase tracking-[0.4em] text-white/75 shadow-lg">
          GM TV PRO
        </span>
        <h1 className="text-balance text-4xl font-black leading-tight text-white drop-shadow md:text-6xl">
          A nova experiência de entretenimento premium
        </h1>
        <p className="max-w-2xl text-pretty text-base text-slate-200 md:text-lg">
          Mergulhe em um universo de canais exclusivos, eventos especiais e
          conteúdos sob demanda. A GM TV PRO reúne tudo o que você precisa para
          transformar qualquer tela em um palco de diversão.
        </p>
      </header>

      <main className="relative z-10 mt-12 flex flex-1 flex-col items-center justify-center px-6 pb-24">
        <div className="w-full max-w-4xl rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl md:p-12">
          <div className="flex flex-col gap-10 md:flex-row md:items-center md:justify-between">
            <div className="max-w-xl space-y-4 text-left">
              <h2 className="text-3xl font-semibold text-white md:text-4xl">
                Portal Oficial
              </h2>
              <p className="text-base text-slate-200 md:text-lg">
                Acesse o menu exclusivo da GM TV PRO e descubra canais ao vivo,
                lançamentos e destaques selecionados para você. Com apenas um
                clique, você estará conectado ao melhor do streaming brasileiro.
              </p>
              <ul className="grid gap-3 text-sm text-slate-200 sm:grid-cols-2">
                <li className="flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-3 py-2">
                  <span className="h-2 w-2 rounded-full bg-emerald-400" />
                  Acesso imediato e seguro
                </li>
                <li className="flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-3 py-2">
                  <span className="h-2 w-2 rounded-full bg-cyan-400" />
                  Canais premium em alta definição
                </li>
                <li className="flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-3 py-2">
                  <span className="h-2 w-2 rounded-full bg-sky-400" />
                  Conteúdo sob demanda selecionado
                </li>
                <li className="flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-3 py-2">
                  <span className="h-2 w-2 rounded-full bg-teal-400" />
                  Compatível com qualquer dispositivo
                </li>
              </ul>
            </div>
            <nav className="flex flex-col gap-4 text-center md:text-left">
              <span className="text-xs font-semibold uppercase tracking-[0.3em] text-white/60">
                Menu principal
              </span>
              <a
                href="https://gmmartinplus.edgeone.dev/"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center justify-center rounded-full bg-gradient-to-r from-emerald-400 via-cyan-400 to-sky-500 px-8 py-4 text-base font-semibold text-slate-950 shadow-[0_20px_40px_rgba(56,189,248,0.25)] transition-transform duration-300 hover:-translate-y-1 hover:shadow-[0_30px_60px_rgba(56,189,248,0.35)] focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300"
              >
                Entrar na GM Martin Plus
                <span className="ml-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-slate-950/10 text-slate-950 transition group-hover:bg-slate-950/30">
                  →
                </span>
              </a>
              <p className="text-sm text-slate-200/80">
                Clique para abrir o portal oficial em uma nova aba.
              </p>
            </nav>
          </div>
        </div>
      </main>

      <footer className="relative z-10 flex flex-col items-center gap-2 px-6 pb-8 text-center text-xs text-slate-300/80 md:flex-row md:justify-between md:text-left">
        <span className="font-semibold tracking-wider text-white/70">
          GM TV PRO © {new Date().getFullYear()}
        </span>
        <span>Entretenimento premium onde você estiver.</span>
      </footer>
    </div>
  );
}
