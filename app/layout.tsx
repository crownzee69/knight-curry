import type { Metadata, Viewport } from 'next'
import Script from 'next/script'
import { Poppins, DM_Sans, Anton } from 'next/font/google'
import '../styles/globals.css'
import '../styles/menuItemDetail.css'
import React from 'react'; // Added React import

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['400', '700', '900'], // Added 900 for black headings
  display: 'swap',
  variable: '--font-poppins',
  preload: true,
  adjustFontFallback: true,
})

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '700'], // Added 500 and 700 for more options
  display: 'swap',
  variable: '--font-dm-sans',
  preload: true, // Preload body font too
  adjustFontFallback: true,
})

const anton = Anton({
  subsets: ['latin'],
  weight: ['400'], // Anton only has one weight (regular, which is extra-bold)
  display: 'swap',
  variable: '--font-anton',
  preload: true,
  adjustFontFallback: true,
})

export const metadata: Metadata = {
  title: {
    default: 'Knights Curry Express — Halal Indian Food Near UCF, Orlando FL',
    template: '%s | Knights Curry Express',
  },
  description:
    'Halal Indian food near UCF in Orlando. Curries, biryani & platters from $5.49. Open late Fri & Sat. Takeout, dine-in & delivery on major apps.',
  metadataBase: new URL('https://www.knightscurryexpress.com'),
  icons: {
    icon: '/favicon.svg',
    shortcut: '/favicon.svg',
    apple: '/favicon.svg',
  },
  openGraph: {
    siteName: 'Knights Curry Express',
    type: 'website',
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  themeColor: '#DC2626', // Red theme color
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${poppins.variable} ${dmSans.variable} ${anton.variable}`}>
      <head>
        <meta name="google-site-verification" content="Urf1u7zuIyHtY5V3UYtYMFfBmvzs6TWNgqxqqF4Z6YM" />
        {/* Preconnect to external origins */}
        <link rel="preconnect" href="https://app.trysoro.com" crossOrigin="anonymous" />
        {/* Preload background image */}
        <link
          rel="preload"
          href="/assets/background/1.jpg"
          as="image"
          type="image/jpeg"
        />
      </head>
      {/* Body tag is where globals.css applies bg-neutral-50 and pb-16 */}
      <body>
        {children}
        {/* Service Worker Registration - Register after window load for optimal initial page rendering */}
        <Script
          id="sw-register"
          strategy="lazyOnload"
          dangerouslySetInnerHTML={{
            __html: `
              if ('serviceWorker' in navigator) {
                window.addEventListener('load', function() {
                  navigator.serviceWorker.register('/sw.js', { scope: '/' })
                    .then(function(registration) {
                      console.log('Service Worker registered:', registration.scope);
                      
                      setInterval(function() {
                        registration.update();
                      }, 60 * 60 * 1000);
                      
                      registration.addEventListener('updatefound', function() {
                        var newWorker = registration.installing;
                        if (newWorker) {
                          newWorker.addEventListener('statechange', function() {
                            if (newWorker.state === 'installed' && navigator.serviceWorker.controller) {
                              console.log('New service worker available.');
                            }
                          });
                        }
                      });
                    })
                    .catch(function(error) {
                      console.error('Service Worker registration failed:', error);
                    });
                });
              }
            `,
          }}
        />
      </body>
    </html>
  )
}