import type { Metadata } from 'next';
import Layout from '@/components/Layout';
import About from '@/components/About';
import HomepageBackground from '@/components/HomepageBackground';

export const metadata: Metadata = {
  title: 'About Us',
  description:
    'Learn about Knights Curry Express near UCF in Orlando — serving bold, fresh Halal Indian food, partition platters, curries, and late-night biryani.',
  alternates: {
    canonical: 'https://www.knightscurryexpress.com/about',
  },
  openGraph: {
    title: 'About Us | Knights Curry Express',
    description:
      'Bold, fresh Halal Indian food near UCF in Orlando at affordable prices.',
    url: 'https://www.knightscurryexpress.com/about',
    siteName: 'Knights Curry Express',
    type: 'website',
  },
};

export default function AboutPage() {
  return (
    <Layout>
      {/* About Page Background - Repeating Wallpaper */}
      <HomepageBackground />
      
      <article className="relative z-10">
        <About />
      </article>
    </Layout>
  );
}

