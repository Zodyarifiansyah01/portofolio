import React, { useEffect, useState, useMemo, useRef } from "react";
import { imagesdata } from "../../data/index";
import { motion } from "framer-motion";
import CaseWorkTop from "../../components/CaseWorkTop";
import PortofolioDisplay from "../../components/PortfolioDisplay";
import TechBadge from "../../components/TechBadge";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SiJavascript, SiTailwindcss } from "react-icons/si";
import {
  FiCreditCard,
  FiAward,
  FiUserCheck,
  FiFileText,
  FiCheck,
} from "react-icons/fi";

const features = [
  {
    icon: <FiCreditCard />,
    title: "Pemantauan Pembayaran",
    desc: "Lacak status uang kuliah dan biaya lainnya. Notifikasi tenggat waktu dan saldo yang harus dibayar membantu orang tua memastikan anak tidak terhambat masalah administrasi.",
    tone: "bg-white/35 border-[#171717]/15",
    iconTone: "bg-[#d45d3f]/10 text-[#d45d3f]",
  },
  {
    icon: <FiAward />,
    title: "Laporan Nilai",
    desc: "Lihat nilai akademik per mata kuliah maupun nilai keseluruhan, sehingga orang tua bisa lebih terlibat dan memberi dukungan yang diperlukan.",
    tone: "bg-white/35 border-[#171717]/15",
    iconTone: "bg-[#d45d3f]/10 text-[#d45d3f]",
  },
  {
    icon: <FiUserCheck />,
    title: "Pantauan Kehadiran",
    desc: "Ketahui tingkat kehadiran anak dalam perkuliahan untuk memastikan anak tetap disiplin dan tidak bermasalah dengan absensi.",
    tone: "bg-white/35 border-[#171717]/15",
    iconTone: "bg-[#d45d3f]/10 text-[#d45d3f]",
  },
  {
    icon: <FiFileText />,
    title: "Transkrip Akademik",
    desc: "Akses transkrip lengkap berisi seluruh mata kuliah, nilai, dan status kelulusan untuk melihat perkembangan akademik anak dalam jangka panjang.",
    tone: "bg-white/35 border-[#171717]/15",
    iconTone: "bg-[#d45d3f]/10 text-[#d45d3f]",
  },
];

const benefits = [
  {
    title: "Akses Real-Time",
    desc: "Informasi akurat dan terkini tanpa perlu menunggu laporan dari anak.",
  },
  {
    title: "Komunikasi Lebih Baik",
    desc: "Memudahkan orang tua dan anak berdiskusi soal akademik dan administrasi.",
  },
  {
    title: "Pemantauan Prestasi",
    desc: "Orang tua tahu kapan anak membutuhkan dukungan tambahan di bidang akademik.",
  },
  {
    title: "Kehadiran Terpantau",
    desc: "Kehadiran anak di perkuliahan bisa dipantau secara langsung.",
  },
];

// untuk card tampilan aplikasi yang paling bawah
const Card = ({ children, className = "" }) => (
  <div
    className={`border border-[#171717]/15 bg-white/35 p-6 md:p-8 ${className}`}
  >
    {children}
  </div>
);
const featureChips = ["Pembayaran", "Nilai akademik", "Kehadiran", "Transkrip"];

// bagian link Detail Works - My Wali
const SectionTitle = ({ children }) => (
  <h2 className="mb-5 flex items-center gap-3 text-xl font-bold text-[#171717] lg:text-2xl">
    <span className="h-6 w-1 bg-[#d45d3f]" />
    {children}
  </h2>
);

