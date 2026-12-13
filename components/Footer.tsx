import Link from 'next/link';

const footerLinks = [
  { href: '/menu/platters', label: 'Menu' },
  { href: '/late-night-specials', label: 'Late Night' },
  { href: '/location-and-hours', label: 'Location & Hours' },
  { href: '/about', label: 'About Us' },
  { href: '/privacy-policy', label: 'Privacy Policy' },
  { href: '/accessibility', label: 'Accessibility' },
];

export default function Footer() {
  return (
    <footer className="bg-[#F5E6D3] md:bg-black text-neutral-800 md:text-neutral-300 text-center relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 pb-24 sm:pb-24 md:pb-8">
        <nav aria-label="Footer navigation" className="mb-3">
          <ul className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1">
            {footerLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="inline-block py-2 px-2 text-sm sm:text-base text-neutral-800 md:text-neutral-200 hover:text-primary-dark md:hover:text-white transition-colors underline underline-offset-2 relative z-10"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <p className="text-sm sm:text-base">
          © {new Date().getFullYear()} <span className="text-neutral-900 md:text-white font-medium">Knights Curry Express</span>. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
