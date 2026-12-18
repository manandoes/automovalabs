import { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { Analytics } from '@vercel/analytics/react';
import Navbar from './components/Navbar';
import Hero from './sections/Hero';
import Cinematic from './sections/Cinematic';
import Metrics from './sections/Metrics';
import Technology from './sections/Technology';
import Architecture from './sections/Architecture';
import RequestForm from './sections/RequestForm';
import Footer from './sections/Footer';
import Demo from './pages/Demo';

/** The page holds black for this long before anything resolves. */
const ENTRANCE_DELAY_MS = 800;

export default function App() {
  const [entranceComplete, setEntranceComplete] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setEntranceComplete(true), ENTRANCE_DELAY_MS);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <main className="bg-black" style={{ fontFamily: '"Space Mono", monospace' }}>
        <Navbar entranceComplete={entranceComplete} />
        <Hero entranceComplete={entranceComplete} />
        <Cinematic />
        <Demo />
        <Metrics />
        <Technology />
        <Architecture />
        <RequestForm />
        <Footer />
      </main>
      <Analytics />
    </MotionConfig>
  );
}