gsap.registerPlugin(ScrollTrigger);
const DetailMyWali = ({ dataId }) => {
  const pageRef = useRef(null);
  const workItem = useMemo(
    () => imagesdata.find((item) => item.slug === dataId),
    [dataId],
  );

  useEffect(() => {
    if (!workItem) return;

    const ctx = gsap.context(() => {
      // Panah scroll memantul terus (di luar timeline)
      gsap.to("#scroll-arrow", {
        y: 6,
        repeat: -1,
        yoyo: true,
        duration: 0.7,
        ease: "power1.inOut",
      });

      const TOTAL = 6; // total durasi timeline, dipakai untuk layer yang berjalan terus

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: "#pin-section",
          start: "top top",
          end: () => "+=" + window.innerHeight * 2.5,
          scrub: 1,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
        defaults: { ease: "none" },
      });

      // ---- Layer yang berjalan sepanjang scroll ----
      tl.fromTo(
        "#ghost-text",
        { xPercent: 0 },
        { xPercent: -45, duration: TOTAL },
        0,
      )
        .fromTo(
          "#progress-bar",
          { scaleX: 0 },
          { scaleX: 1, duration: TOTAL },
          0,
        )
        .fromTo(
          "#deco-circle",
          { scale: 0.7, rotate: 0 },
          { scale: 1.6, rotate: 90, duration: TOTAL },
          0,
        )
        .fromTo(
          "#deco-circle-2",
          { scale: 1, opacity: 1 },
          { scale: 2.2, opacity: 0.3, duration: TOTAL },
          0,
        )
        .to("#scroll-hint", { opacity: 0, duration: 0.4 }, 0);

      // ---- Tahap 1 → 2: info keluar ----
      tl.fromTo(
        "#project-info",
        { opacity: 1, y: 0, scale: 1.1 },
        { opacity: 0, y: -50, scale: 0.95, ease: "power2.inOut", duration: 1 },
        0.2,
      )
        .to("#step-1", { opacity: 0, duration: 0.3 }, 0.8)
        .to("#step-2", { opacity: 1, duration: 0.3 }, 0.8);

      // ---- Tahap 2: description masuk ----
      tl.fromTo(
        "#desc-label",
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, ease: "power2.out", duration: 0.6 },
        0.9,
      )
        .fromTo(
          "#project-description",
          { opacity: 0, y: 40 },
          { opacity: 1, y: 0, ease: "power2.out", duration: 0.8 },
          1.0,
        )
        .fromTo(
          ".feature-chip",
          { opacity: 0, y: 20, scale: 0.9 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            ease: "back.out(1.7)",
            duration: 0.5,
            stagger: 0.2,
          },
          1.5,
        );

      // ---- Tahap 2 → 3: semua isi tahap 2 keluar (termasuk chip) ----
      tl.to(
        ["#desc-label", "#project-description"],
        { opacity: 0, y: -30, ease: "power2.in", duration: 0.7 },
        3.2,
      )
        .to(
          ".feature-chip",
          {
            opacity: 0,
            y: -20,
            ease: "power2.in",
            duration: 0.5,
            stagger: 0.05,
          },
          3.2,
        )
        .to("#step-2", { opacity: 0, duration: 0.3 }, 3.2 + 0.4)
        .to("#step-3", { opacity: 1, duration: 0.3 }, 3.2 + 0.4);

      // tahap 3
      // ---- Tahap 3: fitur masuk (mulai SETELAH tahap 2 selesai keluar) ----
      tl.fromTo(
        "#desc-label-feature",
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, ease: "power2.out", duration: 0.5 },
        3.9,
      ).fromTo(
        ".feature-item",
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          ease: "power2.out",
          duration: 0.6,
          stagger: 0.25,
        },
        3.9 + 0.2,
      );
    }, pageRef);

    return () => ctx.revert();
  }, [workItem]);

  if (!workItem) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#e7e3dc] px-4 text-[#171717] Helvetica-regular">
        <p className="border border-[#171717]/20 px-6 py-3 text-base font-medium text-[#171717]/70">
          Item tidak ditemukan.
        </p>
      </div>
    );
  }

  // Pecah deskripsi kontribusi menjadi daftar poin tunggal
  const contributions = (workItem.desc || "")
    .split("\n")
    .flatMap((paragraph) => paragraph.split(". "))
    .map((point) => point.trim().replace(/\.+$/, ""))
    .filter(Boolean);

  return (
    <div
      ref={pageRef}
      className="relative container min-h-screen bg-[#e7e3dc] text-[#171717] Helvetica-regular"
    >
      {/* ===== Bagian yang di-pin: header + hero ===== */}
      <div id="pin-section" className="flex min-h-screen flex-col">
        <CaseWorkTop className="workTop" />

        <div
          id="project-overview"
          className="relative mx-4 mb-8 flex-1 overflow-hidden border-y border-[#171717]/20 lg:mx-6"
        >
          {/* ----- Lapisan dekoratif ----- */}
          <div
            id="ghost-text"
            aria-hidden="true"
            className="pointer-events-none absolute bottom-[-4vw] left-0 select-none whitespace-nowrap font-noto-serif text-[22vw] leading-none text-transparent"
            style={{ WebkitTextStroke: "1px rgba(23,23,23,0.12)" }}
          >
            My Wali · My Wali · My Wali
          </div>

          <div
            id="deco-circle"
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 h-[45vmin] w-[45vmin] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#d45d3f]/30"
          />
          <div
            id="deco-circle-2"
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 h-[30vmin] w-[30vmin] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#d45d3f]/[0.06]"
          />

          {/* Info pojok */}
          <div className="absolute left-4 top-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#171717]/50">
            {workItem.tahunAwal}
            {workItem.tahunAkhir ? ` — ${workItem.tahunAkhir}` : ""}
          </div>
          <div className="absolute right-4 top-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#171717]/50">
            Web App
          </div>

          {/* ----- Konten 1: info ----- */}
          <div
            id="project-info"
            className="absolute inset-0 z-10 flex flex-col items-center justify-center px-4 text-center"
          >
            <p className="mb-3 text-base font-semibold uppercase tracking-[0.2em] text-[#d45d3f] sm:text-sm">
              Project overview
            </p>
            <p className="max-w-md font-noto-serif text-2xl leading-relaxed sm:text-4xl ">
              Platform pemantauan pendidikan yang membuat orang tua selalu
              terhubung dengan perjalanan belajar anak
            </p>
            <div className="mt-5 flex flex-wrap justify-center gap-2">
              {workItem.tahunAwal && (
                <span className="rounded-full border border-[#171717]/20 px-3.5 py-1 text-sm font-medium text-[#171717]/65">
                  {workItem.bulanAwal} {workItem.tahunAwal}
                </span>
              )}
              <span className="rounded-full border border-[#171717]/20 px-3.5 py-1 text-sm font-medium text-[#171717]/65">
                Web App
              </span>
            </div>
          </div>

          {/* ----- Konten 2: description ----- */}
          <div className="pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-center px-4 text-center">
            <p
              id="desc-label"
              className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-[#d45d3f] opacity-0"
            >
              Tentang proyek
            </p>
            <p
              id="project-description"
              className="max-w-2xl text-base leading-relaxed text-[#171717]/80 opacity-0 lg:text-xl"
            >
              <strong>My Wali</strong> membantu orang tua memantau pendidikan
              anak yang sedang berkuliah. Pembayaran, nilai akademik, dan
              transkrip bisa diakses dengan mudah, sehingga orang tua tetap
              mengikuti perkembangan anak tanpa harus terlibat langsung dalam
              setiap proses administratif di kampus.
            </p>
            <div className="mt-5 flex flex-wrap gap-2.5">
              {featureChips.map((chip) => (
                <span
                  key={chip}
                  className="feature-chip inline-flex items-center rounded-full border border-[#171717]/20 bg-[#171717]/[0.03] px-4 py-1.5 text-sm font-medium leading-none text-[#171717]/70 opacity-0 transition-colors duration-200 hover:border-[#171717]/40 hover:bg-[#171717]/[0.06] hover:text-[#171717]"
                >
                  {chip}
                </span>
              ))}
            </div>
          </div>

          {/* kontent 3 */}
          <div className="pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-center px-4 text-center">
            <p
              id="desc-label-feature"
              className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-[#d45d3f] opacity-0"
            >
              Tentang Fitur Aplikasi
            </p>
            <div className="grid w-full max-w-5xl grid-cols-1 gap-3 sm:grid-cols-2">
              {features.map((fitur) => (
                <div
                  key={fitur.title}
                  className="feature-item flex items-start gap-3 border border-[#171717]/15 bg-[#e7e3dc]/80 p-4 text-left opacity-0 backdrop-blur-sm"
                >
                  <span
                    className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-lg ${fitur.iconTone}`}
                  >
                    {fitur.icon}
                  </span>
                  <div>
                    <h3 className="text-base font-bold leading-snug lg:text-lg">
                      {fitur.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-[#171717]/70">
                      {fitur.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* ----- Progress + scroll hint ----- */}
          <div className="absolute bottom-4 left-4 right-4 z-10 flex items-center gap-4">
            <div className="relative h-5 w-8 text-xs font-semibold tabular-nums text-[#171717]/60">
              <span id="step-1" className="absolute inset-0">
                01
              </span>
              <span id="step-2" className="absolute inset-0 opacity-0">
                02
              </span>
            </div>
            <div className="h-px flex-1 bg-[#171717]/15">
              <div
                id="progress-bar"
                className="h-full origin-left scale-x-0 bg-[#d45d3f]"
              />
            </div>
            <div
              id="scroll-hint"
              className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#171717]/50"
            >
              Scroll
              <span id="scroll-arrow" className="inline-block">
                ↓
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* ===== Setelah pin dilepas: scroll normal ===== */}
      <motion.div
        className="mx-auto space-y-8 px-4 pb-8 pt-5 lg:px-6 lg:pb-12 lg:pt-8"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        <Card>
          <SectionTitle>Tampilan aplikasi</SectionTitle>
          <PortofolioDisplay dataId={dataId} />
        </Card>
      </motion.div>
    </div>
  );
};

export default DetailMyWali;
