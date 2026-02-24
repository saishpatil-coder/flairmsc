import { ThemeProvider } from './context/ThemeContext';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { Routes, Route } from 'react-router-dom'; // ✅ Imported Route from here instead
import Home from './components/pages/Home';
import { SectorPage } from './components/pages/SectorPage';

export default function App()
{
  return (
    <ThemeProvider>
      <div className="min-h-screen bg-white dark:bg-gray-950">
        <Navbar />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/sectors/:sectorId" element={<SectorPage />} />
        </Routes>

        <Footer />
      </div>
    </ThemeProvider>
  );
}