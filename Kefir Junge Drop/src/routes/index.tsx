import { createFileRoute } from "@tanstack/react-router";
import heroPicnic from "@/assets/hero-picnic.png.asset.json";
import grandmaKitchen from "@/assets/grandma-kitchen.png.asset.json";
import fridgeLineup from "@/assets/fridge-lineup.png.asset.json";
import grandpaPink from "@/assets/grandpa-pink.jpg.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Kefir Junge — In Gut We Trust" },
      { name: "description", content: "Kalter Kefir für WG-Kühlschrank, Park, Späti und lange Sonntage. Limited Culture Drop." },
      { property: "og:title", content: "Kefir Junge — In Gut We Trust" },
      { property: "og:description", content: "Kalter, cremiger Kefir mit lebenden Kulturen und Haltung." },
      { property: "og:image", content: heroPicnic.url },
      { name: "twitter:image", content: heroPicnic.url },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen bg-background text-ink overflow-x-clip">
      <Nav />
      <Hero />
      <Marquee />
      <Statement />
      <Gallery />
      <Contexts />
      <Specs />
      <FinalCTA />
      <Footer />
    </div>
  );
}

function Nav() {
  return (
    <header className="absolute top-0 left-0 right-0 z-30 flex items-center justify-between px-5 md:px-10 py-5 text-white mix-blend-difference">
      <a href="#top" className="font-display text-2xl md:text-3xl tracking-tight leading-none">KEFIR JUNGE</a>
      <nav className="hidden md:flex gap-8 text-sm uppercase tracking-widest">
        <a href="#drop" className="hover:opacity-60">Drop</a>
        <a href="#kultur" className="hover:opacity-60">Kultur</a>
        <a href="#kontakt" className="hover:opacity-60">Kontakt</a>
      </nav>
      <a href="#drop" className="text-sm uppercase tracking-widest border border-white px-3 py-1.5 hover:bg-white hover:text-black transition-colors">
        Drop
      </a>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative min-h-[100svh] w-full overflow-hidden">
      <img
        src={heroPicnic.url}
        alt="Vier Freunde im Park mit Kefir Junge Flaschen"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-transparent to-black/40" />
      <div className="relative z-10 flex min-h-[100svh] flex-col justify-end px-5 md:px-10 pb-10 md:pb-16">
        <div className="max-w-5xl">
          <h1 className="font-display text-white text-[18vw] md:text-[12vw] leading-[0.85] uppercase tracking-tight drop-shadow-[0_4px_24px_rgba(0,0,0,0.35)]">
            Kefir<br/>Junge
          </h1>
          <div className="mt-4 md:mt-6 flex flex-wrap items-center gap-3 md:gap-4">
            <span
              className="inline-block font-display text-xl md:text-3xl uppercase px-4 py-2 rotate-[-2deg]"
              style={{ background: "var(--acid)", color: "#000" }}
            >
              In Gut We Trust
            </span>
            <span className="inline-block bg-white/90 px-3 py-1 text-xs md:text-sm uppercase tracking-widest">
              Limited Culture Drop · 2026
            </span>
          </div>
          <p className="mt-6 max-w-xl text-white text-base md:text-xl leading-snug">
            Kalter Kefir für WG-Kühlschrank, Park, Späti und lange Sonntage.
          </p>
          <a
            href="#drop"
            className="mt-8 inline-flex items-center gap-3 bg-black text-white px-7 py-4 font-display text-xl md:text-2xl uppercase tracking-wide hover:bg-[var(--cherry)] transition-colors"
          >
            Drop ansehen
            <span aria-hidden>→</span>
          </a>
        </div>
      </div>
    </section>
  );
}

function Marquee() {
  const phrase = "IN GUT WE TRUST";
  const items = Array.from({ length: 12 }, (_, i) => i);
  return (
    <div className="border-y-2 border-black bg-[var(--acid)] overflow-hidden py-4">
      <div className="marquee flex w-max gap-10 whitespace-nowrap font-display text-3xl md:text-5xl uppercase">
        {items.concat(items).map((i) => (
          <span key={i} className="flex items-center gap-10">
            {phrase}
            <span className="text-[var(--cherry)]">●</span>
          </span>
        ))}
      </div>
    </div>
  );
}

function Statement() {
  return (
    <section id="kultur" className="px-5 md:px-10 py-20 md:py-32 max-w-6xl">
      <p className="font-display text-4xl md:text-7xl uppercase leading-[0.95] tracking-tight">
        Kefir Junge ist <span className="text-[var(--cherry)]">kein</span> Wellness­versprechen.
        Es ist kalter, cremiger Kefir mit <span className="bg-[var(--sky-pop)] px-2">lebenden Kulturen</span>,
        saurem Charakter und genug Haltung für deinen Kühlschrank.
      </p>
    </section>
  );
}

const galleryItems = [
  { src: grandmaKitchen.url, caption: "Afterhour Dairy", color: "var(--orange-pop)", rotate: "1.5deg", span: "md:col-span-7 md:row-span-2", frame: "md:h-full" },
  { src: fridgeLineup.url, caption: "WG-Fridge Approved", color: "var(--bubblegum)", rotate: "-2deg", span: "md:col-span-5", frame: "md:h-[34vh]" },
  { src: grandpaPink.url, caption: "Park Mode", color: "var(--sky-pop)", rotate: "-1deg", span: "md:col-span-5", frame: "md:h-[34vh]" },
];

