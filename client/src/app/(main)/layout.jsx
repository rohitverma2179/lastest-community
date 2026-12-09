import MainLayout from '@/components/layout/MainLayout';
import Footer from '@/components/layout/Footer';

export default function MainAppLayout({ children }) {
  return <MainLayout footer={<Footer />}>{children}</MainLayout>;
}
