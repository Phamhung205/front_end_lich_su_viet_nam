import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, MapPin } from 'lucide-react';
import SectionHeading from '../../../components/common/SectionHeading';
import Button from '../../../components/common/Button';
import VietnamMap from '../../../components/common/VietnamMap';

export default function MapSection() {
  return (
    <section className="border-y border-line bg-paper-alt py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div className="order-2 lg:order-1">
            <SectionHeading
              eyebrow="Bản đồ lịch sử"
              title="Hành trình vạn dặm trên bản đồ"
              description="Khám phá các địa danh lịch sử gắn với những sự kiện trọng đại — từ kinh đô Thăng Long, kinh đô Huế đến chiến trường Điện Biên và Sài Gòn."
            />
            <ul className="mt-8 space-y-4">
              {[
                ['Kinh đô Thăng Long', '1010 – nay · Văn Miếu, Hoàng thành'],
                ['Cố đô Huế', '1802 – 1945 · Kinh thành triều Nguyễn'],
                ['Điện Biên Phủ', '1954 · Chiến thắng chấn động địa cầu'],
                ['TP. Hồ Chí Minh', '1975 – nay · Ngày giải phóng miền Nam'],
              ].map(([name, sub]) => (
                <li key={name} className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#641E24] dark:text-[#C9A45C]" />
                  <div>
                    <p className="font-semibold text-inherit">{name}</p>
                    <p className="text-sm text-ink-soft">{sub}</p>
                  </div>
                </li>
              ))}
            </ul>
            <div className="mt-9">
              <Button to="/ban-do" variant="primary">
                Khám phá bản đồ tương tác
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="order-1 lg:order-2"
          >
            <div className="texture-grain relative overflow-hidden rounded-md border border-line bg-paper p-4 sm:p-8">
              <div className="absolute left-5 top-5 z-10 rounded-sm bg-[#641E24] px-3 py-1.5 text-[11px] font-semibold tracking-wider text-[#F5F0E6] dark:bg-[#222222] dark:text-[#C9A45C] dark:ring-1 dark:ring-[#C9A45C]/40">
                BẢN ĐỒ TƯƠNG TÁC — MINH HỌA
              </div>
              <VietnamMap className="h-full w-full" />
              <div className="mt-2 flex items-center justify-between text-[11px] text-ink-soft">
                <span>Nguồn: dữ liệu minh họa, sẽ cập nhật bản đồ GIS đầy đủ</span>
                <Link to="/ban-do" className="font-semibold text-[#641E24] hover:underline dark:text-[#C9A45C]">
                  Mở rộng →
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
