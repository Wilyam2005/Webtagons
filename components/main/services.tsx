"use client";

import { motion } from "framer-motion";
import { SparklesIcon } from "@heroicons/react/24/solid";
import { FaFilePdf, FaDownload, FaExternalLinkAlt } from "react-icons/fa";

import { BUNDLING_PACKAGE, SERVICES } from "@/constants";
import { slideInFromTop } from "@/lib/motion";

export const Services = () => {
  return (
    <section
      id="services"
      className="flex flex-col items-center justify-center py-12 px-6 md:px-10 z-[20] w-full"
    >
      <motion.div
        variants={slideInFromTop}
        className="Welcome-box py-[8px] px-[12px] border border-[#7042f88b] opacity-[0.9] mb-4"
      >
        <SparklesIcon className="text-[#b49bff] mr-[10px] h-5 w-5" />
        <h2 className="Welcome-text text-[13px] font-medium tracking-wide">
          WEBTAGONS Capabilities
        </h2>
      </motion.div>

      <h1 className="text-[40px] font-semibold text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500 pb-12 text-center">
        Our Services
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 w-full max-w-[1240px]">
        {SERVICES.map((service) => (
          <div
            key={service.number}
            className="relative overflow-hidden rounded-lg shadow-lg border border-[#2A0E61] bg-[#03001470] backdrop-blur-sm p-6 hover:border-[#7042f88b] hover:shadow-2xl hover:shadow-[#2A0E61]/40 transition duration-300 group flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between">
                <span className="text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500 font-mono">
                  {service.number}
                </span>
                <span className="h-1.5 w-8 rounded-full bg-gradient-to-r from-purple-500 to-cyan-500 opacity-60"></span>
              </div>
              <h2 className="text-2xl font-semibold text-white mt-4 group-hover:text-cyan-300 transition">
                {service.title}
              </h2>
              <p className="mt-3 text-gray-300 text-sm leading-relaxed">
                {service.description}
              </p>
            </div>

            <div className="pt-6 mt-4 border-t border-[#2A0E61]/60">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 text-xs font-semibold text-purple-400 group-hover:text-cyan-300 transition"
              >
                Consult With Us
                <span>&rarr;</span>
              </a>
            </div>
          </div>
        ))}
      </div>

      {/* Website Bundling Package Showcase Banner */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        viewport={{ once: true }}
        id="bundling-package"
        className="relative overflow-hidden rounded-2xl border border-[#7042f88b] bg-[#03001490] backdrop-blur-md p-6 sm:p-8 lg:p-10 mt-10 w-full max-w-[1240px] shadow-2xl shadow-[#2A0E61]/50"
      >
        {/* Subtle ambient gradient glow matching Space Portfolio palette */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-purple-600/20 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-cyan-500/15 blur-3xl"
        />

        <div className="relative z-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          {/* Left Content: Info & Package Tiers */}
          <div className="flex-1 w-full">
            <div className="Welcome-box py-[6px] px-[12px] border border-[#7042f88b] opacity-[0.95] mb-4">
              <FaFilePdf className="text-cyan-400 mr-[8px] h-4 w-4" />
              <span className="Welcome-text text-[12px] font-medium tracking-wide">
                Official Solutions &amp; Pricing Guide • PDF
              </span>
            </div>

            <h3 className="text-2xl sm:text-3xl font-bold text-white leading-snug">
              Website{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500">
                Bundling Packages
              </span>
            </h3>

            <p className="text-gray-300 text-sm sm:text-base mt-2.5 max-w-[720px] leading-relaxed">
              Pelajari rincian paket layanan, spesifikasi fasilitas, add-on fitur, hingga alur
              kerja Webtagons dalam satu panduan lengkap untuk bisnis, lembaga, dan institusi Anda.
            </p>

            {/* 3 Core Packages Summary Pills */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-5">
              {BUNDLING_PACKAGE.highlights.map((pkg) => (
                <div
                  key={pkg.name}
                  className="rounded-xl border border-[#2A0E61] bg-[#030014]/80 px-4 py-3 hover:border-[#7042f88b] transition"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-semibold text-white">
                      {pkg.name}
                    </span>
                    <span className="text-xs font-mono font-semibold text-cyan-300">
                      {pkg.startingPrice}
                    </span>
                  </div>
                  <p className="text-[11px] text-gray-400 mt-1">{pkg.tiers}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Action Buttons */}
          <div className="w-full lg:w-[270px] flex-shrink-0 flex flex-col sm:flex-row lg:flex-col gap-3">
            <a
              href={BUNDLING_PACKAGE.pdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3.5 px-6 button-primary border border-[#7042f88b] text-white rounded-xl text-sm font-semibold flex items-center justify-center gap-2.5 hover:scale-[1.03] transition shadow-lg shadow-[#2A0E61]/60"
            >
              <FaFilePdf className="h-4 w-4 text-cyan-300" />
              <span>Lihat Bundling Package</span>
              <FaExternalLinkAlt className="h-3 w-3 opacity-80" />
            </a>

            <a
              href={BUNDLING_PACKAGE.pdfUrl}
              download={BUNDLING_PACKAGE.downloadName}
              className="w-full py-3 px-6 border border-[#2A0E61] hover:border-[#7042f88b] bg-[#030014]/80 hover:bg-[#7042f822] text-gray-200 hover:text-white rounded-xl text-sm font-medium flex items-center justify-center gap-2.5 hover:scale-[1.02] transition backdrop-blur-sm"
            >
              <FaDownload className="h-3.5 w-3.5 text-purple-400" />
              <span>Unduh Brosur PDF</span>
            </a>

            <span className="text-[11px] text-gray-400 text-center hidden lg:block">
              Estimasi penawaran fleksibel sesuai kebutuhan
            </span>
          </div>
        </div>
      </motion.div>
    </section>
  );
};
