import { useEffect, useRef, useState } from 'react';
import { Bot, Send, User, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';
import PageHero from '../../components/common/PageHero';
import { aiFaq } from '../../data/museum';

interface Message {
  role: 'user' | 'ai';
  text: string;
}

function answerFor(input: string): string {
  const q = input.toLowerCase();
  const match = aiFaq.find((f) => {
    const keywords = f.q
      .toLowerCase()
      .replace(/[?.,']/g, ' ')
      .split(/\s+/)
      .filter((w) => w.length > 3);
    return keywords.some((w) => q.includes(w));
  });
  if (match) return match.a;
  return 'Tôi là trợ lý AI lịch sử của VIỆT SỬ, hiện đang trong giai đoạn thử nghiệm. Bạn có thể hỏi về các chủ đề như: Trần Hưng Đạo, Trận Bạch Đằng, Quang Trung, Bình Ngô đại cáo, hoặc Đại thắng Mùa xuân 1975. (Trong phiên bản đầy đủ, trợ lý sẽ trả lời từ kho tư liệu lịch sử đã kiểm chứng.)';
}

export default function AiPage() {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'ai',
      text: 'Xin chào! Tôi là VIỆT SỬ AI — trợ lý lịch sử của bạn. Hãy hỏi tôi bất cứ điều gì về lịch sử Việt Nam: nhân vật, sự kiện, thời kỳ hay di sản.',
    },
  ]);
  const [input, setInput] = useState('');
  const [thinking, setThinking] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, thinking]);

  const send = (text?: string) => {
    const content = (text ?? input).trim();
    if (!content || thinking) return;
    setMessages((m) => [...m, { role: 'user', text: content }]);
    setInput('');
    setThinking(true);
    window.setTimeout(() => {
      setMessages((m) => [...m, { role: 'ai', text: answerFor(content) }]);
      setThinking(false);
    }, 700);
  };

  return (
    <>
      <PageHero
        eyebrow="Trợ lý AI"
        title="VIỆT SỬ AI"
        description="Đặt câu hỏi về bất kỳ giai đoạn nào trong lịch sử Việt Nam — từ truyền thuyết lập quốc đến công cuộc Đổi mới."
      />
      <section className="bg-paper py-10 sm:py-14">
        <div className="mx-auto flex max-w-3xl flex-col px-4 sm:px-6 lg:px-8">
          {/* Khung chat */}
          <div className="flex h-[55vh] min-h-[320px] flex-col overflow-hidden rounded-md border border-line bg-paper-alt shadow-[0_30px_60px_-30px_rgba(0,0,0,0.3)] sm:min-h-[380px]">
            <div className="flex items-center gap-3 border-b border-line bg-[#641E24] px-5 py-3.5 dark:bg-[#222222]">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#C9A45C]/20 text-[#C9A45C]">
                <Bot className="h-5 w-5" />
              </span>
              <div>
                <p className="text-sm font-semibold text-[#F5F0E6]">VIỆT SỬ AI</p>
                <p className="text-[11px] text-[#F5F0E6]/60">Phiên bản thử nghiệm · CV 01</p>
              </div>
              <span className="ml-auto flex items-center gap-1.5 text-[11px] text-[#9DC4AE]">
                <Sparkles className="h-3 w-3" /> Demo
              </span>
            </div>

            <div className="flex-1 space-y-4 overflow-y-auto p-5">
              {messages.map((m, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                  className={`flex gap-3 ${m.role === 'user' ? 'flex-row-reverse' : ''}`}
                >
                  <span
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${
                      m.role === 'user' ? 'bg-[#641E24] text-[#F5F0E6]' : 'bg-[#C9A45C]/20 text-[#641E24] dark:text-[#C9A45C]'
                    }`}
                  >
                    {m.role === 'user' ? <User className="h-4 w-4" /> : <Bot className="h-4 w-4" />}
                  </span>
                  <div
                    className={`max-w-[80%] rounded-lg px-4 py-2.5 text-sm leading-relaxed ${
                      m.role === 'user'
                        ? 'rounded-br-sm bg-[#641E24] text-[#F5F0E6]'
                        : 'rounded-bl-sm border border-line bg-paper text-ink-soft'
                    }`}
                  >
                    {m.text}
                  </div>
                </motion.div>
              ))}
              {thinking && (
                <div className="flex gap-3">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#C9A45C]/20 text-[#641E24] dark:text-[#C9A45C]">
                    <Bot className="h-4 w-4" />
                  </span>
                  <div className="flex items-center gap-1.5 rounded-lg rounded-bl-sm border border-line bg-paper px-4 py-3">
                    {[0, 1, 2].map((d) => (
                      <motion.span
                        key={d}
                        className="h-2 w-2 rounded-full bg-[#641E24] dark:bg-[#C9A45C]"
                        animate={{ opacity: [0.3, 1, 0.3] }}
                        transition={{ repeat: Infinity, duration: 1.2, delay: d * 0.2 }}
                      />
                    ))}
                  </div>
                </div>
              )}
              <div ref={bottomRef} />
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                send();
              }}
              className="flex items-center gap-2 border-t border-line p-4 pb-[max(1rem,env(safe-area-inset-bottom))]"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Hỏi về lịch sử Việt Nam…"
                className="flex-1 rounded-sm border border-line bg-paper px-4 py-2.5 text-sm text-inherit placeholder:text-ink-soft focus:border-[#C9A45C] focus:outline-none"
              />
              <button
                type="submit"
                disabled={!input.trim()}
                aria-label="Gửi"
                className="flex h-10 w-10 items-center justify-center rounded-sm bg-[#641E24] text-[#F5F0E6] transition-colors hover:bg-[#7E2A30] disabled:opacity-40 dark:bg-[#C9A45C] dark:text-[#171717] dark:hover:bg-[#D9BC7E]"
              >
                <Send className="h-4 w-4" />
              </button>
            </form>
          </div>

          {/* Gợi ý câu hỏi */}
          <div className="mt-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-ink-soft">Gợi ý câu hỏi</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {aiFaq.map((f) => (
                <button
                  key={f.q}
                  type="button"
                  onClick={() => send(f.q)}
                  className="rounded-full border border-line bg-paper-alt px-4 py-2.5 text-xs text-ink-soft transition-all hover:border-[#C9A45C] hover:text-[#641E24] dark:hover:text-[#C9A45C]"
                >
                  {f.q}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
