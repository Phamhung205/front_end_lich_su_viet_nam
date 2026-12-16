import { motion } from 'framer-motion';
import { ChevronDown, Compass, GraduationCap } from 'lucide-react';
import Button from '../../../components/common/Button';

function HeroScene() {
  return (
    <svg viewBox="0 0 1440 700" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" aria-hidden="true">
      <defs>
        <linearGradient id="hero-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#3A0E12" />
          <stop offset="45%" stopColor="#641E24" />
          <stop offset="100%" stopColor="#171717" />
        </linearGradient>
        <radialGradient id="hero-glow" cx="70%" cy="30%" r="55%">
          <stop offset="0%" stopColor="#C9A45C" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#C9A45C" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="hero-water" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#C9A45C" stopOpacity="0.3" />
          <stop offset="100%" stopColor="#C9A45C" stopOpacity="0" />
        </linearGradient>
      </defs>

      <rect width="1440" height="700" fill="url(#hero-sky)" />
      <rect width="1440" height="700" fill="url(#hero-glow)" />

      {/* Mặt trăng đồng */}
      <circle cx="1080" cy="170" r="72" fill="#C9A45C" opacity="0.9" />
      <circle cx="1080" cy="170" r="100" fill="none" stroke="#C9A45C" strokeOpacity="0.25" strokeWidth="1.5" />
      <circle cx="1080" cy="170" r="140" fill="none" stroke="#C9A45C" strokeOpacity="0.12" strokeWidth="1" />

      {/* Chim */}
      <g stroke="#C9A45C" strokeOpacity="0.65" fill="none" strokeWidth="2">
        <path d="M240 140 q12 -12 24 0 q12 -12 24 0" />
        <path d="M330 180 q9 -9 18 0 q9 -9 18 0" />
        <path d="M190 200 q8 -8 16 0 q8 -8 16 0" />
      </g>

      {/* Dãy núi xa */}
      <path d="M0 430 L180 300 L320 380 L520 260 L760 400 L980 290 L1200 390 L1440 320 L1440 700 L0 700 Z" fill="#7E2A30" opacity="0.55" />
      {/* Dãy núi giữa */}
      <path d="M0 480 L140 380 L300 450 L480 340 L700 470 L920 360 L1160 470 L1440 380 L1440 700 L0 700 Z" fill="#4A161B" opacity="0.85" />

      {/* Kinh thành silhouette */}
      <g fill="#171717">
        <rect x="660" y="430" width="120" height="120" />
        <rect x="650" y="420" width="140" height="14" />
        <path d="M645 420 L720 380 L795 420 Z" />
        <rect x="712" y="340" width="16" height="50" />
        <path d="M700 340 L720 310 L740 340 Z" />
        <rect x="646" y="470" width="24" height="80" />
        <path d="M640 470 L658 448 L676 470 Z" />
        <rect x="790" y="470" width="24" height="80" />
        <path d="M784 470 L802 448 L820 470 Z" />
      </g>

      {/* Sông */}
      <path d="M0 560 C300 520 600 580 900 545 C1150 515 1330 560 1440 540 L1440 700 L0 700 Z" fill="url(#hero-water)" />
      <path d="M120 600 q60 -10 120 0 t120 0 t120 0 t120 0 t120 0 t120 0 t120 0 t120 0" stroke="#C9A45C" strokeOpacity="0.35" fill="none" strokeWidth="1.5" />
      <path d="M200 640 q60 -10 120 0 t120 0 t120 0 t120 0 t120 0 t120 0 t120 0" stroke="#C9A45C" strokeOpacity="0.22" fill="none" strokeWidth="1.5" />
    </svg>
  );
}

export default function Hero() {
  return (
    <section className="relative flex min-h-[88svh] items-center overflow-hidden bg-[#171717] text-[#F5F0E6] sm:min-h-[92svh] lg:min-h-[100svh]">
      <HeroScene />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#171717]/90 via-[#171717]/55 to-transparent" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#171717] via-transparent to-[#171717]/40" />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 pb-20 pt-24 sm:px-6 sm:pb-24 sm:pt-28 lg:px-8">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="font-display text-sm italic tracking-[0.3em] text-[#C9A45C] sm:text-base"
        >
          Bảo tàng lịch sử số
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="mt-4 font-display text-[17vw] font-bold leading-[0.95] tracking-tight sm:text-8xl lg:text-[9rem]"
        >
          VIỆT SỬ
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.45 }}
          className="mt-6 max-w-xl"
        >
          <p className="font-display text-xl italic text-[#C9A45C] sm:text-2xl">Hành trình nghìn năm dân tộc</p>
          <p className="mt-4 text-base leading-relaxed text-[#F5F0E6]/75 sm:text-lg">
            Khám phá những dấu mốc, nhân vật và di sản đã làm nên lịch sử Việt Nam — từ thuở lập quốc đến ngày hôm nay.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.6 }}
          className="mt-9 flex flex-wrap items-center gap-4"
        >
          <Button to="/lich-su" variant="primary" className="!bg-[#C9A45C] !text-[#171717] hover:!bg-[#D9BC7E] max-sm:w-full">
            <Compass className="h-4 w-4" />
            Khám phá lịch sử
          </Button>
          <Button
            to="/hoc-tap"
            variant="outline"
            className="!border-[#F5F0E6]/40 !text-[#F5F0E6] hover:!border-[#C9A45C] hover:!text-[#C9A45C] max-sm:w-full"
          >
            <GraduationCap className="h-4 w-4" />
            Bắt đầu hành trình
          </Button>
        </motion.div>

        {/* Thống kê nhanh */}
        <motion.dl
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.9 }}
          className="mt-12 flex flex-wrap gap-x-8 gap-y-5 border-t border-[#F5F0E6]/15 pt-7 sm:mt-14 sm:gap-x-10 sm:pt-8"
        >
          {[
            ['2.000+', 'Năm lịch sử'],
            ['10', 'Thời kỳ lớn'],
            ['8', 'Nhân vật tiêu biểu'],
            ['27', 'Mốc thời gian'],
          ].map(([num, label]) => (
            <div key={label}>
              <dt className="sr-only">{label}</dt>
              <dd className="font-display text-3xl font-bold text-[#C9A45C]">{num}</dd>
              <dd className="mt-1 text-xs tracking-wide text-[#F5F0E6]/60">{label}</dd>
            </div>
          ))}
        </motion.dl>
      </div>

      <motion.a
        href="#kham-pha"
        aria-label="Cuộn xuống"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 text-[#F5F0E6]/60 transition-colors hover:text-[#C9A45C]"
      >
        <motion.span animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }} className="block">
          <ChevronDown className="h-6 w-6" />
        </motion.span>
      </motion.a>
    </section>
  );
}
