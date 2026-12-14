import { NavLink, Outlet } from 'react-router-dom';
import { isSupabaseConfigured } from '../lib/supabaseClient';
import ThemeToggle from './ThemeToggle';

const NAV_ITEMS = [
  { to: '/', label: '홈', end: true },
  { to: '/books', label: '책 목록', end: true },
  { to: '/books/new', label: '새 기록', end: true },
  { to: '/stats', label: '통계', end: true },
];

/** 모든 페이지에 공통으로 적용되는 헤더/네비게이션 + 본문(Outlet) + 푸터 */
export default function Layout() {
  return (
    <div className="app">
      <header className="header">
        <div className="container header-inner">
          <NavLink to="/" className="logo">
            📚 북로그
          </NavLink>
          <nav className="nav" aria-label="주요 메뉴">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) => `nav-link ${isActive ? 'nav-link-active' : ''}`}
              >
                {item.label}
              </NavLink>
            ))}
            <ThemeToggle />
          </nav>
        </div>
      </header>

      {!isSupabaseConfigured && (
        <div className="config-warning" role="alert">
          ⚠️ Supabase 환경변수가 설정되지 않았습니다. <code>.env</code> 파일 또는 배포 환경의
          Environment Variables 를 확인하세요.
        </div>
      )}

      <main className="container main">
        <Outlet />
      </main>

      <footer className="footer">
        <div className="container">© 2026 북로그 · React + Supabase SPA 과제</div>
      </footer>
    </div>
  );
}