function Gallery() {
  return (
    <section className="px-5 md:px-10 pb-24">
      <div className="flex items-end justify-between mb-8">
        <h2 className="font-display text-5xl md:text-8xl uppercase leading-none">Kalt­gestellt</h2>
        <span className="hidden md:inline text-xs uppercase tracking-widest text-ink/60">Editorial · 01–03</span>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-12 md:grid-rows-[34vh_34vh] gap-6 md:gap-8">
        {galleryItems.map((g, i) => (
          <figure key={i} className={`relative ${g.span} group`}>
            <div className={`aspect-[4/5] md:aspect-auto ${g.frame} overflow-hidden bg-black`}>
              <img
                src={g.src}
                alt={g.caption}
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
              />
            </div>
            <figcaption
              className="absolute -bottom-4 left-4 md:left-6 font-display text-xl md:text-3xl uppercase px-4 py-2"
              style={{ background: g.color, color: "#000", transform: `rotate(${g.rotate})` }}
            >
              {("0" + (i + 1)).slice(-2)} · {g.caption}
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

const contexts = [
  { title: "WG-Kühlschrank", body: "Steht zwischen Sojasauce und einem Bier von 2023.", color: "var(--bubblegum)", rotate: "-1.5deg" },
  { title: "Park & Picknick", body: "Decke, Speaker, kalter Kefir. Mehr Plan brauchst du nicht.", color: "var(--acid)", rotate: "1deg" },
  { title: "Späti-Fund", body: "Du wolltest Wasser. Du gehst mit Kultur raus.", color: "var(--sky-pop)", rotate: "-0.5deg" },
  { title: "Kater-Frühstück", body: "Kalt, sauer, ehrlich. Fragt nichts.", color: "var(--orange-pop)", rotate: "2deg" },
];

function Contexts() {
  return (
    <section className="px-5 md:px-10 py-24 bg-black text-white">
      <h2 className="font-display text-5xl md:text-8xl uppercase leading-none mb-12">Anwendung</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10">
        {contexts.map((c, i) => (
          <div
            key={i}
            className={`p-7 md:p-10 ${i % 2 ? "md:translate-y-12" : ""}`}
            style={{ background: c.color, color: "#000", transform: `rotate(${c.rotate})` }}
          >
            <div className="font-display text-sm uppercase tracking-widest opacity-70">{("0" + (i + 1)).slice(-2)}</div>
            <h3 className="font-display text-3xl md:text-5xl uppercase mt-2 leading-none">{c.title}</h3>
            <p className="mt-4 text-base md:text-lg leading-snug max-w-sm">{c.body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

const specs = [
  { n: "01", title: "Lebende Kulturen", note: "Echte Kulturen. Keine Diashow.", color: "var(--acid)" },
  { n: "02", title: "Sauer. Kalt. Cremig.", note: "Drei Adjektive. Mehr braucht keiner.", color: "var(--bubblegum)" },
  { n: "03", title: "Limited Culture Drop", note: "Wenn er weg ist, ist er weg.", color: "var(--sky-pop)" },
];

function Specs() {
  return (
    <section id="drop">
      {specs.map((s, i) => (
        <div
          key={i}
          className="border-b-2 border-black px-5 md:px-10 py-10 md:py-14 flex flex-col md:flex-row md:items-baseline gap-4 md:gap-10"
          style={{ background: s.color, color: "#000" }}
        >
          <span className="font-display text-3xl md:text-5xl">{s.n}</span>
          <h3 className="font-display text-5xl md:text-[9vw] uppercase leading-[0.9] flex-1">{s.title}</h3>
          <span className="font-body text-sm md:text-base md:text-right max-w-xs">{s.note}</span>
        </div>
      ))}
    </section>
  );
}

function FinalCTA() {
  return (
    <section id="kontakt" className="relative min-h-[90svh] overflow-hidden">
      <img
        src={grandpaPink.url}
        alt="Kefir Junge nach 03:00"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-[var(--cherry)] mix-blend-multiply" />
      <div className="absolute inset-0 bg-black/20" />
      <div className="relative z-10 flex min-h-[90svh] flex-col justify-end px-5 md:px-10 py-16">
        <h2 className="font-display text-white text-[16vw] md:text-[10vw] uppercase leading-[0.85]">
          Kultur gehört<br/>kalt­gestellt.
        </h2>
        <p className="mt-6 max-w-xl text-white text-lg md:text-2xl">
          Hol dir den Kefir, der aussieht, als hätte er nach 03:00 Uhr noch Pläne.
        </p>
        <a
          href="#"
          className="mt-8 self-start inline-flex items-center gap-3 bg-white text-black px-8 py-5 font-display text-2xl md:text-3xl uppercase tracking-wide hover:bg-[var(--acid)] transition-colors"
        >
          Zum Drop <span aria-hidden>→</span>
        </a>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="px-5 md:px-10 py-8 flex flex-wrap items-center justify-between gap-3 text-xs uppercase tracking-widest">
      <span>© Kefir Junge</span>
      <span>In Gut We Trust</span>
      <span>Berlin · Späti · Park · WG</span>
    </footer>
  );
}
