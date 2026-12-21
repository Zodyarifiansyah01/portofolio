import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { Link } from "react-router-dom";
import { imagesdata } from "../../../data";

const skills = [
  "React.js",
  "JavaScript",
  "Tailwind CSS",
  "HTML",
  "Laravel",
  "GSAP",
  "UI / UX",
  "Figma",
  "Git",
  "REST API",
  "Responsive Design",
];

const SectionLabel = ({ index, children }) => (
  <div className="mb-5 flex items-center gap-3 sm:mb-7">
    <span className="h-2 w-2 rounded-full bg-[#d45d3f]" />
    <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#d45d3f] sm:text-xs sm:tracking-[0.22em]">
      {index && <span className="mr-2 text-[#171717]/40">{index}</span>}
      {children}
    </p>
  </div>
);

const headingClass =
  "font-noto-serif text-5xl leading-[0.95] tracking-[-0.02em] sm:text-6xl md:text-7xl lg:text-8xl lg:tracking-[-0.03em]";

const About = () => {
  const rootRef = useRef(null);

  useLayoutEffect(() => {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reduceMotion) return;

    const ctx = gsap.context(() => {
      gsap.from("[data-reveal]", {
        y: 32,
        autoAlpha: 0,
        duration: 0.9,
        ease: "power3.out",
        stagger: 0.12,
      });

      gsap.to("[data-orb]", {
        y: 24,
        x: -16,
        duration: 6,
        ease: "sine.inOut",
        repeat: -1,
        yoyo: true,
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={rootRef}
      className="relative w-full overflow-x-hidden bg-[#e7e3dc] text-[#171717]"
    >
      {/* Background grid */}
      <div className="pointer-events-none absolute inset-0 opacity-40 [background-image:linear-gradient(to_right,#17171712_1px,transparent_1px),linear-gradient(to_bottom,#17171712_1px,transparent_1px)] [background-size:2.5rem_2.5rem] sm:[background-size:5rem_5rem]" />

      {/* Ambient shapes */}
      <div
        data-orb
        className="pointer-events-none absolute -right-24 top-24 h-64 w-64 rounded-full bg-[#d45d3f]/15 blur-3xl sm:-right-32 sm:h-96 sm:w-96 md:h-[30rem] md:w-[30rem]"
      />
      <div className="pointer-events-none absolute -left-32 top-[60%] h-72 w-72 rounded-full bg-[#d45d3f]/10 blur-3xl md:h-96 md:w-96" />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 sm:px-6 md:px-16">
        {/* Header */}
        <header
          data-reveal
          className="flex flex-wrap items-center justify-between gap-y-2 border-b border-[#171717]/30 py-6 text-[9px] uppercase tracking-[0.2em] sm:py-8 sm:text-[10px] sm:tracking-[0.28em] md:text-xs"
        >
          <span>About / 01</span>
          <span className="hidden md:inline">Designer &amp; Developer</span>
          <span>October 2024 — November 2025</span>
        </header>

        {/* HERO */}
        <section className="flex min-h-[80vh] flex-col justify-center py-16 sm:py-24">
          <div data-reveal>
            <SectionLabel>A little context</SectionLabel>
          </div>

          <h1 data-reveal className={`${headingClass} lg:text-[8.5rem]`}>
            About <em className="font-normal text-[#d45d3f]">me.</em>
          </h1>

          <div
            data-reveal
            className="mt-8 flex flex-col gap-4 sm:mt-12 sm:flex-row sm:items-end sm:justify-between sm:gap-8"
          >
            <p className="max-w-2xl text-base leading-relaxed text-[#171717]/75 md:text-xl">
              Saya lulusan Teknik Informatika Universitas Esa Unggul tahun
              <em className="font-normal text-[#d45d3f]"> 2023</em>. Saya
              tertarik pada dunia pembuatan website dan aplikasi, terutama
              bagaimana membuat tampilan yang indah sekaligus mudah digunakan.
              Saya senang belajar hal baru dan selalu berusaha menghadirkan
              solusi digital yang benar-benar berguna bagi penggunanya.
            </p>

            <span className="hidden shrink-0 text-right text-xs uppercase tracking-[0.2em] text-[#171717]/40 sm:block">
              Scroll to
              <br />
              continue ↓
            </span>
          </div>
        </section>

        {/* STUDY */}
        <section className="border-t border-[#171717]/30 py-16 sm:py-24">
          <div className="grid gap-10 md:grid-cols-12 md:gap-8">
            <div className="md:col-span-4">
              <SectionLabel index="01">The foundation</SectionLabel>
              <span className="hidden font-noto-serif text-7xl text-[#171717]/15 md:block lg:text-9xl">
                01
              </span>
              <span className="mt-2 hidden text-[10px] uppercase tracking-[0.2em] text-[#171717]/40 md:block">
                Education
              </span>
            </div>

            <div className="md:col-span-8">
              <h2 className={headingClass}>
                Universitas{" "}
                <em className="font-normal text-[#d45d3f]">Esa Unggul.</em>
              </h2>

              <p className="mt-8 max-w-2xl text-base leading-relaxed text-[#171717]/75 md:text-xl">
                Di sini saya membangun fondasi teknologi, kepemimpinan, dan cara
                berpikir yang mendukung pekerjaan saya di dunia web dan UI/UX.
              </p>

              <div className="mt-10 grid grid-cols-2 gap-6 border-t border-[#171717]/20 pt-6 text-xs uppercase tracking-[0.15em] sm:max-w-md">
                <div>
                  <span className="block text-[#171717]/40">Jurusan</span>
                  <span className="mt-1 block text-[#171717]">
                    Teknik Informatika
                  </span>
                </div>
                <div>
                  <span className="block text-[#171717]/40">Lulus</span>
                  <span className="mt-1 block text-[#171717]">2023</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SKILLS */}
        <section className="border-t border-[#171717]/30 py-16 sm:py-24">
          <div className="grid gap-10 md:grid-cols-12 md:gap-8">
            <div className="md:col-span-4">
              <SectionLabel index="02">What I work with</SectionLabel>
              <span className="hidden font-noto-serif text-7xl text-[#171717]/15 md:block lg:text-9xl">
                02
              </span>
              <span className="mt-2 hidden text-[10px] uppercase tracking-[0.2em] text-[#171717]/40 md:block">
                Skills
              </span>
            </div>

            <div className="md:col-span-8">
              <h2 className={headingClass}>
                My <em className="font-normal text-[#d45d3f]">skills.</em>
              </h2>

              <ul className="mt-10 flex flex-wrap gap-2 sm:gap-3">
                {skills.map((skill) => (
                  <li
                    key={skill}
                    className="rounded-full border border-[#171717]/25 px-4 py-2 text-[11px] uppercase tracking-[0.1em] transition-colors duration-300 hover:border-[#d45d3f] hover:bg-[#d45d3f] hover:text-[#e7e3dc] sm:text-xs md:text-sm"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* PORTFOLIO */}
        <section className="border-t border-[#171717]/30 py-16 sm:py-24">
          <SectionLabel index="03">Selected work</SectionLabel>

          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <h2 className={headingClass}>
              My <em className="font-normal text-[#d45d3f]">work.</em>
            </h2>

            <div className="hidden text-right md:block">
              <span className="block font-noto-serif text-5xl text-[#171717]/15">
                03
              </span>
              <span className="text-[10px] uppercase tracking-[0.2em] text-[#171717]/40">
                Portfolio
              </span>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:mt-14 sm:grid-cols-2 md:grid-cols-3">
            {imagesdata.map((item, index) => (
              <Link
                key={item.id}
                to={`/Detail-Works/${item.slug}`}
                className="group relative flex min-h-[13rem] flex-col justify-between overflow-hidden rounded-sm border border-[#171717]/25 p-5 transition-all duration-500 hover:-translate-y-1 hover:border-[#d45d3f] hover:bg-[#d45d3f] hover:text-[#e7e3dc] sm:min-h-[16rem]"
              >
                <div>
                  <div className="flex items-start justify-between">
                    <span className="text-xs text-[#171717]/40 transition-colors group-hover:text-[#e7e3dc]/70">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="text-lg transition-transform duration-500 group-hover:-translate-y-1 group-hover:translate-x-1">
                      ↗
                    </span>
                  </div>

                  {/* Gambar kecil: muncul saat hover */}
                  <div className="mt-3 h-0 overflow-hidden opacity-0 transition-all duration-500 ease-out group-hover:h-24 group-hover:opacity-100">
                    <img
                      src={item.img}
                      alt={item.titleApp}
                      loading="lazy"
                      className="h-24 w-full rounded-sm object-cover"
                    />
                  </div>
                </div>

                <div>
                  <h3 className="font-noto-serif text-2xl leading-tight sm:text-3xl">
                    {item.titleApp}
                  </h3>
                  <p className="mt-3 text-[10px] uppercase tracking-[0.15em] text-[#171717]/50 transition-colors group-hover:text-[#e7e3dc]/80">
                    {item.title}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Footer label */}
        <footer className="flex items-center justify-between border-t border-[#171717]/20 py-6 text-[9px] uppercase tracking-[0.16em] text-[#171717]/50 sm:text-[10px] sm:tracking-[0.2em]">
          <span>End of page</span>
          <a href="#" className="transition-colors hover:text-[#d45d3f]">
            Back to top ↑
          </a>
        </footer>
      </div>
    </div>
  );
};

export default About;
