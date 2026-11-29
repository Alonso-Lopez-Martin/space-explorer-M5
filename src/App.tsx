import { useEffect, useState } from 'react';
import { Navbar } from './components/landing/Navbar';
import { Hero } from './components/landing/Hero';
import { ModulesGrid, type ActiveView } from './components/landing/ModulesGrid';
import { SpaceNewsSection } from './components/landing/SpaceNewsSection';
import { NewsletterSection } from './components/landing/NewsletterSection';
import { Footer } from './components/landing/Footer';
import { SolarView } from './components/views/SolarView';
import { ExoView } from './components/views/ExoView';
import { CitizenView } from './components/views/CitizenView';
import { SubscribeView } from './components/views/SubscribeView';

export default function App() {
  const [activeView, setActiveView] = useState<ActiveView>('home');
  const [isDark, setIsDark] = useState<boolean>(() => {
    const saved = localStorage.getItem('space-explorer:theme');
    if (saved) return saved === 'dark';
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
    localStorage.setItem('space-explorer:theme', isDark ? 'dark' : 'light');
  }, [isDark]);

  const handleOpenSubscribe = () => {
    setActiveView('subscribe');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="flex min-h-screen flex-col bg-surface font-sans text-ink transition-colors duration-300 dark:bg-space dark:text-starlight">
      <Navbar
        activeView={activeView}
        onSelectView={setActiveView}
        isDark={isDark}
        onToggleTheme={() => setIsDark((prev) => !prev)}
      />

      <main className="flex-1">
        {activeView === 'home' && (
          <>
            <Hero />
            <ModulesGrid onSelectView={setActiveView} />
            <SpaceNewsSection />
            <NewsletterSection onOpenSubscribe={handleOpenSubscribe} />
          </>
        )}

        {activeView === 'solar' && <SolarView />}
        {activeView === 'exo' && <ExoView />}
        {activeView === 'citizen' && <CitizenView />}
        {activeView === 'subscribe' && <SubscribeView />}
      </main>

      <Footer />
    </div>
  );
}