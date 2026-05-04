/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Navbar, Footer } from './components/Navigation';
import { HomePage, ProblemPage, SolutionPage } from './components/Pages';
import { AppStep, HUB_ITEMS, HubItem } from './types';
import { AnimatePresence } from 'motion/react';

export default function App() {
  const [step, setStep] = useState<AppStep>('home');
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const navigateTo = (newStep: AppStep) => {
    setStep(newStep);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectItem = (id: string, newStep: 'problem-detail' | 'solution-detail') => {
    setSelectedId(id);
    navigateTo(newStep);
  };

  const selectedItem = HUB_ITEMS.find(item => item.id === selectedId) || HUB_ITEMS[0];

  const renderStep = () => {
    switch (step) {
      case 'home':
        return <HomePage items={HUB_ITEMS} onSelectItem={handleSelectItem} />;
      case 'problem-detail':
        return (
          <ProblemPage 
            item={selectedItem}
            onBack={() => navigateTo('home')}
            onNext={() => navigateTo('solution-detail')}
          />
        );
      case 'solution-detail':
        return (
          <SolutionPage 
            item={selectedItem}
            onBack={() => navigateTo('home')}
          />
        );
      default:
        return <HomePage items={HUB_ITEMS} onSelectItem={handleSelectItem} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col selection:bg-brand/30">
      <Navbar onNavigate={navigateTo} />
      
      <main className="flex-1 pt-24 pb-12">
        <AnimatePresence mode="wait">
          {renderStep()}
        </AnimatePresence>
      </main>

      <Footer />
    </div>
  );
}

