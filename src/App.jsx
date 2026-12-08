import { useState } from "react";

/*
  Construction company landing page.
  Needs: React 17+ and Tailwind CSS 3+. Fonts load from Google Fonts below.
  Edit the content constants at the top to make it your client's.
*/

const BRAND = "Stonebridge Construction";

const services = [
  {
    name: "Residential building",
    text: "Custom homes, extensions and full renovations, built to your plans or ours.",
  },
  {
    name: "Commercial fit-out",
    text: "Offices, shops and clinics handed over on schedule so you can open on time.",
  },
  {
    name: "Structural and civil works",
    text: "Foundations, retaining walls, roads and drainage by our own site crews.",
  },
  {
    name: "Project management",
    text: "One point of contact for permits, suppliers, subcontractors and budget.",
  },
];

// Sample photos from Unsplash (free under the Unsplash License). Swap for your own.
const unsplash = (id) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=1200&q=70`;

const projects = [
  {
    title: "Meadow Lane Residence",
    type: "Residential",
    detail: "4,200 sq ft, finished in 11 months",
    img: unsplash("1687169503260-85f00f122398"),
    alt: "Timber roof trusses and scaffolding on a new home under construction",
    wide: true,
  },
  {
    title: "Harbour Point Apartments",
    type: "Residential block",
    detail: "2 buildings, finished in 14 months",
    img: unsplash("1772617661103-747cd00f4a2f"),
    alt: "Two apartment buildings under construction wrapped in scaffolding",
  },
  {
    title: "Orchard Court Homes",
    type: "Housing development",
    detail: "24 homes, finished in 10 months",
    img: unsplash("1693639385915-d7a7ddefe8e1"),
    alt: "New home under construction with scaffolding around it",
  },
  {
    title: "Skyline Towers",
    type: "High-rise",
    detail: "3 towers, finished in 26 months",
    img: unsplash("1773643331824-ee399df4e1e5"),
    alt: "Towers under construction with cranes above a city and green hills",
    wide: true,
  },
];

const steps = [
  { title: "Site visit and quote", text: "We walk the site, listen to what you need, and send a fixed-price quote within 5 days." },
  { title: "Plans and permits", text: "We prepare drawings, handle approvals and agree the schedule in writing." },
  { title: "Build", text: "Our crew works to the schedule. You get a weekly photo update and a site walk-through." },
  { title: "Handover", text: "We fix every item on the snag list and give you a 12-month defects warranty." },
];

const SLATE = "bg-[#22282E]";
const YELLOW = "bg-[#F2B705]";

const heading = "font-['Barlow_Condensed'] font-bold tracking-tight";
const focusRing =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2B705]";

function Navbar() {
  return (
    <header className={`${SLATE} text-[#ECEBE7]`}>
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
        <a href="#top" className={`${heading} text-2xl ${focusRing}`}>
          {BRAND}
        </a>
        <nav className="hidden gap-8 text-sm md:flex" aria-label="Main">
          <a className={`hover:text-[#F2B705] ${focusRing}`} href="#services">Services</a>
          <a className={`hover:text-[#F2B705] ${focusRing}`} href="#projects">Projects</a>
          <a className={`hover:text-[#F2B705] ${focusRing}`} href="#process">How we work</a>
        </nav>
        <a
          href="#quote"
          className={`${YELLOW} px-4 py-2 text-sm font-semibold text-[#22282E] hover:bg-[#ffc929] ${focusRing}`}
        >
          Get a quote
        </a>
      </div>
    </header>
  );
}

