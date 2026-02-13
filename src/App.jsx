import { ThemeProvider } from './context/ThemeContext';
import { Navbar } from './components/layout/Navbar';
import { Hero } from './components/landing/Hero';
import { LegalNotice } from './components/landing/LegalNotice';
import { Sectors } from './components/landing/Sectors';
import { Footer } from './components/layout/Footer';

export default function App()
{
  return (
    <ThemeProvider>
      <div className="min-h-screen bg-white dark:bg-gray-950">
        <Navbar />
        <main>
          <Hero />
          <LegalNotice />
          <Sectors />
          {/* We can add the 'Member Stats' or 'Founder's Section' next */}
        </main>
        <Footer />
      </div>
    </ThemeProvider>
  );
}