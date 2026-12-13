import type { Metadata } from 'next';
import Link from 'next/link';
import Layout from '@/components/Layout';
import HomepageBackground from '@/components/HomepageBackground';

export const metadata: Metadata = {
  title: 'Page Not Found',
  description: 'The requested page could not be found at Knights Curry Express.',
};

export default function NotFound() {
  return (
    <Layout>
      <HomepageBackground />

      <section className="relative z-10 min-h-[70vh] flex items-center justify-center py-16 px-4 sm:px-6 lg:px-8">
        <div
          className="max-w-xl w-full text-center rounded-2xl sm:rounded-3xl p-8 sm:p-12 shadow-xl border-2 border-primary/25"
          style={{
            background:
              'linear-gradient(135deg, rgba(255, 248, 240, 0.98) 0%, rgba(250, 240, 230, 0.95) 100%)',
          }}
        >
          <p className="text-sm font-bold uppercase tracking-widest text-primary-dark mb-2">
            Error 404
          </p>
          <h1 className="text-3xl sm:text-5xl font-display font-black text-neutral-900 mb-4">
            Page Not Found
          </h1>
          <p className="text-base sm:text-lg text-neutral-700 mb-8 leading-relaxed">
            Sorry, we couldn&apos;t find the page you were looking for. Explore our menu or return to the homepage below.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
            <Link
              href="/"
              className="px-6 py-3.5 bg-primary text-white font-bold rounded-xl shadow-md hover:bg-primary-dark transition-colors"
            >
              Back to Home
            </Link>
            <Link
              href="/menu/platters"
              className="px-6 py-3.5 bg-white text-primary-dark border-2 border-primary-dark font-bold rounded-xl hover:bg-primary/5 transition-colors"
            >
              View Menu
            </Link>
            <Link
              href="/location-and-hours"
              className="px-6 py-3.5 bg-white text-neutral-800 border-2 border-neutral-600 font-bold rounded-xl hover:bg-neutral-100 transition-colors"
            >
              Location &amp; Hours
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
}
