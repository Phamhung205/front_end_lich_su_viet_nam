import { Link } from 'react-router-dom';
import { ArrowRight, Bot, Send, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';
import SectionHeading from '../../../components/common/SectionHeading';
import { aiFaq } from '../../../data/museum';

export default function AiSection() {
  return (
    <section className="bg-paper-alt py-14 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          {/* Cột giới thiệu */}
          <div>
            <SectionHeading
              eyebrow="Trợ lý AI"
              title="Hỏi đáp lịch sử mọi lúc, mọi nơi"
              description="Trợ lý AI được huấn luyện trên kho tư liệu lịch sử Việt Nam — đặt câu hỏi về nhân vật, sự kiện hay thời kỳ và nhận câu trả lời súc tích, có nguồn."
            />
            <ul className="mt-8 space-y-3">
              {[
                'Hiểu ngữ cảnh thời gian và không gian lịch sử',
                'Giải thích khái niệm, thuật ngữ lịch sử',
                'Gợi ý tài liệu và bài học liên quan',
              ].map((t) => (
                <li key={t} className="flex items-center gap-2.5 text-sm text-ink-soft">
                  <Sparkles className="h-4 w-4 shrink-0 text-[#641E24] dark:text-[#C9A45C]" />
                  {t}
                </li>
              ))}
            </ul>
            <div className="mt-9">
              <Link
                to="/tro-ly-ai"
                className="group inline-flex items-center gap-2 rounded-sm bg-[#641E24] px-6 py-3 text-sm font-semibold text-[#F5F0E6] transition-colors hover:bg-[#7E2A30] dark:bg-[#C9A45C] dark:text-[#171717] dark:hover:bg-[#D9BC7E]"
              >
                <Bot className="h-4 w-4" />
                Khám phá trợ lý
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>

          {/* Cột minh họa chat */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden rounded-md border border-line bg-paper shadow-[0_30px_60px_-30px_rgba(0,0,0,0.35)]"
          >
            <div className="flex items-center gap-3 border-b border-line bg-[#641E24] px-5 py-3.5 dark:bg-[#222222]">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#C9A45C]/20 text-[#C9A45C]">
                <Bot className="h-4 w-4" />
              </span>
              <div>
                <p className="text-sm font-semibold text-[#F5F0E6] dark:text-[#F5F0E6]">VIỆT SỬ AI</p>
                <p className="text-[11px] text-[#F5F0E6]/60">Trợ lý lịch sử trực tuyến</p>
              </div>
              <span className="ml-auto flex items-center gap-1.5 text-[11px] text-[#9DC4AE]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#9DC4AE]" />
                Trực tuyến
              </span>
            </div>

            <div className="flex h-64 flex-col gap-3 overflow-y-auto p-5 sm:h-72">
              {aiFaq.slice(0, 3).map((item, i) => (
                <div key={i} className="space-y-2">
                  <div className="ml-auto max-w-[85%] rounded-lg rounded-br-sm bg-[#641E24] px-3.5 py-2.5 text-sm text-[#F5F0E6] dark:bg-[#3A0E12]">
                    {item.q}
                  </div>
                  <div className="max-w-[90%] rounded-lg rounded-bl-sm border border-line bg-paper-alt px-3.5 py-2.5 text-sm leading-relaxed text-ink-soft">
                    {item.a.length > 140 ? item.a.slice(0, 140) + '…' : item.a}
                  </div>
                </div>
              ))}
            </div>

            <div className="border-t border-line p-4">
              <div className="flex items-center gap-2 rounded-sm border border-line bg-paper-alt px-4 py-2.5">
                <input
                  type="text"
                  placeholder="Hỏi về lịch sử Việt Nam…"
                  className="flex-1 bg-transparent text-sm text-inherit placeholder:text-ink-soft focus:outline-none"
                  readOnly
                />
                <Send className="h-4 w-4 text-[#641E24] dark:text-[#C9A45C]" />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
