import { Link } from 'react-router-dom';
import { Landmark, Mail, MapPin, Phone } from 'lucide-react';

const exploreLinks = [
  { to: '/lich-su', label: 'Dòng thời gian lịch sử' },
  { to: '/nhan-vat', label: 'Nhân vật tiêu biểu' },
  { to: '/ban-do', label: 'Bản đồ lịch sử' },
  { to: '/bao-tang', label: 'Bảo tàng số' },
  { to: '/hoc-tap', label: 'Bài học trực tuyến' },
  { to: '/thu-thach', label: 'Trắc nghiệm thử thách' },
  { to: '/tro-ly-ai', label: 'Trợ lý AI lịch sử' },
];

const navLinks = [
  { to: '/', label: 'Trang chủ' },
  { to: '/lich-su', label: 'Lịch sử' },
  { to: '/nhan-vat', label: 'Nhân vật' },
  { to: '/ban-do', label: 'Bản đồ' },
  { to: '/bao-tang', label: 'Bảo tàng' },
  { to: '/hoc-tap', label: 'Học tập' },
  { to: '/thu-thach', label: 'Thử thách' },
  { to: '/tro-ly-ai', label: 'Trợ lý AI' },
];

export default function Footer() {
  return (
    <footer className="border-t border-line bg-[#171717] text-[#F5F0E6]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="flex flex-col gap-4">
            <Link to="/" className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-sm bg-[#C9A45C] text-[#171717]">
                <Landmark className="h-5 w-5" />
              </span>
              <span className="font-display text-2xl font-bold tracking-wide">VIỆT SỬ</span>
            </Link>
            <p className="text-sm leading-relaxed text-[#F5F0E6]/65">
              Bảo tàng lịch sử số — không gian khám phá dấu mốc, nhân vật và di sản đã làm nên hành trình nghìn năm dân tộc Việt Nam.
            </p>
          </div>

          {/* Điều hướng */}
          <div>
            <h3 className="font-display text-base font-bold text-[#C9A45C]">Điều hướng</h3>
            <ul className="mt-4 flex flex-col gap-2.5">
              {navLinks.map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="text-sm text-[#F5F0E6]/70 transition-colors hover:text-[#C9A45C]">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Danh mục khám phá */}
          <div>
            <h3 className="font-display text-base font-bold text-[#C9A45C]">Khám phá</h3>
            <ul className="mt-4 flex flex-col gap-2.5">
              {exploreLinks.map((l) => (
                <li key={l.to + l.label}>
                  <Link to={l.to} className="text-sm text-[#F5F0E6]/70 transition-colors hover:text-[#C9A45C]">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Liên hệ */}
          <div>
            <h3 className="font-display text-base font-bold text-[#C9A45C]">Liên hệ</h3>
            <ul className="mt-4 flex flex-col gap-3 text-sm text-[#F5F0E6]/70">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C9A45C]" />
                <span>Hà Nội, Việt Nam</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#C9A45C]" />
                <span>lienhe@vietsuhoc.vn</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#C9A45C]" />
                <span>+84 24 1234 5678</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="rule-gold mt-12 opacity-30" />

        <div className="mt-6 flex flex-col items-center justify-between gap-3 text-xs text-[#F5F0E6]/50 sm:flex-row">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-6">
            <p>© {new Date().getFullYear()} VIỆT SỬ — Hành trình nghìn năm dân tộc. Bảo lưu mọi quyền.</p>
            <Link to="/nguon-anh" className="text-[#C9A45C] underline-offset-4 transition-colors hover:text-[#F5F0E6] hover:underline">
              Nguồn hình ảnh & giấy phép
            </Link>
          </div>
          <p className="font-display italic">"Dân tộc ta có truyền thống yêu nước nồng nàn"</p>
        </div>
      </div>
    </footer>
  );
}
