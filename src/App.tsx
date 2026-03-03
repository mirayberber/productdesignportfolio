import React from 'react';
import { Testimonials } from './components/Testimonials';
import { OutsideWork } from './components/OutsideWork';
import { FAQ } from './components/FAQ';
import { Skills } from './components/Skills';
import { CaseStudiesSplitScreen } from './components/projects';
import { Hero } from './components/Hero';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen" style={{ backgroundColor: '#FCFCFA' }}>
      <Hero />
      <CaseStudiesSplitScreen />
      <OutsideWork />
      <Testimonials />
      <Skills />
      <FAQ />
      <Footer />
    </div>
  );
}