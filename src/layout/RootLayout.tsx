import { Outlet } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ScrollToTop from '../components/ScrollToTop';
import ThemeToggle from '../components/ThemeToggle';

export default function RootLayout() {
  return (
    <>
      <ThemeToggle />
      <Navbar />
      <main className="min-h-screen transition-colors duration-700">
        <Outlet />
      </main>
      <Footer />
      <ScrollToTop />
    </>
  );
}