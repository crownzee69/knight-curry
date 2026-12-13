'use client';

import { memo, useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { MotionConfig } from 'framer-motion';
import Header from './Header';
import Footer from './Footer';
import MobileNav from './MobileNav'; // This is the bottom bar for mobile
import FloatingSocialIcons from './FloatingSocialIcons';

function Layout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isHomePage = pathname === '/';

  const [prevPath, setPrevPath] = useState(pathname);

  useEffect(() => {
    // If navigating between menu categories, don't trigger scroll
    const isMenuTabChange = pathname?.startsWith('/menu/') && prevPath?.startsWith('/menu/');

    if (!isMenuTabChange) {
      // Scroll to top on route change
      window.scrollTo({
        top: 0,
        left: 0,
        behavior: 'instant', // Instant scroll, no animation
      });
    }

    setPrevPath(pathname);
  }, [pathname, prevPath]);

  return (
    <MotionConfig reducedMotion="user">
      {/* Added 'pt-16 md:pt-20' to prevent overlap with fixed header */}
      {/* The 'pb-16' (mobile nav height) is now on the <body> tag in globals.css */}
      <div id="top" className="min-h-screen flex flex-col opacity-100">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[10000] focus:px-4 focus:py-2.5 focus:bg-primary-dark focus:text-white focus:font-bold focus:rounded-lg focus:shadow-xl"
        >
          Skip to main content
        </a>
        <Header />
        <FloatingSocialIcons />
        <main
          id="main-content"
          tabIndex={-1}
          className={`flex-1 w-full pt-16 md:pt-20 relative focus:outline-none ${isHomePage ? 'min-h-screen' : ''}`}
        >
          {children}
        </main>
        <Footer />
        <MobileNav />
      </div>
    </MotionConfig>
  );
}

export default memo(Layout);