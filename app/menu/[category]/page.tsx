import type { Metadata } from 'next';
import { permanentRedirect } from 'next/navigation';
import Menu from '@/components/Menu';
import Layout from '@/components/Layout';
import HomepageBackground from '@/components/HomepageBackground';
import {
  getCategoryMetadata,
  categorySeoMetadata,
  legacyCategoryRedirects,
} from '@/data/menuCategories';

type Props = {
  params: Promise<{ category: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category } = await params;
  const resolvedCategory = legacyCategoryRedirects[category] || category;
  const meta = categorySeoMetadata[resolvedCategory];
  const canonicalUrl = `https://www.knightscurryexpress.com/menu/${resolvedCategory}`;

  const fallbackTitle = resolvedCategory
    .split('-')
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ');

  return {
    title: meta?.title ?? fallbackTitle,
    description:
      meta?.description ??
      `Explore ${fallbackTitle} at Knights Curry Express near UCF in Orlando.`,
    alternates: { canonical: canonicalUrl },
    openGraph: {
      title: meta?.title ?? `${fallbackTitle} | Knights Curry Express`,
      description:
        meta?.description ??
        `Explore ${fallbackTitle} at Knights Curry Express near UCF in Orlando.`,
      url: canonicalUrl,
      siteName: 'Knights Curry Express',
      type: 'website',
    },
  };
}

export default async function MenuCategoryPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category } = await params;
  const redirectedSlug = legacyCategoryRedirects[category];

  if (redirectedSlug) {
    permanentRedirect(`/menu/${redirectedSlug}`);
  }

  // Build page-specific breadcrumb data
  const catMeta = getCategoryMetadata(category);
  const categoryName = catMeta?.name ?? category;

  return (
    <Layout>
      {/* Menu Page Background - Repeating Wallpaper */}
      <HomepageBackground />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              {
                '@type': 'ListItem',
                position: 1,
                name: 'Home',
                item: 'https://www.knightscurryexpress.com',
              },
              {
                '@type': 'ListItem',
                position: 2,
                name: 'Menu',
                item: 'https://www.knightscurryexpress.com/menu/platters',
              },
              {
                '@type': 'ListItem',
                position: 3,
                name: categoryName,
                item: `https://www.knightscurryexpress.com/menu/${category}`,
              },
            ],
          }),
        }}
      />

      <article className="relative z-10">
        <Menu initialCategory={category} />
      </article>
    </Layout>
  );
}
