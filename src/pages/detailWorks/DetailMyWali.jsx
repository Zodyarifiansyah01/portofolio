import React, { useEffect, useState } from "react";
import { imagesdata } from "../../data/index";
import { motion } from "framer-motion";
import CaseWorkTop from "../../components/CaseWorkTop";
import PortofolioDisplay from "../../components/PortfolioDisplay";
import TechBadge from "../../components/TechBadge";
import { SiJavascript, SiTailwindcss } from "react-icons/si";
import { FiCreditCard, FiAward, FiUserCheck, FiFileText } from "react-icons/fi";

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

const DetailMyWali = ({ dataId }) => {
  const [workItem, setWorkItem] = useState(null);

  useEffect(() => {
    const item = imagesdata.find((item) => item.slug === dataId);
    setWorkItem(item);
  }, [dataId]);

  if (!workItem) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-white px-4 text-black Helvetica-regular">
        <p className="border border-black/20 px-6 py-3 text-base font-medium text-black/70">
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
    <div className="text-black bg-white Helvetica-regular">
      <CaseWorkTop />
      <motion.div
        className="container mx-auto p-8 lg:p-12"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.2 }}
      >
        <motion.div
          className="mb-8 text-justify"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.8 }}
        >
          <strong className="text-lg block mb-2">
            Deskripsi Aplikasi My Wali
          </strong>
          <p className="text-base lg:text-lg leading-relaxed mb-4">
            My Wali adalah platform pemantauan pendidikan yang membantu orang
            tua mengikuti perkembangan akademik anak yang sedang berkuliah.
            Pembayaran, nilai, kehadiran, dan transkrip dapat diakses melalui
            satu aplikasi yang terintegrasi sehingga proses administrasi kampus
            dapat dipantau dengan lebih mudah dan transparan.
          </p>
        </motion.div>

        <motion.div
          className="mb-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
        >
          <strong className="text-lg block mb-2">
            Fitur Utama yang Dikembangkan
          </strong>
          <ul className="list-decimal text-base lg:text-lg ml-6">
            {features.map((fitur) => (
              <li key={fitur.title} className="leading-relaxed">
                <strong>{fitur.title}:</strong> {fitur.desc}
              </li>
            ))}
          </ul>
        </motion.div>

        <motion.div
          className="mb-8 text-justify"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.2 }}
        >
          <strong className="text-lg block mb-2">Manfaat</strong>
          <ul className="list-decimal text-base lg:text-lg ml-6">
            {[
              "Memberikan akses informasi akademik secara real-time kepada orang tua.",
              "Memudahkan komunikasi orang tua dan anak mengenai perkembangan pendidikan.",
              "Membantu orang tua mengenali kebutuhan dukungan akademik atau administratif anak.",
              "Mengurangi hambatan informasi melalui pemantauan pembayaran, nilai, kehadiran, dan transkrip dalam satu platform.",
            ].map((benefit) => (
              <li key={benefit} className="leading-relaxed">
                {benefit}
              </li>
            ))}
          </ul>
        </motion.div>

        {contributions.length > 0 && (
          <motion.div
            className="mb-8 text-justify"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1.4 }}
          >
            <strong className="text-lg block mb-2">
              Kontribusi Teknis Utama
            </strong>
            <ul className="list-disc text-base lg:text-lg ml-6">
              {contributions.map((point) => (
                <li key={point} className="leading-relaxed">
                  {point}.
                </li>
              ))}
            </ul>
          </motion.div>
        )}

        <motion.div
          className="mb-8 text-justify"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.6 }}
        >
          <strong className="text-lg block mb-2">
            Teknologi yang Digunakan
          </strong>
          <div className="flex flex-wrap gap-4 mt-4">
            <TechBadge icon={<SiJavascript />} name="JavaScript" />
            <TechBadge icon={<SiTailwindcss />} name="Tailwind CSS" />
          </div>
        </motion.div>

        <PortofolioDisplay dataId={dataId} />
      </motion.div>
    </div>
  );
};

export default DetailMyWali;
