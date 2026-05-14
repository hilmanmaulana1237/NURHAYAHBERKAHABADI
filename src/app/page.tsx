"use client";

import Image from "next/image";
import { FloatingNav } from "@/components/ui/floating-navbar";
import { TextGenerateEffect } from "@/components/ui/text-generate-effect";
import {
  IconArrowRight,
  IconBriefcase,
  IconBuilding,
  IconBuildingBridge,
  IconCertificate,
  IconCheck,
  IconCurrencyDollar,
  IconDeviceDesktop,
  IconFileCertificate,
  IconHammer,
  IconHome,
  IconInfoCircle,
  IconMapPin,
  IconPalette,
  IconPlant,
  IconRoad,
  IconShieldCheck,
  IconSofa,
  IconTool,
  IconTruckDelivery,
  IconUser,
} from "@tabler/icons-react";

const navItems = [
  { name: "Beranda", link: "/", icon: <IconHome className="h-4 w-4" /> },
  { name: "Profil", link: "#profil", icon: <IconInfoCircle className="h-4 w-4" /> },
  { name: "Layanan", link: "#layanan", icon: <IconBriefcase className="h-4 w-4" /> },
  { name: "KBLI", link: "#kbli", icon: <IconFileCertificate className="h-4 w-4" /> },
  { name: "Kontak", link: "#kontak", icon: <IconMapPin className="h-4 w-4" /> },
];

const companyStats = [
  { label: "Didirikan", value: "30 Okt 2026" },
  { label: "Modal Dasar", value: "Rp 500 Juta" },
  { label: "Akta Notaris", value: "No. 024" },
];

const profileCards = [
  {
    title: "Sejarah & Legalitas",
    icon: IconCertificate,
    description:
      "CV. Alim Rugi Abadi resmi didirikan pada 30 Oktober 2026 di Kabupaten Tasikmalaya melalui Akta Notaris Nani Umbaginawangasih, S.H., M.Kn.",
  },
  {
    title: "Fokus Bisnis",
    icon: IconBriefcase,
    description:
      "Perusahaan bergerak sebagai entitas multisektoral yang mengintegrasikan jasa, perdagangan, dan konstruksi dalam satu ekosistem layanan.",
  },
  {
    title: "Visi Masa Depan",
    icon: IconShieldCheck,
    description:
      "Di bawah kepemimpinan Direktur Hasbi Nurwahid, perusahaan berfokus pada manajemen proyek yang efisien dan dampak berkelanjutan.",
  },
];

const services = [
  {
    title: "Konstruksi & Sipil",
    icon: IconHammer,
    image: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=1400&auto=format&fit=crop",
    description:
      "Pembangunan gedung hunian, kantor, infrastruktur jalan, jembatan, sistem irigasi, drainase, dan pekerjaan sipil strategis.",
  },
  {
    title: "Trading & Supply",
    icon: IconTruckDelivery,
    image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=1400&auto=format&fit=crop",
    description:
      "Penyediaan grosir perangkat IT, software, tekstil pakaian jadi, mesin pertanian, serta alat rumah tangga dan operasional.",
  },
  {
    title: "Spesialis Finishing",
    icon: IconSofa,
    image: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?q=80&w=1400&auto=format&fit=crop",
    description:
      "Layanan interior, pemasangan aluminium dan kaca, pengerjaan plafon, pengecatan, dekorasi, saniter, dan plumbing.",
  },
];

const infrastructureItems = [
  { label: "Bangunan sipil", icon: IconBuilding },
  { label: "Jalan & jembatan", icon: IconBuildingBridge },
  { label: "Irigasi & drainase", icon: IconRoad },
  { label: "Pengeboran sumur air tanah", icon: IconTool },
];

