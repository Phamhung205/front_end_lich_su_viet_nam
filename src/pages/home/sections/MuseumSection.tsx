import { Link } from 'react-router-dom';
import { ArrowRight, Landmark, ScrollText } from 'lucide-react';
import { motion } from 'framer-motion';
import SectionHeading from '../../../components/common/SectionHeading';
import MuseumCard from '../../../components/cards/MuseumCard';
import HeritageImage from '../../../components/common/HeritageImage';
import { museumItems } from '../../../data/museum';

export default function MuseumSection() {
  return (
    <section className="bg-[#171717] py-14 text-[#F5F0E6] sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            dark
            eyebrow="Bảo tàng số"
            title="Khám phá di sản trong từng hiện vật"
            description="Trống đồng Ngọc Lũ, bia Khuê Văn Các, ảnh tư liệu Điện Biên Phủ — hiện vật và tư liệu lịch sử được số hóa thành triển lãm tương tác."
          />
          <Link
            to="/bao-tang"
            className="group inline-flex shrink-0 items-center gap-2 self-start rounded-sm bg-[#C9A45C] px-6 py-3 text-sm font-semibold text-[#171717] transition-colors hover:bg-[#D9BC7E] lg:self-auto"
          >
            <Landmark className="h-4 w-4" />
            Khám phá bảo tàng
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        {/* Triển lãm nổi bật */}
        <div className="mt-14 grid gap-6 lg:grid-cols-5">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6 }}
            className="group relative overflow-hidden rounded-md lg:col-span-3"
          >
            <HeritageImage
              src="/images/museum/trong-dong-ngoc-lu.jpg"
              alt="Trống đồng Ngọc Lũ – bảo vật quốc gia"
              className="h-72 sm:h-96"
              imgClassName="transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#171717] via-[#171717]/70 to-transparent p-6 pt-16">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C9A45C]">Hiện vật tiêu biểu</p>
              <h3 className="mt-2 font-display text-2xl font-bold sm:text-3xl">Trống đồng Ngọc Lũ</h3>
              <p className="mt-2 max-w-lg text-sm leading-relaxed text-[#F5F0E6]/75">
                Kiệt tác đúc đồng 2.000 năm tuổi — biểu tượng của nền văn minh Đông Sơn và niềm tự hào của dân tộc Việt.
              </p>
            </div>
          </motion.div>

          <div className="flex flex-col gap-6 lg:col-span-2">
            {museumItems.slice(1, 3).map((item, i) => (
              <MuseumCard key={item.id} item={item} index={i} />
            ))}
          </div>
        </div>

        <div className="mt-8 flex items-center gap-3 text-sm text-[#F5F0E6]/60">
          <ScrollText className="h-4 w-4 shrink-0 text-[#C9A45C]" />
          <p>Tất cả hiện vật đều được ghi nhận rõ là tư liệu/minh họa trong bộ sưu tập số.</p>
        </div>
      </div>
    </section>
  );
}