function Hero() {
  const grid = {
    backgroundImage:
      "linear-gradient(rgba(236,235,231,.07) 1px, transparent 1px), linear-gradient(90deg, rgba(236,235,231,.07) 1px, transparent 1px)",
    backgroundSize: "40px 40px",
  };

  return (
    <section className={`${SLATE} text-[#ECEBE7]`} style={grid}>
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-16 md:grid-cols-2 md:py-24">
        <div>
          <h1 className={`${heading} text-5xl leading-[1.05] md:text-7xl`}>
            Offices, Homes and buildings, finished on the date we promised.
          </h1>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-[#ECEBE7]/80">
            {BRAND} has built houses, offices and civil works for 18 years. Fixed prices, weekly
            updates and our own crews on every site.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="#quote"
              className={`${YELLOW} px-6 py-3 font-semibold text-[#22282E] hover:bg-[#ffc929] ${focusRing}`}
            >
              Request a free quote
            </a>
            <a
              href="#projects"
              className={`border border-[#ECEBE7]/40 px-6 py-3 font-semibold hover:border-[#F2B705] hover:text-[#F2B705] ${focusRing}`}
            >
              See our projects
            </a>
          </div>
        </div>

        {/* Site notice board, like the sign at the gate of a real site */}
        <aside
          aria-label="Current project notice"
          className={`${YELLOW} border-[6px] border-[#ECEBE7] p-6 text-[#22282E] shadow-xl`}
        >
          <p className={`${heading} border-b-4 border-[#22282E] pb-2 text-3xl`}>Site notice</p>
          <dl className="mt-4 divide-y divide-[#22282E]/30">
            {[
              ["Project", "Harbour Point Apartments"],
              ["Builder", BRAND],
              ["Status", "Frame complete, fit-out starting"],
              ["Safety", "412 days without a lost-time incident"],
            ].map(([k, v]) => (
              <div key={k} className="grid grid-cols-[90px_1fr] gap-3 py-3">
                <dt className="font-semibold">{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
        </aside>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section id="services" className="bg-[#ECEBE7] text-[#22282E]">
      <div className="mx-auto max-w-6xl px-5 py-16 md:py-24">
        <h2 className={`${heading} max-w-xl text-4xl md:text-5xl`}>What we build</h2>
        <ul className="mt-10 border-t-2 border-[#22282E]">
          {services.map((s) => (
            <li
              key={s.name}
              className="grid gap-2 border-b border-[#22282E]/30 py-6 md:grid-cols-[1fr_1.4fr] md:gap-10"
            >
              <h3 className={`${heading} text-2xl`}>{s.name}</h3>
              <p className="max-w-prose leading-relaxed text-[#22282E]/80">{s.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section id="projects" className="bg-white text-[#22282E]">
      <div className="mx-auto max-w-6xl px-5 py-16 md:py-24">
        <h2 className={`${heading} text-4xl md:text-5xl`}>Recent projects</h2>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {projects.map((p) => (
            <article
              key={p.title}
              className={`relative flex min-h-[280px] flex-col justify-end overflow-hidden bg-[#22282E] text-[#ECEBE7] ${
                p.wide ? "md:col-span-2" : ""
              }`}
            >
              <img
                src={p.img}
                alt={p.alt}
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover"
              />
              {/* dark gradient keeps the caption readable on any photo */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#22282E]/90 via-[#22282E]/30 to-transparent" />
              <div className="relative p-6">
                <p className="text-sm text-[#F2B705]">{p.type}</p>
                <h3 className={`${heading} text-3xl`}>{p.title}</h3>
                <p className="mt-1 text-sm text-[#ECEBE7]/85">{p.detail}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Process() {
  return (
    <section id="process" className="bg-[#ECEBE7] text-[#22282E]">
      <div className="mx-auto max-w-6xl px-5 py-16 md:py-24">
        <h2 className={`${heading} text-4xl md:text-5xl`}>How a project runs</h2>
        <ol className="mt-10 grid gap-8 md:grid-cols-4">
          {steps.map((s, i) => (
            <li key={s.title} className="border-t-4 border-[#F2B705] pt-4">
              <p className={`${heading} text-4xl text-[#22282E]/40`}>{i + 1}</p>
              <h3 className={`${heading} mt-1 text-2xl`}>{s.title}</h3>
              <p className="mt-2 leading-relaxed text-[#22282E]/80">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Testimonial() {
  return (
    <section className={`${SLATE} text-[#ECEBE7]`}>
      <figure className="mx-auto max-w-3xl px-5 py-16 md:py-20">
        <blockquote className={`${heading} text-3xl leading-snug md:text-4xl`}>
          They finished two weeks early and the final bill matched the quote to the rupee.
        </blockquote>
        <figcaption className="mt-5 text-[#ECEBE7]/70">
          Ayesha Raza, owner of Meadow Lane Residence
        </figcaption>
      </figure>
    </section>
  );
}

function Quote() {
  const [sent, setSent] = useState(false);

  const onSubmit = (e) => {
    e.preventDefault();
    // Replace with your API call or form service.
    setSent(true);
  };

  const field =
    "mt-1 w-full border border-[#22282E]/40 bg-white px-3 py-2 focus:border-[#22282E] " + focusRing;

  return (
    <section id="quote" className="bg-white text-[#22282E]">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-16 md:grid-cols-2 md:py-24">
        <div>
          <h2 className={`${heading} text-4xl md:text-5xl`}>Tell us about your project</h2>
          <p className="mt-4 max-w-md leading-relaxed text-[#22282E]/80">
            Send a few details and we will call you within one working day to book a site visit.
          </p>
        </div>

        {sent ? (
          <p role="status" className={`${YELLOW} self-start p-6 font-semibold`}>
            Thanks, your request is in. We will call you within one working day.
          </p>
        ) : (
          <form onSubmit={onSubmit} className="space-y-4">
            <label className="block">
              <span className="font-semibold">Full name</span>
              <input required name="name" className={field} />
            </label>
            <label className="block">
              <span className="font-semibold">Phone number</span>
              <input required type="tel" name="phone" className={field} />
            </label>
            <label className="block">
              <span className="font-semibold">Project type</span>
              <select name="type" className={field} defaultValue="Residential">
                <option>Residential</option>
                <option>Commercial</option>
                <option>Civil works</option>
                <option>Renovation</option>
              </select>
            </label>
            <label className="block">
              <span className="font-semibold">What do you want built?</span>
              <textarea name="details" rows={4} className={field} />
            </label>
            <button
              type="submit"
              className={`${SLATE} px-6 py-3 font-semibold text-[#ECEBE7] hover:bg-[#1a1f24] ${focusRing}`}
            >
              Send request
            </button>
          </form>
        )}
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className={`${SLATE} text-sm text-[#ECEBE7]/70`}>
      <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-8 md:flex-row md:justify-between">
        <p>© {new Date().getFullYear()} {BRAND}. Licensed and insured.</p>
        <p>info@stonebridge.example, +00 000 0000000</p>
      </div>
      <p className="mx-auto max-w-6xl px-5 pb-8 text-xs text-[#ECEBE7]/50">
        Sample photos by Troy Mortier, Phil Hearing and Onin Elijorde on Unsplash.
      </p>
    </footer>
  );
}

export default function ConstructionLanding() {
  return (
    <div id="top" className="scroll-smooth font-['Source_Sans_3'] text-base antialiased">
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@600;700&family=Source+Sans+3:wght@400;600&display=swap'); html { scroll-behavior: smooth; } @media (prefers-reduced-motion: reduce) { html { scroll-behavior: auto; } }`}</style>
      <Navbar />
      <Hero />
      <Services />
      <Projects />
      <Process />
      <Testimonial />
      <Quote />
      <Footer />
    </div>
  );
}