const supplyItems = [
  { label: "Perdagangan besar perangkat IT & software", icon: IconDeviceDesktop },
  { label: "Mesin pertanian & peralatan modern", icon: IconPlant },
  { label: "Distribusi tekstil & pakaian jadi", icon: IconTruckDelivery },
  { label: "Dekorasi interior & eksterior premium", icon: IconPalette },
];

const kbliRows = [
  {
    sector: "Konstruksi Gedung",
    code: "41011-41019",
    scope: "Hunian, kantor, industri, kesehatan, pendidikan",
  },
  {
    sector: "Konstruksi Sipil",
    code: "42101-42207",
    scope: "Jalan, jembatan, irigasi, sumur air tanah",
  },
  {
    sector: "Konstruksi Khusus",
    code: "43301-43309",
    scope: "Pemasangan kaca, lantai, pengecatan, interior",
  },
  {
    sector: "Perdagangan Besar",
    code: "46100-46512",
    scope: "IT, tekstil, mesin pertanian, alat rumah tangga",
  },
];

const missions = [
  "Memberikan solusi konstruksi yang presisi, aman, dan tepat waktu.",
  "Memperkuat rantai pasok perdagangan melalui produk berkualitas unggul.",
  "Meningkatkan kompetensi SDM dan tata kelola perusahaan yang transparan.",
];

function SectionLabel({
  icon,
  children,
}: {
  icon: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/90 dark:bg-white/10 border border-brand-tosca/35 text-sm text-brand-tosca mb-6 backdrop-blur-sm shadow-sm">
      {icon}
      <span>{children}</span>
    </div>
  );
}

