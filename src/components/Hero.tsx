import image_56bf69fdabbecb5b6e0d3da342bd3dfc556e1809 from 'figma:asset/56bf69fdabbecb5b6e0d3da342bd3dfc556e1809.png';
import React from 'react';
import { Mail, Linkedin, ArrowDown } from 'lucide-react';
import heroImage from 'figma:asset/b32945ec63f99af2cdfe1857dfb672744322a770.png';

export function Hero() {
  return (
    <section className="min-h-screen flex flex-col">
      {/* Navigation */}
      <nav className="px-6 py-6 md:px-12 lg:px-24 flex items-center justify-between border-b border-neutral-200">
        {/* Logo/Avatar */}
        <div className="flex items-center">
          <div className="w-12 h-12 rounded-full bg-neutral-900 flex items-center justify-center text-white text-xl">
            M
          </div>
        </div>

        {/* Navigation Links */}
        <div className="hidden md:flex items-center gap-8">
          <a href="#projects" className="text-sm uppercase tracking-wider hover:text-neutral-600 transition-colors">
            Projects
          </a>
          <a href="#reviews" className="text-sm uppercase tracking-wider hover:text-neutral-600 transition-colors">
            Reviews
          </a>
          <a href="#experience" className="text-sm uppercase tracking-wider hover:text-neutral-600 transition-colors">
            Experience
          </a>
          <a href="#faq" className="text-sm uppercase tracking-wider hover:text-neutral-600 transition-colors">
            FAQ
          </a>
          <a
            href="https://mirayberber.notion.site/30b356231f8c80598ab4c568b7b69d49?pvs=105"
            className="px-6 py-3 bg-black text-white hover:bg-neutral-800 transition-colors text-sm uppercase tracking-wider"
          >
            Request a Project
          </a>
        </div>

        {/* Mobile menu button */}
        <button className="md:hidden p-2 border-2 border-black">
          <div className="space-y-1">
            <div className="w-5 h-0.5 bg-black" />
            <div className="w-5 h-0.5 bg-black" />
            <div className="w-5 h-0.5 bg-black" />
          </div>
        </button>
      </nav>

      {/* Hero Content */}
      <div className="flex-1 px-6 py-16 md:py-24 md:px-12 lg:px-24 flex items-center">
        <div className="max-w-[1400px] mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left - Content */}
          <div className="space-y-8">
            {/* Name & Title */}
            <div>
              <h1 className="text-5xl md:text-6xl lg:text-7xl mb-4">
                Miray* Berber
              </h1>
              <div className="flex items-center gap-4">
                <div className="h-1 w-16 bg-[rgb(250,156,16)]" />
                <h2 className="text-2xl md:text-3xl text-neutral-600">
                  Product Designer
                </h2>
              </div>
            </div>

            {/* Tagline */}
            <p className="text-xl md:text-2xl leading-relaxed border-l-4 border-black pl-6">
              Focused on growth, and social impact
            </p>

            {/* Description */}
            <p className="text-lg leading-relaxed text-neutral-700">
              
            Built end-to-end, data-driven solutions that empower social entrepreneurs and create impactful experiences that make a difference. 
            </p>

            {/* Pronunciation note */}
            <p className="text-sm text-neutral-500 italic">
              *Pronounced as <span className="not-italic">me-rye</span>
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4 pt-4">
              <button className="group relative px-8 py-4 border-2 border-black bg-black text-white overflow-hidden transition-all duration-300 hover:bg-white hover:text-black">
                <a href="mailto:mirayb.ca@gmail.com"> 
                  <span className="relative z-10 flex items-center gap-2">
                  <Mail size={20} />
                  Email
                </span>
                </a>
              </button>
              <button className="group relative px-8 py-4 border-2 border-black overflow-hidden transition-all duration-300 hover:bg-black hover:text-white">
                <a href="https://www.linkedin.com/in/mirayberber"> 
                     <span className="relative z-10 flex items-center gap-2">
                  <Linkedin size={20} />
                  LinkedIn
                </span>
               </a>
              </button>
            </div>
          </div>

          {/* Right - Visual */}
          <div className="flex items-center justify-center lg:justify-end">
            <div className="relative">
              <img
                src={image_56bf69fdabbecb5b6e0d3da342bd3dfc556e1809}
                alt="17 Global Goals Advocate - Illustration of Miray with the globe"
                className="w-full max-w-md lg:max-w-lg rounded-[700px]"
              />
              {/* Accent element */}
              <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-amber-400 -z-10 opacity-20" />
              <div className="absolute -top-6 -right-6 w-24 h-24 bg-purple-600 -z-10 opacity-20" />
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="pb-12 flex flex-col items-center gap-3 animate-bounce">
        <span className="text-sm uppercase tracking-widest text-neutral-500">
          Scroll to explore
        </span>
        <ArrowDown size={24} className="text-neutral-400" />
      </div>
    </section>
  );
}