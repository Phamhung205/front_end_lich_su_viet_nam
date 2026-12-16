import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Landmark, Menu, X } from 'lucide-react';
import ThemeToggle from '../common/ThemeToggle';
import Button from '../common/Button';

const navItems = [
  { to: '/', label: 'Trang chủ', end: true },
  { to: '/lich-su', label: 'Lịch sử' },
  { to: '/nhan-vat', label: 'Nhân vật' },
  { to: '/ban-do', label: 'Bản đồ' },
  { to: '/bao-tang', label: 'Bảo tàng' },
  { to: '/hoc-tap', label: 'Học tập' },
  { to: '/thu-thach', label: 'Thử thách' },
  { to: '/tro-ly-ai', label: 'Trợ lý AI' },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  return (
    <>
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b pt-[env(safe-area-inset-top)] backdrop-blur-md transition-all duration-500 ${
        scrolled
          ? 'border-line bg-paper/95 shadow-[0_8px_30px_-18px_rgba(0,0,0,0.4)]'
          : 'border-transparent bg-paper/70'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:h-[4.5rem] lg:px-8">
        {/* Logo */}
        <Link to="/" className="flex min-w-0 items-center gap-3" aria-label="VIỆT SỬ — Trang chủ">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm bg-[#641E24] text-[#C9A45C] dark:bg-[#C9A45C] dark:text-[#171717]">
            <Landmark className="h-5 w-5" />
          </span>
          <span className="flex min-w-0 flex-col leading-none">
            <span className="font-display text-xl font-bold tracking-wide text-inherit sm:text-2xl">VIỆT SỬ</span>
            <span className="mt-1 hidden text-[10px] font-medium italic tracking-[0.14em] text-[#641E24] dark:text-[#C9A45C] sm:block">
              Hành trình nghìn năm dân tộc
            </span>
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-1 xl:flex" aria-label="Điều hướng chính">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `relative rounded-sm px-3 py-2 text-[13px] font-medium tracking-wide transition-colors hover:text-[#641E24] dark:hover:text-[#C9A45C] ${
                  isActive ? 'text-[#641E24] dark:text-[#C9A45C]' : 'text-ink-soft'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-underline"
                      className="absolute inset-x-3 -bottom-0.5 h-0.5 bg-[#641E24] dark:bg-[#C9A45C]"
                      transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                    />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2.5">
          <ThemeToggle />
          <Button to="/dang-nhap" variant="primary" className="hidden !px-5 !py-2.5 md:inline-flex">
            Đăng nhập
          </Button>
          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label={menuOpen ? 'Đóng menu' : 'Mở menu'}
            aria-expanded={menuOpen}
            className="flex h-11 w-11 items-center justify-center rounded-sm border border-line text-inherit transition-colors hover:border-[#C9A45C] hover:text-[#C9A45C] xl:hidden"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>
    </header>

      {/* Mobile drawer — đặt ngoài <header> vì backdrop-blur tạo containing block cho phần tử fixed */}
      <AnimatePresence>
        {menuOpen && (
          <>
            <motion.div
              key="drawer-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={() => setMenuOpen(false)}
              className="fixed inset-0 z-40 bg-black/55 xl:hidden"
              aria-hidden="true"
            />
            <motion.aside
              key="drawer-panel"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
              className="fixed inset-y-0 right-0 z-[60] flex w-[min(320px,86vw)] flex-col border-l border-line bg-paper pb-[env(safe-area-inset-bottom)] shadow-2xl xl:hidden"
              role="dialog"
              aria-modal="true"
              aria-label="Menu di động"
            >
              <div className="flex items-center justify-between border-b border-line px-5 py-4">
                <span className="font-display text-lg font-bold text-inherit">VIỆT SỬ</span>
                <button
                  type="button"
                  onClick={() => setMenuOpen(false)}
                  aria-label="Đóng menu"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-line text-inherit transition-colors hover:border-[#C9A45C] hover:text-[#641E24] dark:hover:text-[#C9A45C]"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <nav className="flex-1 overflow-y-auto overscroll-contain px-5 py-4" aria-label="Menu di động">
                <ul className="flex flex-col">
                  {navItems.map((item) => (
                    <li key={item.to}>
                      <NavLink
                        to={item.to}
                        end={item.end}
                        className={({ isActive }) =>
                          `flex min-h-[48px] items-center justify-between border-b border-line/60 py-3 font-display text-lg font-semibold transition-colors last:border-0 ${
                            isActive ? 'text-[#641E24] dark:text-[#C9A45C]' : 'text-inherit'
                          }`
                        }
                      >
                        {({ isActive }) => (
                          <>
                            {item.label}
                            {isActive && <span className="h-2 w-2 rounded-full bg-[#641E24] dark:bg-[#C9A45C]" />}
                          </>
                        )}
                      </NavLink>
                    </li>
                  ))}
                </ul>
              </nav>
              <div className="border-t border-line p-5">
                <Button to="/dang-nhap" className="w-full">
                  Đăng nhập
                </Button>
                <p className="mt-3 text-center text-[11px] text-ink-soft">Hành trình nghìn năm dân tộc</p>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
