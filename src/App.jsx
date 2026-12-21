import { motion, useScroll, useSpring } from "framer-motion";
import {
  ArrowUpRight,
  Mail,
  Phone,
  Cpu,
  Terminal,
  Globe,
  Shield,
} from "lucide-react";

const PROJECTS = [
  {
    num: "01",
    title: "Solar Tracker IoT",
    subtitle: "ESP32 & React MQTT",
    desc: "Prototipe dual-axis solar tracker menggunakan mikrokontroler ESP32 dengan 2 motor servo (capped 90°), 4 modul sensor LDR, 1 DHT11, dan sensor arus INA219. Terintegrasi langsung dengan dashboard monitoring berbasis React & MQTT untuk melacak sudut panel dan efisiensi daya secara real-time.",
    link: "https://github.com/RascaLLLL/solar-tracker-iot-dashboard",
    accent: "bg-[#8f0910]",
    icon: Cpu,
    tags: ["ESP32", "React", "MQTT", "INA219", "DHT11"],
  },
  {
    num: "02",
    title: "Wired Helpdesk",
    subtitle: "Laravel 11 & MySQL",
    desc: "Aplikasi helpdesk dan ticketing internal berbasis Laravel 11 & MySQL. Dilengkapi relasi Eloquent antar departemen (ITS, NET, FAC, BIL), sistem autentikasi middleware, session flash data, serta alur CRUD tiket lengkap dengan antarmuka bersih.",
    link: "https://github.com/kiraISwin",
    accent: "bg-[#1a1a1a]",
    icon: Terminal,
    tags: ["Laravel 11", "PHP", "MySQL", "Blade"],
    image: "/wired.png",
  },
  {
    num: "03",
    title: "bday lutpi",
    subtitle: "Interactive Web & Supabase",
    desc: "Web ucapan ulang tahun interaktif yang dirancang dengan gaya neo-brutalism dan editorial. Menggunakan Supabase sebagai backend serverless untuk menyimpan pesan secara real-time, animasi Lottie, proteksi sanitasi XSS, dan di-deploy cepat di Vercel.",
    link: "https://github.com/kiraISwin",
    accent: "bg-[#8f0910]",
    icon: Globe,
    tags: ["HTML/CSS/JS", "Supabase", "Vercel", "Lottie"],
    image: "/bday.png",
  },
  {
    num: "04",
    title: "DVWA Stored XSS",
    subtitle: "Information Security Lab",
    desc: "Demonstrasi eksploitasi celah Stored XSS dan implementasi mitigasi sanitasi HTML sisi server menggunakan Damn Vulnerable Web Application (DVWA) di lingkungan Kali Linux untuk presentasi UTS Keamanan Informasi.",
    link: "https://github.com/kiraISwin",
    accent: "bg-[#1a1a1a]",
    icon: Shield,
    tags: ["Kali Linux", "DVWA", "Security", "Sanitization"],
    image: "/xss.png",
  },
];

const CERTIFICATES = [
  {
    title: "Belajar Prinsip Pemrograman SOLID",
    issuer: "Dicoding Indonesia",
    year: "2026",
    image: "/certifdicoding.jpg",
  },
  {
    title: "Classical Cryptography",
    issuer: "Cyber Academy",
    year: "2026",
    image: "/certifcyberacademy.jpg",
  },
  {
    title: "Information Security Fundamentals",
    issuer: "Cyber Academy",
    year: "2026",
    image: "/certifcyberfundamentals.jpg",
  },
  {
    title:
      "Exam Prep Summary: AWS Certified Advanced Networking - Specialty (ANS-C01)",
    issuer: "AWS Training & Certification",
    year: "2025",
    image: "/certifaws.jpg",
  },
];

const slideLeft = {
  initial: { opacity: 0, x: -60 },
  whileInView: { opacity: 1, x: 0 },
  viewport: { once: true, amount: 0.25 },
  transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
};

const slideRight = {
  initial: { opacity: 0, x: 60 },
  whileInView: { opacity: 1, x: 0 },
  viewport: { once: true, amount: 0.25 },
  transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
};

