import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export default function NotFoundPage() {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center px-4 text-center">
      <p className="font-display text-7xl font-bold text-[#641E24] dark:text-[#C9A45C]">404</p>
      <h1 className="mt-4 font-display text-2xl font-bold">Trang không tồn tại</h1>
      <p className="mt-2 max-w-sm text-sm text-ink-soft">
        Có thể trang bạn tìm đã được di chuyển hoặc không còn tồn tại trong hành trình lịch sử.
      </p>
      <Link
        to="/"
        className="mt-6 inline-flex items-center gap-2 rounded-sm bg-[#641E24] px-6 py-3 text-sm font-semibold text-[#F5F0E6] transition-colors hover:bg-[#7E2A30] dark:bg-[#C9A45C] dark:text-[#171717] dark:hover:bg-[#D9BC7E]"
      >
        <ArrowLeft className="h-4 w-4" /> Về trang chủ
      </Link>
    </div>
  );
}
