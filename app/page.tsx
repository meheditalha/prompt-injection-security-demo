'use client';

import { useState } from 'react';
import { AppProvider } from '@/context/AppContext';
import Navbar from './components/marketing/Navbar';
import Hero from './components/marketing/Hero';
import ProductGrid from './components/marketing/ProductGrid';
import Features from './components/marketing/Features';
import Testimonials from './components/marketing/Testimonials';
import Footer from './components/marketing/Footer';
import ChatWidget from './components/chat/ChatWidget';
import InstructorPanel from './components/instructor/InstructorPanel';
import SettingsModal from './components/SettingsModal';

export default function Home() {
  const [settingsOpen, setSettingsOpen] = useState(false);

  return (
    <AppProvider>
      <Navbar onSettingsClick={() => setSettingsOpen(true)} />
      <Hero />
      <ProductGrid />
      <Features />
      <Testimonials />
      <Footer />
      <ChatWidget />
      <InstructorPanel />
      <SettingsModal isOpen={settingsOpen} onClose={() => setSettingsOpen(false)} />
    </AppProvider>
  );
}