export default function Home() {
  return (
    <main className="bg-background-alt dark:bg-brand-black min-h-screen selection:bg-brand-tosca/30 selection:text-brand-tosca font-sans text-neutral-600 dark:text-brand-gray overflow-x-hidden">
      <FloatingNav navItems={navItems} ctaLabel="Hubungi Kami" ctaLink="#kontak" />

      <section className="relative min-h-screen overflow-hidden bg-brand-black">
        <Image
          src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?q=80&w=2200&auto=format&fit=crop"
          alt="Konstruksi profesional"
          fill
          priority
          className="object-cover grayscale-[45%]"
        />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(184,149,81,0.38),transparent_30%),linear-gradient(120deg,rgba(0,0,0,0.92),rgba(12,19,34,0.74)_48%,rgba(0,0,0,0.86))]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(184,149,81,0.08)_1px,transparent_1px),linear-gradient(to_bottom,rgba(184,149,81,0.08)_1px,transparent_1px)] bg-[size:52px_52px] opacity-70" />

        <div className="relative z-10 max-w-7xl mx-auto min-h-screen px-4 md:px-6 pt-28 pb-16 flex flex-col justify-center">
          <div className="grid lg:grid-cols-[1.05fr_0.95fr] gap-12 lg:gap-16 items-center">
            <div>
              <div className="px-5 py-2 rounded-full border border-brand-tosca/40 text-brand-tosca shadow-[0_0_28px_rgba(184,149,81,0.25)] text-xs md:text-sm tracking-[0.2em] uppercase font-medium bg-black/40 backdrop-blur-md w-fit">
                Company Profile <span className="text-white">2026</span>
              </div>

              <TextGenerateEffect
                words="CV. Alim Rugi Abadi"
                className="text-4xl md:text-6xl lg:text-7xl font-light text-white tracking-tight leading-tight z-10 mt-4"
              />

              <p className="text-neutral-200 text-base md:text-xl max-w-2xl mt-7 font-light leading-relaxed">
                Membangun dengan integritas, tumbuh melalui kepercayaan, dan memberikan nilai nyata bagi setiap kemitraan.
              </p>

              <div className="mt-10 flex flex-col sm:flex-row gap-4">
                <a
                  href="#layanan"
                  className="inline-flex items-center justify-center gap-3 px-8 py-4 rounded-full bg-brand-tosca text-white font-semibold hover:bg-brand-darkTosca hover:scale-[1.02] shadow-[0_0_40px_rgba(184,149,81,0.42)] transition-all text-sm md:text-base"
                >
                  Lihat Layanan
                  <IconArrowRight className="w-5 h-5" />
                </a>
                <a
                  href="#profil"
                  className="inline-flex items-center justify-center gap-3 px-8 py-4 rounded-full border border-white/20 text-white font-medium hover:bg-white/10 hover:border-brand-gold/70 hover:text-brand-gold transition-colors text-sm md:text-base backdrop-blur-sm bg-white/5"
                >
                  Profil Perusahaan
                </a>
              </div>
            </div>

            <div className="relative">
              <div className="absolute inset-0 bg-brand-tosca/20 blur-3xl rounded-full" />
              <div className="relative bg-black/58 border border-brand-tosca/25 backdrop-blur-2xl rounded-[2rem] p-6 md:p-8 shadow-[0_0_80px_rgba(0,0,0,0.55)] overflow-hidden">
                <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-brand-gold to-transparent" />
                <div className="flex flex-col sm:flex-row sm:items-start gap-5 mb-8">
                  <div className="relative h-20 w-40 rounded-[1.25rem] bg-white border border-brand-gold/50 shadow-[0_18px_40px_rgba(0,0,0,0.28)] flex shrink-0 items-center justify-center p-3">
                    <Image
                      src="/image.png"
                      width={180}
                      height={108}
                      alt="Logo CV. Alim Rugi Abadi"
                      className="h-full w-full object-contain"
                      priority
                    />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-[0.22em] text-brand-gold mb-2">Kantor Pusat</p>
                    <h1 className="text-2xl md:text-3xl font-light text-white leading-tight">
                      Sukamanah, Sukapancar, Sukaresik
                    </h1>
                    <p className="text-neutral-200 mt-3 text-sm leading-relaxed">
                      Kampung Sukamanah, RT 002, RW 008, Desa Sukapancar, Kecamatan Sukaresik, Kabupaten Tasikmalaya, Jawa Barat.
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {companyStats.map((stat) => (
                    <div key={stat.label} className="rounded-2xl border border-white/10 bg-white/[0.06] p-4">
                      <p className="text-xs text-neutral-300 mb-2">{stat.label}</p>
                      <p className="text-white font-semibold leading-snug">{stat.value}</p>
                    </div>
                  ))}
                </div>

                <div className="mt-6 rounded-2xl border border-brand-gold/25 bg-brand-gold/10 p-5">
                  <div className="flex items-center gap-3 text-brand-gold font-semibold mb-2">
                    <IconUser className="w-5 h-5" />
                    Hasbi Nurwahid
                  </div>
                  <p className="text-sm text-neutral-200 leading-relaxed">
                    Direktur yang memimpin penguatan operasional, legalitas, dan kemitraan strategis perusahaan.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="profil" className="py-24 md:py-32 px-4 w-full relative overflow-hidden bg-background-alt">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_0%,rgba(184,149,81,0.13),transparent_32%)]" />

        <div className="relative z-10 max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-[1.04fr_0.96fr] gap-8 lg:gap-12 items-stretch mb-16 md:mb-20">
            <div className="rounded-[2rem] border border-slate-200 bg-white p-7 md:p-10 shadow-sm">
              <SectionLabel icon={<IconInfoCircle className="w-4 h-4" />}>Kata Pengantar</SectionLabel>
              <h2 className="text-3xl md:text-5xl font-light text-foreground tracking-tight">
                Mitra usaha yang dibangun di atas <span className="font-bold text-brand-tosca">kepercayaan</span>.
              </h2>
              <p className="text-slate-700 mt-6 text-sm md:text-lg leading-relaxed">
                CV. Alim Rugi Abadi didirikan untuk menjawab kebutuhan industri konstruksi dan perdagangan yang kompetitif dengan mengedepankan keberkahan dan keberlanjutan. Profil ini menjadi jembatan informasi yang kredibel sekaligus pembuka peluang kolaborasi strategis yang saling menguntungkan.
              </p>
            </div>

            <div className="relative min-h-[340px] overflow-hidden rounded-[2rem] border border-slate-200 bg-brand-black shadow-xl">
              <Image
                src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1600&auto=format&fit=crop"
                fill
                className="object-cover grayscale-[35%]"
                alt="Gedung bisnis"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-black/82 via-brand-black/22 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6">
                <p className="text-brand-gold text-xs uppercase tracking-[0.22em] mb-2">Legalitas & Manajemen</p>
                <p className="text-white text-2xl md:text-3xl font-light leading-tight">
                  Fondasi usaha tertib untuk kemitraan yang aman.
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            {profileCards.map((card) => {
              const Icon = card.icon;
              return (
                <div
                  key={card.title}
                  className="group bg-white dark:bg-white/[0.08] border border-slate-200 dark:border-white/10 rounded-[2rem] p-7 md:p-8 backdrop-blur-xl shadow-sm hover:border-brand-tosca/50 hover:-translate-y-2 hover:shadow-[0_0_48px_rgba(184,149,81,0.16)] transition-all"
                >
                  <div className="w-14 h-14 rounded-2xl bg-brand-tosca/10 border border-brand-tosca/30 flex items-center justify-center mb-6 group-hover:bg-brand-tosca group-hover:text-white transition-colors">
                    <Icon className="w-7 h-7 text-brand-tosca group-hover:text-white" />
                  </div>
                  <h3 className="text-xl md:text-2xl font-semibold text-foreground dark:text-white mb-4">{card.title}</h3>
                  <p className="text-slate-700 dark:text-neutral-200 text-sm md:text-base leading-relaxed">{card.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-24 md:py-32 px-4 relative overflow-hidden bg-background-alt dark:bg-brand-black">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_20%,rgba(184,149,81,0.18),transparent_28%),radial-gradient(circle_at_18%_80%,rgba(184,149,81,0.2),transparent_34%)]" />
        <div className="relative z-10 max-w-7xl mx-auto grid lg:grid-cols-[0.92fr_1.08fr] gap-10 lg:gap-16 items-stretch">
          <div className="rounded-[2rem] border border-brand-tosca/25 bg-white/80 dark:bg-black/45 backdrop-blur-xl p-8 md:p-10 flex flex-col justify-between">
            <div>
              <SectionLabel icon={<IconShieldCheck className="w-4 h-4" />}>Visi</SectionLabel>
              <h2 className="text-3xl md:text-5xl font-light text-neutral-900 dark:text-white tracking-tight mb-8">
                Menjadi pemimpin pasar multisektoral yang terpercaya.
              </h2>
            </div>
            <p className="text-neutral-600 dark:text-brand-gray text-sm md:text-lg leading-relaxed">
              Perusahaan mengedepankan kualitas hasil karya dan integritas layanan dalam setiap proyek konstruksi dan perdagangan.
            </p>
          </div>

          <div className="grid gap-5">
            <SectionLabel icon={<IconCheck className="w-4 h-4" />}>Misi Strategis</SectionLabel>
            {missions.map((mission, index) => (
              <div
                key={mission}
                className="flex gap-5 rounded-[2rem] border border-neutral-200 dark:border-neutral-800 bg-white/90 dark:bg-black/50 p-6 md:p-7 backdrop-blur-xl hover:border-brand-gold/50 transition-colors"
              >
                <div className="w-12 h-12 rounded-2xl bg-brand-gold/15 border border-brand-gold/30 flex items-center justify-center text-brand-gold font-bold shrink-0">
                  0{index + 1}
                </div>
                <p className="text-neutral-700 dark:text-neutral-200 text-base md:text-xl leading-relaxed">{mission}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="layanan" className="py-24 md:py-32 px-4 w-full relative">
        <div className="absolute inset-0 w-full h-full z-0 overflow-hidden">
          <Image
            src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?q=80&w=2200&auto=format&fit=crop"
            fill
            className="object-cover grayscale"
            alt="Operasional bisnis"
          />
          <div className="absolute inset-0 bg-background-alt/97 dark:bg-brand-black/97" />
          <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(184,149,81,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(184,149,81,0.05)_1px,transparent_1px)] bg-[size:44px_44px]" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto">
          <div className="mb-16 md:mb-20 max-w-3xl rounded-[2rem] border border-slate-200 dark:border-white/10 bg-white/90 dark:bg-white/[0.07] p-7 md:p-9 backdrop-blur-xl shadow-sm">
            <SectionLabel icon={<IconBriefcase className="w-4 h-4" />}>Portfolio Layanan</SectionLabel>
            <h2 className="text-3xl md:text-5xl font-light text-foreground dark:text-white tracking-tight mb-5">
              Solusi terintegrasi untuk <span className="font-bold text-brand-tosca">konstruksi</span> dan perdagangan umum.
            </h2>
            <p className="text-slate-700 dark:text-neutral-200 text-sm md:text-lg leading-relaxed">
              Layanan perusahaan disusun untuk mendukung proyek dari kebutuhan sipil, rantai pasok, hingga finishing ruang yang presisi.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            {services.map((service) => {
              const Icon = service.icon;
              return (
                <div
                  key={service.title}
                  className="group relative min-h-[430px] overflow-hidden rounded-[2rem] border border-neutral-200 dark:border-neutral-800 bg-black shadow-xl"
                >
                  <Image
                    src={service.image}
                    fill
                    alt={service.title}
                    className="object-cover grayscale-[35%] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/55 to-black/10" />
                  <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand-tosca to-transparent" />
                  <div className="absolute inset-0 p-7 md:p-8 flex flex-col justify-end">
                    <div className="w-14 h-14 rounded-2xl bg-brand-tosca/80 text-white flex items-center justify-center mb-6 shadow-[0_0_32px_rgba(184,149,81,0.42)]">
                      <Icon className="w-7 h-7" />
                    </div>
                    <h3 className="text-2xl font-semibold text-white mb-4">{service.title}</h3>
                    <p className="text-neutral-200 text-sm leading-relaxed">{service.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-24 px-4 w-full relative bg-background-alt dark:bg-brand-black">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-8 lg:gap-10">
          <div className="relative overflow-hidden rounded-[2rem] border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-black/50 p-7 md:p-10 backdrop-blur-xl">
            <div className="absolute -right-20 -top-20 w-64 h-64 bg-brand-tosca/10 blur-3xl rounded-full" />
            <SectionLabel icon={<IconBuildingBridge className="w-4 h-4" />}>Infrastruktur Berkelanjutan</SectionLabel>
            <h3 className="text-3xl md:text-4xl font-light text-neutral-900 dark:text-white mb-5">
              Fokus pada ketahanan struktur dan efisiensi biaya.
            </h3>
            <p className="text-neutral-600 dark:text-brand-gray text-sm md:text-base leading-relaxed mb-8">
              Keahlian sipil perusahaan mencakup proyek strategis pembangunan daerah yang menuntut akurasi, pengawasan, dan tata kelola pekerjaan yang rapi.
            </p>
            <div className="grid sm:grid-cols-2 gap-4">
              {infrastructureItems.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.label} className="flex items-center gap-3 rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-white/[0.03] p-4">
                    <Icon className="w-5 h-5 text-brand-tosca shrink-0" />
                    <span className="text-neutral-800 dark:text-neutral-200 text-sm font-medium">{item.label}</span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="relative overflow-hidden rounded-[2rem] border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-black/50 p-7 md:p-10 backdrop-blur-xl">
            <div className="absolute -left-20 -bottom-20 w-64 h-64 bg-brand-gold/10 blur-3xl rounded-full" />
            <SectionLabel icon={<IconTruckDelivery className="w-4 h-4" />}>Supply Chain Solutif</SectionLabel>
            <h3 className="text-3xl md:text-4xl font-light text-neutral-900 dark:text-white mb-5">
              Produk perdagangan dengan rantai pasok terverifikasi.
            </h3>
            <p className="text-neutral-600 dark:text-brand-gray text-sm md:text-base leading-relaxed mb-8">
              Pengadaan barang ditangani dengan perhatian pada kualitas, ketersediaan, dan kesesuaian kebutuhan operasional mitra.
            </p>
            <div className="grid sm:grid-cols-2 gap-4">
              {supplyItems.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.label} className="flex items-center gap-3 rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-white/[0.03] p-4">
                    <Icon className="w-5 h-5 text-brand-gold shrink-0" />
                    <span className="text-neutral-800 dark:text-neutral-200 text-sm font-medium">{item.label}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 md:py-32 px-4 w-full relative overflow-hidden">
        <div className="absolute inset-0 bg-background-alt dark:bg-brand-black" />
        <div className="relative z-10 max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div className="relative min-h-[480px] rounded-[2rem] overflow-hidden border border-brand-tosca/25 shadow-[0_0_70px_rgba(184,149,81,0.16)]">
            <Image
              src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=1600&auto=format&fit=crop"
              fill
              alt="Interior dan finishing"
              className="object-cover grayscale-[20%]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 rounded-2xl border border-white/10 bg-black/50 backdrop-blur-xl p-5">
              <p className="text-brand-gold text-xs uppercase tracking-[0.22em] mb-2">Interior & Finishing</p>
              <p className="text-white text-xl md:text-2xl font-light">Detail dan presisi tinggi untuk nilai tambah properti.</p>
            </div>
          </div>

          <div>
            <SectionLabel icon={<IconPalette className="w-4 h-4" />}>Spesialis Ruang</SectionLabel>
            <h2 className="text-3xl md:text-5xl font-light text-neutral-900 dark:text-white tracking-tight mb-6">
              Estetika ruang yang tetap fungsional dan terukur.
            </h2>
            <p className="text-neutral-600 dark:text-brand-gray text-sm md:text-lg leading-relaxed mb-8">
              Layanan spesialis kami fokus pada aspek estetika dan fungsionalitas ruang. Tim berpengalaman menangani pemasangan kaca, aluminium, plafon, saniter, plumbing, dekorasi eksterior, hingga pengerjaan interior dengan standar kualitas tinggi.
            </p>
            <div className="grid sm:grid-cols-2 gap-4">
              {["Pemasangan kaca & aluminium", "Plafon, lantai, dan pengecatan", "Saniter & plumbing", "Dekorasi eksterior premium"].map((item) => (
                <div key={item} className="flex items-center gap-3 rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-black/40 p-4">
                  <IconCheck className="w-5 h-5 text-brand-tosca shrink-0" />
                  <span className="text-neutral-800 dark:text-neutral-200 text-sm font-medium">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="kbli" className="py-24 md:py-32 px-4 w-full relative">
        <div className="absolute inset-0 bg-background-alt dark:bg-brand-black" />
        <div className="relative z-10 max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-12">
            <div>
              <SectionLabel icon={<IconFileCertificate className="w-4 h-4" />}>Klasifikasi Usaha</SectionLabel>
              <h2 className="text-3xl md:text-5xl font-light text-neutral-900 dark:text-white tracking-tight">
                Ruang lingkup operasional yang <span className="font-bold text-brand-tosca">komprehensif</span>.
              </h2>
            </div>
            <p className="text-neutral-600 dark:text-brand-gray max-w-xl text-sm md:text-base leading-relaxed">
              Klasifikasi KBLI menjadi dasar administratif untuk menjalankan pekerjaan lintas sektor secara tertib dan kredibel.
            </p>
          </div>

          <div className="overflow-hidden rounded-[2rem] border border-neutral-200 dark:border-neutral-800 bg-white/90 dark:bg-black/50 backdrop-blur-xl shadow-xl">
            <div className="hidden md:grid grid-cols-[1fr_0.7fr_1.6fr] bg-brand-tosca text-white text-sm font-semibold">
              <div className="p-5">Sektor Utama</div>
              <div className="p-5">Kode KBLI</div>
              <div className="p-5">Ruang Lingkup Operasional</div>
            </div>
            {kbliRows.map((row) => (
              <div
                key={row.sector}
                className="grid md:grid-cols-[1fr_0.7fr_1.6fr] border-t border-neutral-200 dark:border-neutral-800 hover:bg-brand-tosca/5 transition-colors"
              >
                <div className="p-5">
                  <p className="md:hidden text-xs uppercase tracking-[0.18em] text-brand-tosca mb-2">Sektor Utama</p>
                  <p className="font-semibold text-neutral-900 dark:text-white">{row.sector}</p>
                </div>
                <div className="p-5 md:border-l border-neutral-200 dark:border-neutral-800">
                  <p className="md:hidden text-xs uppercase tracking-[0.18em] text-brand-tosca mb-2">Kode KBLI</p>
                  <p className="text-brand-gold font-semibold">{row.code}</p>
                </div>
                <div className="p-5 md:border-l border-neutral-200 dark:border-neutral-800">
                  <p className="md:hidden text-xs uppercase tracking-[0.18em] text-brand-tosca mb-2">Ruang Lingkup</p>
                  <p className="text-neutral-600 dark:text-brand-gray">{row.scope}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="kontak" className="py-24 md:py-32 px-4 w-full relative overflow-hidden bg-brand-black">
        <Image
          src="https://images.unsplash.com/photo-1531834685032-c34bf0d84c77?q=80&w=2200&auto=format&fit=crop"
          fill
          alt="Kolaborasi konstruksi"
          className="object-cover grayscale opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-brand-black via-brand-black/90 to-brand-forest/90" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(184,149,81,0.18),transparent_34%)]" />

        <div className="relative z-10 max-w-7xl mx-auto grid lg:grid-cols-[0.9fr_1.1fr] gap-10 lg:gap-16 items-center">
          <div className="rounded-[2rem] border border-brand-gold/30 bg-black/45 backdrop-blur-xl p-8 md:p-10">
            <div className="flex items-center gap-3 text-brand-gold mb-4">
              <IconCurrencyDollar className="w-7 h-7" />
              <span className="text-sm uppercase tracking-[0.22em]">Stabilitas Finansial</span>
            </div>
            <div className="text-5xl md:text-7xl font-bold text-white tracking-tight mb-4">500</div>
            <p className="text-brand-gold text-xl md:text-2xl font-semibold mb-6">Juta Rupiah Modal Dasar Perusahaan</p>
            <p className="text-neutral-200 text-sm md:text-base leading-relaxed">
              Kekuatan permodalan memberikan jaminan bahwa setiap proyek didukung aliran kas yang sehat dan manajemen risiko yang matang, dari awal pekerjaan hingga serah terima.
            </p>
          </div>

          <div>
            <SectionLabel icon={<IconMapPin className="w-4 h-4" />}>Mari Berkolaborasi</SectionLabel>
            <h2 className="text-3xl md:text-5xl font-light text-white tracking-tight mb-6">
              Membangun kerja sama strategis untuk masa depan yang lebih baik.
            </h2>
            <p className="text-neutral-200 text-sm md:text-lg leading-relaxed mb-8 max-w-2xl">
              Kami membuka ruang kemitraan untuk kebutuhan konstruksi, perdagangan umum, finishing, dan pengembangan infrastruktur daerah.
            </p>

            <div className="grid sm:grid-cols-2 gap-4 mb-8">
              <div className="rounded-2xl border border-white/10 bg-white/[0.05] p-5">
                <p className="text-brand-gold text-xs uppercase tracking-[0.18em] mb-3">Alamat</p>
                <p className="text-white text-sm leading-relaxed">
                  Kp. Sukamanah, RT 002/08, Sukapancar, Sukaresik, Tasikmalaya.
                </p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/[0.05] p-5">
                <p className="text-brand-gold text-xs uppercase tracking-[0.18em] mb-3">Kontak / Pimpinan</p>
                <p className="text-white text-sm leading-relaxed">Hasbi Nurwahid, Direktur.</p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/[0.05] p-5">
                <p className="text-brand-gold text-xs uppercase tracking-[0.18em] mb-3">Legalitas</p>
                <p className="text-white text-sm leading-relaxed">Akta Notaris No. 024 - Kabupaten Tasikmalaya.</p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/[0.05] p-5">
                <p className="text-brand-gold text-xs uppercase tracking-[0.18em] mb-3">Bidang</p>
                <p className="text-white text-sm leading-relaxed">Jasa, perdagangan, konstruksi, dan finishing.</p>
              </div>
            </div>

            <a
              href="https://www.google.com/maps/search/?api=1&query=Kp.%20Sukamanah%20Sukapancar%20Sukaresik%20Tasikmalaya"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-3 w-full sm:w-auto px-8 py-4 rounded-full bg-brand-tosca text-white font-semibold hover:bg-brand-darkTosca hover:scale-[1.02] shadow-[0_0_40px_rgba(184,149,81,0.42)] transition-all text-sm md:text-base"
            >
              Buka Lokasi Kantor
              <IconArrowRight className="w-5 h-5" />
            </a>
          </div>
        </div>
      </section>

      <footer className="border-t border-brand-tosca/20 bg-background-alt dark:bg-brand-black pt-14 pb-8 relative z-20">
        <div className="max-w-7xl mx-auto px-6 md:px-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-8 md:gap-4 mb-10">
          <div className="flex items-center gap-5">
            <div className="relative h-16 w-36 md:h-20 md:w-44 rounded-2xl bg-white border border-brand-tosca/30 flex items-center justify-center p-2.5 shadow-sm">
              <Image
                src="/image.png"
                width={190}
                height={115}
                alt="Logo CV. Alim Rugi Abadi"
                className="h-full w-full object-contain"
              />
            </div>
            <div className="flex flex-col gap-1">
              <div className="text-2xl md:text-3xl font-light tracking-wide text-brand-tosca">
                CV. Nurhayah <span className="font-bold text-neutral-700 dark:text-brand-gray">Berkah Abadi</span>
              </div>
              <p className="text-neutral-600 dark:text-brand-gray text-xs md:text-sm tracking-wide uppercase">Konstruksi, Perdagangan & Jasa</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-6 text-sm font-medium text-neutral-600 dark:text-brand-gray">
            <a href="#profil" className="hover:text-brand-tosca transition-colors">Profil</a>
            <a href="#layanan" className="hover:text-brand-tosca transition-colors">Layanan</a>
            <a href="#kbli" className="hover:text-brand-tosca transition-colors">KBLI</a>
            <a href="#kontak" className="hover:text-brand-tosca transition-colors">Kontak</a>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-6 md:px-8 border-t border-brand-gray/20 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-neutral-600 dark:text-brand-gray/70 text-xs md:text-sm text-center md:text-left">
            © 2026 CV. Alim Rugi Abadi. Hak Cipta Dilindungi.
          </div>
          <div className="text-brand-tosca text-xs text-center md:text-right uppercase tracking-[0.2em] font-medium">
            Integritas, Kepercayaan, Nilai Nyata.
          </div>
        </div>
      </footer>
    </main>
  );
}
