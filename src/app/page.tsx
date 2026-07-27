export default function Home() {
  return (
    <div className="flex flex-1 flex-col bg-background text-foreground">
      <header className="sticky top-0 z-10 border-b border-black/[.08] bg-background/80 backdrop-blur dark:border-white/[.1]">
        <div className="mx-auto flex w-full max-w-5xl items-center justify-between px-6 py-4">
          <span className="text-xl font-bold tracking-tight">
            🐾 PetLar
          </span>
          <a
            href="#contato"
            className="rounded-full bg-amber-500 px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-amber-600"
          >
            Agendar horário
          </a>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero */}
        <section className="bg-gradient-to-b from-amber-100 to-background dark:from-amber-950/40 dark:to-background">
          <div className="mx-auto flex w-full max-w-5xl flex-col items-center gap-6 px-6 py-24 text-center">
            <h1 className="max-w-2xl text-4xl font-bold tracking-tight sm:text-5xl">
              Cuidado e carinho para o seu melhor amigo
            </h1>
            <p className="max-w-xl text-lg text-zinc-600 dark:text-zinc-400">
              Banho, tosa, consultas veterinárias e tudo o que seu pet precisa,
              com uma equipe apaixonada por animais.
            </p>
            <a
              href="#contato"
              className="rounded-full bg-amber-500 px-8 py-3 text-base font-semibold text-white transition-colors hover:bg-amber-600"
            >
              Agende agora
            </a>
          </div>
        </section>

        {/* Serviços */}
        <section id="servicos" className="mx-auto w-full max-w-5xl px-6 py-20">
          <h2 className="text-center text-3xl font-bold tracking-tight">
            Nossos serviços
          </h2>
          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: "🛁", title: "Banho & Tosa", desc: "Higiene e estilo para deixar seu pet ainda mais bonito." },
              { icon: "🩺", title: "Consultas Veterinárias", desc: "Acompanhamento de saúde com veterinários experientes." },
              { icon: "🏠", title: "Hospedagem", desc: "Um lugar seguro e confortável quando você precisar viajar." },
              { icon: "🦴", title: "Pet Shop", desc: "Ração, brinquedos e acessórios das melhores marcas." },
            ].map((service) => (
              <div
                key={service.title}
                className="flex flex-col items-center gap-3 rounded-2xl border border-black/[.08] p-6 text-center transition-colors hover:border-amber-500/50 dark:border-white/[.1]"
              >
                <span className="text-4xl">{service.icon}</span>
                <h3 className="text-lg font-semibold">{service.title}</h3>
                <p className="text-sm text-zinc-600 dark:text-zinc-400">
                  {service.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Por que nos escolher */}
        <section className="bg-amber-50 dark:bg-amber-950/20">
          <div className="mx-auto w-full max-w-5xl px-6 py-20">
            <h2 className="text-center text-3xl font-bold tracking-tight">
              Por que escolher a PetLar
            </h2>
            <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-3">
              {[
                { icon: "❤️", title: "Atendimento com carinho", desc: "Tratamos cada pet como se fosse nosso." },
                { icon: "🎓", title: "Equipe qualificada", desc: "Profissionais treinados e apaixonados por animais." },
                { icon: "✨", title: "Produtos premium", desc: "Só trabalhamos com marcas de confiança." },
              ].map((item) => (
                <div key={item.title} className="flex flex-col items-center gap-2 text-center">
                  <span className="text-3xl">{item.icon}</span>
                  <h3 className="font-semibold">{item.title}</h3>
                  <p className="text-sm text-zinc-600 dark:text-zinc-400">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Depoimento */}
        <section className="mx-auto w-full max-w-3xl px-6 py-20 text-center">
          <p className="text-xl italic text-zinc-700 dark:text-zinc-300">
            &ldquo;O Bolinha adora vir pra cá! A equipe é super atenciosa e ele
            sempre volta cheiroso e feliz.&rdquo;
          </p>
          <p className="mt-4 font-semibold">— Mariana Souza, cliente há 3 anos</p>
        </section>

        {/* CTA final */}
        <section id="contato" className="bg-amber-500">
          <div className="mx-auto flex w-full max-w-5xl flex-col items-center gap-4 px-6 py-16 text-center text-white">
            <h2 className="text-3xl font-bold tracking-tight">
              Vamos cuidar do seu pet?
            </h2>
            <p className="max-w-xl text-amber-50">
              Entre em contato e agende um horário para o seu melhor amigo.
            </p>
            <a
              href="tel:+5511999999999"
              className="rounded-full bg-white px-8 py-3 text-base font-semibold text-amber-600 transition-colors hover:bg-amber-100"
            >
              📞 (11) 99999-9999
            </a>
          </div>
        </section>
      </main>

      <footer className="border-t border-black/[.08] dark:border-white/[.1]">
        <div className="mx-auto flex w-full max-w-5xl flex-col items-center gap-2 px-6 py-8 text-sm text-zinc-600 dark:text-zinc-400">
          <span className="font-semibold text-foreground">🐾 PetLar</span>
          <span>© {new Date().getFullYear()} PetLar. Todos os direitos reservados.</span>
        </div>
      </footer>
    </div>
  );
}
