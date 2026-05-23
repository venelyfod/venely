import React from "react";
import { ArrowRight, Instagram, MessageCircle, Leaf, Clock, Utensils, Snowflake, ShieldCheck } from "lucide-react";

const brand = {
  green: "#4E5B33",
  greenDark: "#2F3B22",
  sage: "#8A9566",
  gold: "#E5B437",
  kraft: "#B89363",
  cream: "#F7F3EA",
  paper: "#FFFDF7",
};

const WHATSAPP_NUMBER = "5521999999999"; // Troque pelo número oficial da Venely, com DDI + DDD.
const INSTAGRAM_URL = "https://instagram.com/seuinstagram"; // Troque pelo Instagram oficial.

function Logo({ compact = false, light = false }) {
  const main = light ? "#FFFDF7" : brand.green;
  const accent = light ? "#EAD8B3" : brand.kraft;
  const leafFill = light ? brand.greenDark : "#FFFFFF";

  return (
    <div className="flex flex-col items-center gap-2 select-none">
      <div className="relative flex items-center justify-center">
        <svg width={compact ? 88 : 118} height={compact ? 54 : 72} viewBox="0 0 180 108" fill="none" aria-hidden="true">
          <ellipse cx="90" cy="54" rx="83" ry="48" stroke={accent} strokeWidth="3" />
          <circle cx="17" cy="54" r="4" fill={accent} />
          <circle cx="163" cy="54" r="4" fill={accent} />
          <path d="M46 34H134C141 34 145 40 145 47V72C145 80 139 85 131 85H49C41 85 35 80 35 72V47C35 40 39 34 46 34Z" stroke={main} strokeWidth="5" strokeLinecap="round" />
          <path d="M31 50H149" stroke={main} strokeWidth="6" strokeLinecap="round" />
          <path d="M74 32H106C110 32 113 35 113 39V88H67V39C67 35 70 32 74 32Z" fill={main} />
          <path d="M90 78C90 67 96 60 103 56C104 67 98 76 90 82C82 76 76 67 77 56C84 60 90 67 90 78Z" fill={leafFill} />
          <path d="M90 82V58" stroke={light ? brand.greenDark : main} strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      </div>
      {!compact && (
        <div className="text-center leading-none">
          <div className="font-serif text-5xl sm:text-6xl tracking-wide" style={{ color: main }}>Venely</div>
          <div className="mt-3 flex items-center justify-center gap-4 text-[0.64rem] sm:text-xs font-medium tracking-[0.42em] uppercase" style={{ color: main }}>
            <span className="h-px w-12" style={{ background: accent }} />
            Marmitas Saudáveis
            <span className="h-px w-12" style={{ background: accent }} />
          </div>
        </div>
      )}
    </div>
  );
}

function ButtonLink({ href, children, variant = "primary" }) {
  const base = "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition duration-200";
  const styles = variant === "primary"
    ? "bg-[#4E5B33] text-white shadow-lg shadow-[#4E5B33]/20 hover:-translate-y-0.5 hover:bg-[#2F3B22]"
    : "border border-[#4E5B33]/25 bg-white/70 text-[#4E5B33] hover:bg-white";

  return <a href={href} className={`${base} ${styles}`}>{children}</a>;
}

function MealBoxMockup() {
  return (
    <div className="relative mx-auto w-full max-w-xl">
      <div className="absolute -left-8 top-10 h-28 w-28 rounded-full bg-[#E5B437]/20 blur-2xl" />
      <div className="absolute -right-6 bottom-8 h-32 w-32 rounded-full bg-[#8A9566]/20 blur-2xl" />
      <div className="relative rotate-[-3deg] rounded-[2rem] bg-[#DDAA24] p-7 shadow-2xl shadow-black/15 ring-1 ring-black/5">
        <div className="absolute right-8 top-8 opacity-20">
          <Leaf size={82} color={brand.greenDark} strokeWidth={1.2} />
        </div>
        <div className="absolute bottom-6 left-6 opacity-15">
          <Leaf size={96} color={brand.greenDark} strokeWidth={1.2} />
        </div>
        <div className="min-h-[330px] rounded-[1.6rem] border border-[#4E5B33]/10 bg-[#E5B437]/10 px-8 py-10 backdrop-blur-sm">
          <div className="mx-auto flex max-w-sm flex-col items-center pt-6">
            <Logo />
          </div>
          <div className="mt-10 flex items-end justify-between gap-8">
            <div className="max-w-[250px] text-xs leading-relaxed text-[#4E5B33]/80">
              Uma tampa única e elegante para todos os sabores, com etiquetas separadas para sabor, fabricação e validade.
            </div>
            <div className="rounded-xl bg-white p-2 shadow-sm">
              <div className="grid h-20 w-20 grid-cols-5 gap-1">
                {Array.from({ length: 25 }).map((_, i) => (
                  <div key={i} className={`${[0, 1, 5, 6, 3, 4, 8, 9, 15, 20, 21, 16, 18, 22, 24, 12].includes(i) ? "bg-[#2F3B22]" : "bg-[#2F3B22]/15"} rounded-[2px]`} />
                ))}
              </div>
              <div className="mt-2 text-center text-[10px] font-medium text-[#2F3B22]">Instagram</div>
            </div>
          </div>
        </div>
      </div>
      <div className="mx-auto -mt-4 h-10 w-[86%] rounded-b-[2rem] bg-[#E8E4D8] shadow-xl shadow-black/10" />
    </div>
  );
}

