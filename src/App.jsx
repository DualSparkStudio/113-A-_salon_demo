import { Routes, Route } from 'react-router-dom';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import ScrollProgress from './components/layout/ScrollProgress';
import WhatsAppButton from './components/layout/WhatsAppButton';
import StickyBookingButton from './components/layout/StickyBookingButton';
import AIChatbot from './components/features/AIChatbot';
import Home from './pages/Home';

export default function App() {
  return (
    <div className="min-h-screen bg-luxury-black">
      <ScrollProgress />
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
        </Routes>
      </main>
      <Footer />
      <WhatsAppButton />
      <StickyBookingButton />
      <AIChatbot />
    </div>
  );
}
