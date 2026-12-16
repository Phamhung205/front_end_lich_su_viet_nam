import { useState } from 'react';
import { Landmark, Lock, Mail, User } from 'lucide-react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import ThemeToggle from '../../components/common/ThemeToggle';

export default function LoginPage() {
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [notice, setNotice] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setNotice(true);
  };

  return (
    <div className="texture-grain flex min-h-[calc(100vh-4.5rem)] items-center justify-center bg-paper px-4 py-16">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md"
      >
        <div className="mb-8 text-center">
          <Link to="/" className="inline-flex items-center gap-3">
            <span className="flex h-12 w-12 items-center justify-center rounded-sm bg-[#641E24] text-[#C9A45C]">
              <Landmark className="h-6 w-6" />
            </span>
            <span className="font-display text-3xl font-bold text-inherit">VIỆT SỬ</span>
          </Link>
          <p className="mt-3 text-sm italic text-ink-soft">Hành trình nghìn năm dân tộc</p>
        </div>

        <div className="rounded-md border border-line bg-paper-alt p-6 shadow-[0_30px_60px_-30px_rgba(0,0,0,0.35)] sm:p-8">
          <div className="mb-6 grid grid-cols-2 rounded-sm border border-line p-1">
            {(['login', 'register'] as const).map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => setMode(m)}
                className={`rounded-sm py-2 text-sm font-semibold transition-all ${
                  mode === m ? 'bg-[#641E24] text-[#F5F0E6] dark:bg-[#C9A45C] dark:text-[#171717]' : 'text-ink-soft hover:text-inherit'
                }`}
              >
                {m === 'login' ? 'Đăng nhập' : 'Đăng ký'}
              </button>
            ))}
          </div>

          {notice ? (
            <div className="rounded-sm border border-[#C9A45C]/50 bg-[#C9A45C]/10 p-5 text-center">
              <p className="font-semibold text-inherit">Tính năng đăng nhập đang được phát triển</p>
              <p className="mt-2 text-sm text-ink-soft">
                Trong CV 01, bạn vẫn có thể khám phá toàn bộ nội dung mà không cần tài khoản.
              </p>
              <button
                type="button"
                onClick={() => setNotice(false)}
                className="mt-4 text-sm font-semibold text-[#641E24] underline-offset-4 hover:underline dark:text-[#C9A45C]"
              >
                Quay lại
              </button>
            </div>
          ) : (
            <form onSubmit={submit} className="space-y-4">
              {mode === 'register' && (
                <label className="block">
                  <span className="mb-1.5 block text-sm font-medium text-ink-soft">Họ và tên</span>
                  <span className="flex items-center gap-2 rounded-sm border border-line bg-paper px-3.5 py-2.5 focus-within:border-[#C9A45C]">
                    <User className="h-4 w-4 text-ink-soft" />
                    <input required type="text" placeholder="Nguyễn Văn A" className="flex-1 bg-transparent text-sm focus:outline-none" />
                  </span>
                </label>
              )}
              <label className="block">
                <span className="mb-1.5 block text-sm font-medium text-ink-soft">Email</span>
                <span className="flex items-center gap-2 rounded-sm border border-line bg-paper px-3.5 py-2.5 focus-within:border-[#C9A45C]">
                  <Mail className="h-4 w-4 text-ink-soft" />
                  <input required type="email" placeholder="ban@email.com" className="flex-1 bg-transparent text-sm focus:outline-none" />
                </span>
              </label>
              <label className="block">
                <span className="mb-1.5 block text-sm font-medium text-ink-soft">Mật khẩu</span>
                <span className="flex items-center gap-2 rounded-sm border border-line bg-paper px-3.5 py-2.5 focus-within:border-[#C9A45C]">
                  <Lock className="h-4 w-4 text-ink-soft" />
                  <input required type="password" placeholder="••••••••" className="flex-1 bg-transparent text-sm focus:outline-none" />
                </span>
              </label>
              <button
                type="submit"
                className="w-full rounded-sm bg-[#641E24] py-3 text-sm font-semibold text-[#F5F0E6] transition-colors hover:bg-[#7E2A30] dark:bg-[#C9A45C] dark:text-[#171717] dark:hover:bg-[#D9BC7E]"
              >
                {mode === 'login' ? 'Đăng nhập' : 'Tạo tài khoản'}
              </button>
              <p className="text-center text-xs text-ink-soft">
                Đăng nhập để lưu bài học và theo dõi tiến độ học tập.
              </p>
            </form>
          )}
        </div>

        <div className="mt-6 flex justify-center">
          <ThemeToggle />
        </div>
      </motion.div>
    </div>
  );
}