const products = [
  {
    title: "Marmitas equilibradas",
    description: "Refeições completas para o dia a dia, com proteína, carboidrato de qualidade e vegetais.",
    tag: "Rotina saudável",
  },
  {
    title: "Linha proteica",
    description: "Opções pensadas para quem busca praticidade, saciedade e maior presença de proteínas.",
    tag: "Mais proteína",
  },
  {
    title: "Linha low carb",
    description: "Combinações leves, com menor presença de carboidratos e foco em vegetais e proteínas.",
    tag: "Leveza",
  },
  {
    title: "Combos semanais",
    description: "Kits para organizar a alimentação da semana com variedade, praticidade e economia de tempo.",
    tag: "Planejamento",
  },
];

const steps = [
  { icon: Utensils, title: "Escolha", text: "Veja as opções disponíveis e monte seu pedido pelo WhatsApp." },
  { icon: Snowflake, title: "Receba", text: "As marmitas chegam embaladas com cuidado para preservar qualidade e apresentação." },
  { icon: Clock, title: "Aqueça", text: "Praticidade para comer bem mesmo nos dias corridos." },
];

export default function VenelyLandingPage() {
  const whatsappLink = `https://wa.me/${WHATSAPP_NUMBER}?text=Ol%C3%A1%2C%20gostaria%20de%20conhecer%20as%20marmitas%20da%20Venely.`;

  return (
    <main className="min-h-screen bg-[#F7F3EA] text-[#2F3B22]">
      <header className="sticky top-0 z-50 border-b border-[#4E5B33]/10 bg-[#F7F3EA]/85 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8">
          <a href="#inicio" className="flex items-center gap-3">
            <Logo compact />
            <div className="hidden leading-none sm:block">
              <div className="font-serif text-2xl tracking-wide text-[#4E5B33]">Venely</div>
              <div className="mt-1 text-[10px] tracking-[0.28em] text-[#4E5B33]/70 uppercase">Marmitas Saudáveis</div>
            </div>
          </a>
          <nav className="hidden items-center gap-8 text-sm font-medium text-[#4E5B33]/80 md:flex">
            <a href="#produtos" className="hover:text-[#2F3B22]">Produtos</a>
            <a href="#como-funciona" className="hover:text-[#2F3B22]">Como funciona</a>
            <a href="#marca" className="hover:text-[#2F3B22]">A Venely</a>
          </nav>
          <ButtonLink href={whatsappLink}>Pedir agora</ButtonLink>
        </div>
      </header>

      <section id="inicio" className="relative overflow-hidden px-5 py-16 sm:px-8 lg:py-24">
        <div className="absolute right-0 top-0 h-72 w-72 rounded-full bg-[#E5B437]/25 blur-3xl" />
        <div className="absolute bottom-0 left-0 h-72 w-72 rounded-full bg-[#8A9566]/20 blur-3xl" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1fr_0.95fr]">
          <div>
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#4E5B33]/15 bg-white/50 px-4 py-2 text-sm font-medium text-[#4E5B33]">
              <Leaf size={16} /> Alimentação saudável, prática e elegante
            </div>
            <h1 className="max-w-3xl font-serif text-5xl leading-[0.96] tracking-tight text-[#2F3B22] sm:text-6xl lg:text-7xl">
              Marmitas saudáveis para simplificar sua rotina.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-[#4E5B33]/80">
              A Venely une sabor, organização e apresentação premium em refeições pensadas para quem quer comer melhor sem perder tempo no dia a dia.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href={whatsappLink}>
                <MessageCircle size={18} /> Fazer pedido pelo WhatsApp
              </ButtonLink>
              <ButtonLink href="#produtos" variant="secondary">
                Ver produtos <ArrowRight size={18} />
              </ButtonLink>
            </div>
          </div>
          <MealBoxMockup />
        </div>
      </section>

      <section id="produtos" className="px-5 py-16 sm:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.28em] text-[#B89363]">Produtos</p>
              <h2 className="mt-3 font-serif text-4xl text-[#2F3B22] sm:text-5xl">Opções para a semana</h2>
            </div>
            <p className="max-w-xl text-base leading-7 text-[#4E5B33]/75">
              A lista abaixo é uma estrutura inicial. Depois, basta substituir pelos sabores reais, pesos, valores e fotos das marmitas.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {products.map((item) => (
              <article key={item.title} className="group rounded-[2rem] border border-[#4E5B33]/10 bg-[#FFFDF7] p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-xl hover:shadow-[#4E5B33]/10">
                <div className="mb-6 inline-flex rounded-full bg-[#E5B437]/18 px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-[#4E5B33]">
                  {item.tag}
                </div>
                <h3 className="font-serif text-2xl text-[#2F3B22]">{item.title}</h3>
                <p className="mt-4 text-sm leading-6 text-[#4E5B33]/75">{item.description}</p>
                <a href={whatsappLink} className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-[#4E5B33]">
                  Consultar opções <ArrowRight size={16} className="transition group-hover:translate-x-1" />
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="como-funciona" className="px-5 py-16 sm:px-8">
        <div className="mx-auto max-w-7xl rounded-[2.5rem] bg-[#4E5B33] p-8 text-white shadow-2xl shadow-[#4E5B33]/20 sm:p-12">
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.28em] text-[#E5B437]">Como funciona</p>
              <h2 className="mt-3 font-serif text-4xl sm:text-5xl">Comer bem pode ser simples.</h2>
              <p className="mt-5 leading-7 text-white/75">
                Um processo fácil para você organizar sua alimentação sem complicação.
              </p>
            </div>
            <div className="grid gap-5 md:grid-cols-3">
              {steps.map((step) => {
                const Icon = step.icon;
                return (
                  <div key={step.title} className="rounded-[1.7rem] bg-white/10 p-6 ring-1 ring-white/10">
                    <Icon className="text-[#E5B437]" size={28} />
                    <h3 className="mt-5 font-serif text-2xl">{step.title}</h3>
                    <p className="mt-3 text-sm leading-6 text-white/72">{step.text}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section id="marca" className="px-5 py-16 sm:px-8">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-2 lg:items-center">
          <div className="rounded-[2.5rem] border border-[#4E5B33]/10 bg-[#FFFDF7] p-10 text-center shadow-sm">
            <Logo />
          </div>
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.28em] text-[#B89363]">A marca</p>
            <h2 className="mt-3 font-serif text-4xl text-[#2F3B22] sm:text-5xl">Saudável, bonita e pronta para a rotina.</h2>
            <p className="mt-6 text-lg leading-8 text-[#4E5B33]/78">
              A Venely foi pensada para transmitir confiança desde o primeiro contato: embalagem limpa, comunicação clara e uma experiência visual que reforça cuidado, leveza e qualidade.
            </p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl bg-white/70 p-5 ring-1 ring-[#4E5B33]/10">
                <ShieldCheck className="text-[#4E5B33]" />
                <h3 className="mt-3 font-semibold">Apresentação premium</h3>
                <p className="mt-2 text-sm leading-6 text-[#4E5B33]/70">Identidade visual consistente para embalagem, Instagram e materiais de divulgação.</p>
              </div>
              <div className="rounded-2xl bg-white/70 p-5 ring-1 ring-[#4E5B33]/10">
                <Leaf className="text-[#4E5B33]" />
                <h3 className="mt-3 font-semibold">Proposta natural</h3>
                <p className="mt-2 text-sm leading-6 text-[#4E5B33]/70">Cores e elementos visuais que comunicam saúde, frescor e leveza.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="px-5 py-16 sm:px-8">
        <div className="mx-auto max-w-5xl rounded-[2.5rem] bg-[#E5B437] p-10 text-center shadow-xl shadow-[#E5B437]/25 sm:p-14">
          <h2 className="font-serif text-4xl text-[#2F3B22] sm:text-5xl">Quer conhecer o cardápio da semana?</h2>
          <p className="mx-auto mt-5 max-w-2xl text-[#2F3B22]/75">
            Fale com a Venely pelo WhatsApp e receba as opções disponíveis, combos e condições de entrega.
          </p>
          <div className="mt-8 flex justify-center">
            <ButtonLink href={whatsappLink}>
              <MessageCircle size={18} /> Chamar no WhatsApp
            </ButtonLink>
          </div>
        </div>
      </section>

      <footer className="border-t border-[#4E5B33]/10 px-5 py-10 sm:px-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 text-center sm:flex-row sm:text-left">
          <div>
            <div className="font-serif text-3xl text-[#4E5B33]">Venely</div>
            <div className="mt-1 text-xs uppercase tracking-[0.28em] text-[#4E5B33]/70">Marmitas Saudáveis</div>
          </div>
          <div className="flex flex-col items-center gap-3 text-sm text-[#4E5B33]/75 sm:items-end">
            <a href={INSTAGRAM_URL} className="inline-flex items-center gap-2 hover:text-[#2F3B22]"><Instagram size={16} /> Instagram</a>
            <a href={whatsappLink} className="inline-flex items-center gap-2 hover:text-[#2F3B22]"><MessageCircle size={16} /> WhatsApp</a>
            <p>© {new Date().getFullYear()} Venely. Todos os direitos reservados.</p>
          </div>
        </div>
      </footer>
    </main>
  );
}
