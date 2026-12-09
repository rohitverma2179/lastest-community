import BlogListPage from '@/pages/BlogListPage';

export const metadata = {
  title: 'Insights & ISO Standards Blog | eGrowth India',
  description: 'Explore complete guides on ISO 9001, ISO 14001, ISO 27001, ESG compliance, quality management, and professional growth in India.',
  alternates: {
    canonical: '/blog/',
  },
};

export default function Page() {
  return <BlogListPage />;
}