const slideUp = {
  initial: { opacity: 0, y: 50 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
};

export default function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <div className="w-full bg-[#080808] text-[#f5f5f5] overflow-x-hidden selection:bg-[#8f0910] selection:text-white">
      {/* Scrolltide Red Progress Bar */}
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 h-1 bg-[#c1121f] origin-left z-50"
      />

      {/* Minimal Floating Nav */}
      <nav className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 px-5 py-2 rounded-full bg-black/80 backdrop-blur-md border border-white/15 flex items-center gap-6 text-[11px] uppercase tracking-[0.18em] text-white/80">
        <a href="#cover" className="hover:text-white transition">
          Cover
        </a>
        <a href="#intro" className="hover:text-white transition">
          Intro
        </a>
        <a href="#project-01" className="hover:text-white transition">
          Projects
        </a>
        <a href="#contact" className="hover:text-white transition">
          Socials
        </a>
      </nav>

      {/* =========================================
          SLIDE 1: COVER HERO (PORTFOLIO)
      ========================================== */}
      <section
        id="cover"
        className="relative w-full min-h-screen flex flex-col justify-between px-6 md:px-14 py-10 overflow-hidden border-b border-white/10"
      >
        {/* Top Huge PORTFOLIO Text */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 w-full text-center pt-6 select-none"
        >
          <h1 className="font-display text-[15vw] md:text-[13.5vw] leading-[0.82] tracking-tighter text-white uppercase">
            PORT<span className="text-[#8f0910]">F</span>OLIO
          </h1>
        </motion.div>

        {/* Center Portrait Frame */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.15 }}
          className="relative z-20 mx-auto -mt-12 md:-mt-28 w-[260px] h-[340px] md:w-[340px] md:h-[440px] bg-gradient-to-b from-[#8f0910] via-[#5c0409] to-[#080808] border border-white/15 flex items-end justify-center overflow-hidden shadow-2xl"
        >
          {/* Kalau sudah taruh foto di public/me.jpg, otomatis muncul */}
          <img
            src="/porto.jpg"
            alt="Luthfi Fadlurrahman"
            onError={(e) => {
              e.currentTarget.style.display = "none";
            }}
            className="w-full h-full object-cover object-top"
          />
        </motion.div>

        {/* Bottom Script Name + Bio */}
        <div className="relative z-30 flex flex-col md:flex-row md:items-end justify-between gap-6 -mt-8 md:-mt-24">
          <div className="text-[11px] uppercase tracking-[0.2em] text-white/50">
            Depok, Jawa Barat • 2026
          </div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.25 }}
            className="max-w-sm text-right ml-auto"
          >
            <div className="font-display font-normal text-2xl sm:text-3xl md:text-4xl text-[#c1121f] uppercase tracking-wide leading-tight">
              Luthfi Fadlurrahman Rabbani
            </div>

            <p className="text-sm md:text-base text-white/80 leading-relaxed text-justify mt-4 max-w-md ml-auto">
              IT Undergraduate di Telkom University Jakarta berlatar belakang
              SMK TKJ. Berfokus pada Computer Networking, Cloud Infrastructure,
              dan Cybersecurity serta membangun aplikasi web full-stack serta
              prototipe IoT berbasis ESP32.
            </p>
          </motion.div>
        </div>
      </section>

      {/* =========================================
          SLIDE 2: INTRODUCTION (RED EDITORIAL)
      ========================================== */}
      <section
        id="intro"
        className="w-full min-h-screen bg-[#8f0910] text-white grid grid-cols-1 lg:grid-cols-12 border-b border-white/10"
      >
        {/* Left Red Content */}
        <motion.div
          {...slideLeft}
          className="lg:col-span-6 p-8 md:p-16 flex flex-col justify-between"
        >
          <div>
            <h2 className="font-display text-4xl md:text-6xl uppercase tracking-tight leading-none">
              INTRODUCTION
            </h2>
            <div className="font-display text-6xl md:text-7xl text-white/95 -mt-4 ml-12 mb-8">
              I&apos;m Luthfi
            </div>

            <p className="text-sm md:text-base text-white/80 leading-relaxed text-justify max-w-2xl">
              Saya Luthfi Fadlurrahman Rabbani, mahasiswa Teknologi Informasi di
              Telkom University Jakarta (2024) dan lulusan SMK Teknik Komputer
              dan Jaringan. Memiliki pengalaman langsung menangani administrasi
              serta troubleshooting perangkat saat PKL di Kantor SAMSAT Depok,
              dan aktif membangun berbagai proyek mulai dari aplikasi helpdesk
              internal (Wired Laravel 11 & MySQL), web interaktif berbasis React
              dan Supabase, hingga prototipe solar tracker IoT (ESP32). Saat ini
              saya memperdalam Computer Networking, Google Cloud Platform, dan
              keamanan siber untuk merancang infrastruktur serta sistem yang
              andal dan aman.
            </p>
          </div>

          {/* Profile Specs (Pengganti Body Measurements) */}
          <div className="border-t border-white/25 pt-6 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div>
              <div className="uppercase tracking-[0.2em] text-white/60 mb-1">
                Core Skills
              </div>
              <p className="text-white/95 leading-relaxed">
                SQL (MySQL/MariaDB), Cisco Packet Tracer, TCP/IP, VLAN, Routing,
                Troubleshooting Hardware &amp; Software, MS Office.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Right Collage Grid */}
        <motion.div
          {...slideRight}
          className="lg:col-span-6 bg-[#0c0c0c] p-6 md:p-10 grid grid-cols-2 gap-4 items-stretch"
        >
          <div className="relative bg-[#161616] border border-white/10 overflow-hidden flex flex-col justify-between min-h-[200px]">
            {/* Gambar full 1 kotak */}
            <img
              src="/HMIT porto.jpg"
              alt="Logo HMIT"
              className="absolute inset-0 w-full h-full object-cover"
            />
            {/* Overlay gelap tipis biar teks tetap kebaca */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-black/20" />

            {/* Teks di atas gambar */}
            <div className="relative z-10 p-6 flex flex-col justify-between h-full">
              <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-white/70">
                Education
              </span>
              <div>
                <div className="font-display text-2xl text-white">2024</div>
                <div className="text-xs text-white/85 mt-1">
                  Telkom University Jakarta Teknologi Informasi
                </div>
              </div>
            </div>
          </div>

          <div className="relative bg-[#161616] border border-[#8f0910]/40 overflow-hidden flex flex-col justify-between min-h-[200px]">
            {/* Foto full 1 kotak */}
            <img
              src="/samsat.jpeg"
              alt="PKL Kantor SAMSAT Depok"
              className="absolute inset-0 w-full h-full object-cover"
            />
            {/* Overlay gelap tipis biar teks tetap kebaca */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-black/20" />

            {/* Teks di atas foto */}
            <div className="relative z-10 p-6 flex flex-col justify-between h-full">
              <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-white/70">
                Internship
              </span>
              <div>
                <div className="font-display text-2xl text-white">SAMSAT</div>
                <div className="text-xs text-white/85 mt-1">
                  PKL Depok (2022–2023) — BBN, SKPD &amp; Troubleshooting
                </div>
              </div>
            </div>
          </div>

          <div className="relative bg-[#161616] border border-white/10 overflow-hidden flex flex-col justify-between min-h-[200px]">
            {/* Foto full 1 kotak */}
            <img
              src="/tasik.jpg"
              alt="Innovillage 2025 — BundaCare"
              className="absolute inset-0 w-full h-full object-cover"
            />
            {/* Overlay gelap tipis biar teks tetap kebaca */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-black/20" />

            {/* Teks di atas foto */}
            <div className="relative z-10 p-6 flex flex-col justify-between h-full">
              <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-white/70">
                Project
              </span>
              <div>
                <div className="font-display text-xl text-white">
                  Innovillage 2025
                </div>
                <div className="text-xs text-white/85 mt-1">
                  BundaCare Konsep Aplikasi Digital Posyandu
                </div>
              </div>
            </div>
          </div>

          <div className="relative overflow-hidden bg-[#141414] border border-white/10 p-6 flex flex-col justify-between min-h-[320px]">
            <img
              src="/labsmk.jpeg"
              alt="Lab SMK Citra Negara"
              className="absolute inset-0 w-full h-full object-cover opacity-60"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-black/30" />

            <div className="relative z-10 text-[10px] font-mono uppercase tracking-[0.2em] text-white/70">
              INFRASTRUCTURE
            </div>

            <div className="relative z-10">
              <h3 className="font-display text-2xl md:text-3xl text-white">
                Lab SMK
              </h3>
              <p className="text-sm text-white/70 mt-1">
                Infrastruktur Jaringan SMK Citra Negara
              </p>
            </div>
          </div>
        </motion.div>
      </section>

      {/* =========================================
          SLIDES 3–6: PROJECTS 01 — 04
      ========================================== */}
      {PROJECTS.map((proj, index) => {
        const Icon = proj.icon;
        const isEven = index % 2 === 0;
        return (
          <section
            key={proj.num}
            id={`project-${proj.num}`}
            className="w-full min-h-[85vh] bg-[#080808] border-b border-white/10 grid grid-cols-1 lg:grid-cols-12 items-center"
          >
            {/* Left Side */}
            <motion.div
              {...(isEven ? slideLeft : slideRight)}
              className={`lg:col-span-6 p-8 md:p-16 flex flex-col justify-center ${
                isEven ? "order-1" : "order-1 lg:order-2"
              }`}
            >
              {/* Huge Outline Header */}
              <div className="relative mb-6 select-none">
                <span className="font-display text-5xl sm:text-7xl md:text-8xl text-outline uppercase tracking-tighter block leading-none">
                  PROJECT {proj.num}
                </span>
                <span className="font-display text-4xl sm:text-6xl text-white absolute left-2 -bottom-2 md:-bottom-3">
                  {proj.title}
                </span>
              </div>

              <div className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#c1121f] mb-4 mt-2">
                {proj.subtitle}
              </div>

              <p className="text-sm text-white/80 leading-relaxed text-justify">
                {proj.desc}
              </p>

              <div className="flex flex-wrap gap-2 mb-8">
                {proj.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-[11px] font-mono px-3 py-1 border border-white/15 text-white/70"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <a
                href={proj.link}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 bg-[#8f0910] hover:bg-[#b10f18] text-white text-xs font-semibold uppercase tracking-widest w-fit transition"
              >
                View Repository <ArrowUpRight size={15} />
              </a>
            </motion.div>

            {/* Right Visual Poster Side */}
            <motion.div
              {...(isEven ? slideRight : slideLeft)}
              className={`lg:col-span-6 h-full min-h-[420px] p-8 md:p-12 flex items-center justify-center ${proj.accent} ${
                isEven ? "order-2" : "order-2 lg:order-1"
              }`}
            >
              <div className="w-full h-full min-h-[340px] border border-white/20 bg-black/30 backdrop-blur-sm p-8 flex flex-col justify-between relative overflow-hidden group">
                {proj.image && (
                  <>
                    <img
                      src={proj.image}
                      alt={proj.title}
                      className="absolute inset-0 w-full h-full object-cover object-top opacity-85 group-hover:scale-105 transition duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-black/20" />
                  </>
                )}

                <div className="relative z-10 flex justify-between items-start">
                  <Icon size={40} className="text-white/90" />
                  <span className="font-display text-6xl text-white/20">
                    {proj.num}
                  </span>
                </div>

                <div className="relative z-10">
                  <div className="text-xs font-mono uppercase tracking-[0.2em] text-white/70 mb-2">
                    Selected Work
                  </div>
                  <div className="font-display text-3xl md:text-4xl text-white uppercase tracking-tight">
                    {proj.title}
                  </div>
                </div>
              </div>
            </motion.div>
          </section>
        );
      })}

      <section
        id="certificates"
        className="min-h-screen bg-[#0a0a0a] border-t border-white/10 px-6 md:px-16 py-20 flex flex-col justify-center"
      >
        <div className="mb-12">
          <div className="text-[10px] font-mono uppercase tracking-[0.25em] text-[#c1121f] mb-2">
            Credentials
          </div>
          <h2 className="font-display text-4xl md:text-6xl text-white uppercase tracking-tight">
            Certificates
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {CERTIFICATES.map((cert, idx) => (
            <div
              key={idx}
              className="bg-[#161616] border border-white/10 overflow-hidden group flex flex-col"
            >
              <div className="relative aspect-[4/3] bg-black/40 overflow-hidden border-b border-white/10">
                <img
                  src={cert.image}
                  alt={cert.title}
                  className="w-full h-full object-contain p-2 group-hover:scale-105 transition duration-500"
                />
              </div>

              <div className="p-5 flex flex-col justify-between flex-1">
                <div>
                  <div className="text-[10px] font-mono uppercase tracking-[0.2em] text-white/50">
                    {cert.issuer} • {cert.year}
                  </div>
                  <div className="font-display text-lg text-white mt-1 leading-snug">
                    {cert.title}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* =========================================
          SLIDE 7: LET'S WORK TOGETHER (SOCIALS)
      ========================================== */}

      <section
        id="contact"
        className="w-full min-h-[80vh] bg-[#080808] grid grid-cols-1 lg:grid-cols-12 items-center px-8 md:px-16 py-20 gap-12"
      >
        <motion.div {...slideUp} className="lg:col-span-6">
          <div className="text-4xl md:text-6xl font-display leading-none uppercase">
            Let&apos;s{" "}
            <span className="font-display normal-case text-6xl md:text-7xl text-[#c1121f] font-normal mx-1">
              WORK
            </span>
          </div>
          <div className="text-4xl md:text-7xl font-display uppercase tracking-tight mb-10">
            TOGETHER
          </div>

          <div className="space-y-4 text-sm md:text-base">
            <a
              href="mailto:fadlurluthfi@gmail.com"
              className="flex items-center gap-3 text-white/80 hover:text-white transition w-fit"
            >
              <Mail size={18} className="text-[#c1121f]" />
              <span>fadlurluthfi@gmail.com</span>
            </a>
            <a
              href="tel:+6287841536363"
              className="flex items-center gap-3 text-white/80 hover:text-white transition w-fit"
            >
              <Phone size={18} className="text-[#c1121f]" />
              <span>0878-4153-6363</span>
            </a>
            <a
              href="https://instagram.com/luffyfdhlr"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-3 text-white/80 hover:text-white transition w-fit"
            >
              <ArrowUpRight size={18} className="text-[#c1121f]" />
              <span>@luffyfdhlr</span>
            </a>
            <a
              href="https://github.com/kiraISwin"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-3 text-white/80 hover:text-white transition w-fit"
            >
              <ArrowUpRight size={18} className="text-[#c1121f]" />
              <span>github.com/kiraISwin</span>
            </a>
          </div>
        </motion.div>

        {/* 3 Vertical Editorial Panels (Persis Referensi) */}
        <motion.div
          {...slideRight}
          className="lg:col-span-6 grid grid-cols-3 gap-3 h-[340px]"
        >
          <div className="bg-[#8f0910] border border-white/15 flex items-end p-4">
            <span className="font-mono text-[10px] uppercase tracking-widest text-white/80">
              Web
            </span>
          </div>
          <div className="bg-[#161616] border border-white/15 flex items-end p-4">
            <span className="font-mono text-[10px] uppercase tracking-widest text-white/80">
              Network
            </span>
          </div>
          <div className="bg-[#242424] border border-white/15 flex items-end p-4">
            <span className="font-mono text-[10px] uppercase tracking-widest text-white/80">
              IoT
            </span>
          </div>
        </motion.div>
      </section>

      <footer className="w-full py-6 px-8 md:px-16 border-t border-white/10 text-[11px] text-white/45 flex flex-col sm:flex-row justify-between gap-2 pb-20">
        <span>© 2026 Luthfi Fadlurrahman Rabbani — Depok, Jawa Barat</span>
        <span>Built with React, Vite, Tailwind &amp; Framer Motion</span>
      </footer>
    </div>
  );
}
