'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { memo, useCallback } from 'react';
import { 
  IoHome, 
  IoHomeOutline, 
  IoRestaurant, 
  IoRestaurantOutline, 
  IoMoon, 
  IoMoonOutline, 
  IoTime, 
  IoTimeOutline 
} from 'react-icons/io5';

const navItems = [
  { href: '/', label: 'Home', Icon: IoHomeOutline, ActiveIcon: IoHome },
  { href: '/menu', label: 'Menu', Icon: IoRestaurantOutline, ActiveIcon: IoRestaurant },
  { href: '/late-night-specials', label: 'Late Night', Icon: IoMoonOutline, ActiveIcon: IoMoon },
  { href: '/location-and-hours', label: 'Hours', Icon: IoTimeOutline, ActiveIcon: IoTime },
] as const;

const NavItem = memo(({ 
  item, 
  isActive 
}: { 
  item: typeof navItems[number]; 
  isActive: boolean;
}) => {
  const IconComponent = isActive ? item.ActiveIcon : item.Icon;

  return (
    <Link
      href={item.href}
      className="flex flex-col items-center justify-center flex-1 min-w-0"
      aria-label={item.label}
      aria-current={isActive ? 'page' : undefined}
    >
      {/* Icon Circle */}
      <div
        className={`flex items-center justify-center mb-1 transition-all duration-300 rounded-full w-12 h-12 ${
          isActive ? 'bg-red-600 shadow-lg shadow-red-300/40' : 'bg-gray-100'
        }`}
      >
        <IconComponent
          size={22}
          aria-hidden="true"
          style={{
            color: isActive ? '#FFFFFF' : '#4B5563',
          }}
        />
      </div>
      {/* Label */}
      <span
        className={`text-[11px] font-medium transition-all duration-300 text-white`}
      >
        {item.label}
      </span>
    </Link>
  );
});

NavItem.displayName = 'NavItem';

export default function MobileNav() {
  const pathname = usePathname();
  
  const isActive = useCallback((href: string) => {
    if (href === '/') return pathname === '/';
    return pathname.startsWith(href);
  }, [pathname]);

  return (
    <nav 
      className="fixed bottom-3 left-1/2 -translate-x-1/2 z-50 md:hidden rounded-3xl shadow-xl border border-green-300/50 w-[92%] px-3 py-2"
      aria-label="Mobile bottom navigation"
      style={{ 
        paddingBottom: 'calc(env(safe-area-inset-bottom) + 4px)',
        backgroundColor: '#7F1D1D',
        background: '#7F1D1D'
      }}
    >
      <div className="flex items-center justify-between">
        {navItems.map((item) => (
          <NavItem 
            key={item.href} 
            item={item} 
            isActive={isActive(item.href)} 
          />
        ))}
      </div>
    </nav>
  );
}
