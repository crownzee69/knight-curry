import type { Metadata } from 'next';
import Link from 'next/link';
import Layout from '@/components/Layout';
import HomepageBackground from '@/components/HomepageBackground';

export const metadata: Metadata = {
  title: 'Accessibility Statement',
  description:
    'Knights Curry Express accessibility commitment (ADA Title III / WCAG 2.1 & 2.2 Level AA) and direct support options for ordering or website assistance.',
  alternates: {
    canonical: 'https://www.knightscurryexpress.com/accessibility',
  },
  openGraph: {
    title: 'Accessibility Statement | Knights Curry Express',
    description:
      'Our commitment to digital and dining accessibility at Knights Curry Express in Orlando, FL.',
    url: 'https://www.knightscurryexpress.com/accessibility',
    siteName: 'Knights Curry Express',
    type: 'website',
  },
};

export default function AccessibilityPage() {
  return (
    <Layout>
      <HomepageBackground />

      <article className="relative z-10 min-h-screen">
        <section className="py-12 sm:py-16 lg:py-20">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-8 sm:mb-12 text-center">
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-display font-black text-primary-dark mb-4">
                Accessibility Statement
              </h1>
              <p className="text-sm sm:text-base text-neutral-600">
                Committed to equal access for every guest in Orlando and online.
              </p>
            </div>

            <div
              className="bg-white/95 backdrop-blur-sm rounded-2xl sm:rounded-3xl shadow-xl border-2 border-primary/20 p-6 sm:p-8 lg:p-12 space-y-6 sm:space-y-8"
              style={{
                background:
                  'linear-gradient(135deg, rgba(255, 248, 240, 0.98) 0%, rgba(250, 240, 230, 0.95) 100%)',
              }}
            >
              <section>
                <h2 className="text-xl sm:text-2xl font-bold text-neutral-900 mb-3 sm:mb-4">
                  Our Commitment
                </h2>
                <p className="text-neutral-700 leading-relaxed">
                  Knights Curry Express is committed to making our restaurant and website accessible to all guests, including people with disabilities. We actively work to conform our website to the{' '}
                  <strong>Web Content Accessibility Guidelines (WCAG) 2.1 and 2.2 Level AA</strong>{' '}
                  standards in support of Title III of the Americans with Disabilities Act (ADA).
                </p>
              </section>

              <section>
                <h2 className="text-xl sm:text-2xl font-bold text-neutral-900 mb-3 sm:mb-4">
                  Accessibility Features on This Website
                </h2>
                <ul className="list-disc pl-6 space-y-2 text-neutral-700">
                  <li>Full keyboard navigation support with visible focus indicators and a &ldquo;Skip to main content&rdquo; link.</li>
                  <li>HTML-based menus with ingredient, spice level, allergen, and dietary details (no image-only PDF menus).</li>
                  <li>Color contrast tuned to meet WCAG Level AA readability standards across desktop and mobile.</li>
                  <li>Pause controls for scrolling announcements and support for OS reduced-motion preferences.</li>
                  <li>Descriptive text alternatives for food photos and clear semantic headings across pages.</li>
                </ul>
              </section>

              <section>
                <h2 className="text-xl sm:text-2xl font-bold text-neutral-900 mb-3 sm:mb-4">
                  Third-Party Ordering &amp; Content
                </h2>
                <p className="text-neutral-700 leading-relaxed mb-3">
                  Online pickup and delivery ordering is processed through our external ordering partner (SkyTab), and blog content on our Location &amp; Hours page is provided via an embedded third-party service. While we do not directly control the internal code of third-party portals, we value your feedback and work with partners to improve accessibility.
                </p>
                <p className="text-neutral-700 leading-relaxed">
                  <strong>Need help placing an order?</strong> Call us directly at{' '}
                  <a
                    href="tel:+14072032499"
                    className="text-primary-dark font-bold underline hover:text-primary"
                  >
                    (407) 203-2499
                  </a>{' '}
                  and a team member will gladly take your order by phone or assist you with menu options, allergens, and pickup.
                </p>
              </section>

              <section>
                <h2 className="text-xl sm:text-2xl font-bold text-neutral-900 mb-3 sm:mb-4">
                  Feedback &amp; Accessibility Support
                </h2>
                <p className="text-neutral-700 leading-relaxed mb-3">
                  If you encounter any accessibility barrier on our website, need menu information in an alternative format, or have suggestions for improvement, please contact us:
                </p>
                <p className="text-neutral-700 leading-relaxed">
                  <strong>Knights Curry Express</strong>
                  <br />
                  11565 University Blvd #4, Orlando, FL 32817
                  <br />
                  Phone:{' '}
                  <a
                    href="tel:+14072032499"
                    className="text-primary-dark font-semibold underline hover:text-primary"
                  >
                    (407) 203-2499
                  </a>
                  <br />
                  Email:{' '}
                  <a
                    href="mailto:knightcurryexpress@gmail.com"
                    className="text-primary-dark font-semibold underline hover:text-primary"
                  >
                    knightcurryexpress@gmail.com
                  </a>
                </p>
                <p className="mt-6">
                  <Link
                    href="/menu/platters"
                    className="inline-block px-6 py-3 bg-primary text-white font-bold rounded-xl hover:bg-primary-dark transition-colors"
                  >
                    Browse Our Menu
                  </Link>
                </p>
              </section>
            </div>
          </div>
        </section>
      </article>
    </Layout>
  );
}
