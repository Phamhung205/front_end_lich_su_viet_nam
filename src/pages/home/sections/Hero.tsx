import { motion } from 'framer-motion';
import { ChevronDown, Compass, GraduationCap } from 'lucide-react';
import Button from '../../../components/common/Button';

export default function Hero() {
  return (
    <section className="relative flex min-h-[88svh] items-center overflow-hidden bg-[#171717] text-[#F5F0E6] sm:min-h-[92svh] lg:min-h-[100svh]">
      {/* Ảnh nền lịch sử — Thành nhà Hồ (Wikimedia Commons, CC BY 2.0) */}
      <img
        src="/images/hero/hero-main.jpg"
        alt="Thành nhà Hồ – pháo đài đá thế kỷ XIV"
        fetchPriority="high"
        className="absolute inset-0 h-full w-full object-cover object-center"
      />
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
