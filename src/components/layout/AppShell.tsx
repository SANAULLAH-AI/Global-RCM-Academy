import { type ReactNode, useEffect, useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { GlobalSearchModal } from '../search/GlobalSearchModal';
import { AdminLayout } from './AdminLayout';
import { LearnerLayout } from './LearnerLayout';
import { SiteFooter } from './SiteFooter';
import { SiteHeader } from './SiteHeader';

function useGlobalSearchShortcut() {
  const [searchOpen, setSearchOpen] = useState(false);
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, [pathname, hash]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return { searchOpen, openSearch: () => setSearchOpen(true), closeSearch: () => setSearchOpen(false) };
}

export function PublicLayout({ children }: { children?: ReactNode }) {
  const { searchOpen, openSearch, closeSearch } = useGlobalSearchShortcut();

  return (
    <div className="flex min-h-screen flex-col bg-[#F8FAFC] text-[#0F172A]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:bg-[#0B1F3A] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
      >
        Skip to main content
      </a>
      <SiteHeader onOpenSearch={openSearch} />
      <main id="main-content" className="flex-1 min-w-0">
        {children ?? <Outlet />}
      </main>
      <SiteFooter onOpenSearch={openSearch} />
      <GlobalSearchModal open={searchOpen} onClose={closeSearch} />
    </div>
  );
}

export function LearnerShell() {
  const { searchOpen, openSearch, closeSearch } = useGlobalSearchShortcut();
  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:bg-[#0B1F3A] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
      >
        Skip to main content
      </a>
      <LearnerLayout onOpenSearch={openSearch}>
        <Outlet />
      </LearnerLayout>
      <GlobalSearchModal open={searchOpen} onClose={closeSearch} />
    </>
  );
}

export function AdminShell() {
  useGlobalSearchShortcut();
  return (
    <AdminLayout>
      <Outlet />
    </AdminLayout>
  );
}

// Legacy alias kept for compatibility
export const AppShell = PublicLayout;
