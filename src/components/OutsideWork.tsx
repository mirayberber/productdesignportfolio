import React from 'react';
import { Bot, Beaker, Coffee } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function OutsideWork() {
  return (
    <section className="px-6 py-20 md:px-12 lg:px-24 max-w-[1400px] mx-auto">
      {/* Header */}
      <div className="mb-12">
        <h2 className="text-5xl md:text-6xl lg:text-7xl mb-2">
          <span className="bg-black text-white px-2 py-1">Unmasking</span> My Layers
        </h2>
        <h3 className="text-[40px] text-neutral-600 mb-5">
          A journey of building self and community
        </h3>
        <p className="text-xl text-neutral-600">
          When something meaningful doesn't exist, I build it. I founded and led a robotics team that went on to win an international Design award, and I've done the same in science education and small business — creating spaces where people grow.
        </p>
      </div>

      {/* Main Story Display */}
      <div className="mb-10">
        {/* Redesigned Section - Narrative Leadership */}
        <div className="max-w-6xl mx-auto">
       
          {/* Examples Grid */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
           {/* Notion */}
            <div className="space-y-4 group">
              <div className="h-1 w-16 bg-neutral-900 transition-all duration-300 group-hover:w-24" />
              <ImageWithFallback 
                src="https://uxwing.com/wp-content/themes/uxwing/download/brands-and-social-media/notion-icon.png"
                alt="Notion"
                className="w-8 h-8"
              />
              <h5 className="text-xl font-semibold text-neutral-900">
                Notion
              </h5>
              <p className="text-base text-neutral-600 leading-relaxed">Empowered              <span className="font-bold">Notion Toronto Community</span> as an Official Organizer</p>
            </div>
            
            {/* Robotics */}
            <div className="space-y-4 group">
              <div className="h-1 w-16 bg-blue-600 transition-all duration-300 group-hover:w-24" />
              <Bot className="w-8 h-8 text-blue-600" />
              <h5 className="text-xl font-semibold text-neutral-900">
                Robotics
              </h5>
              <p className="text-base text-neutral-600 leading-relaxed"><span className="font-bold">Founded</span> and led a team that won              an international <span className="font-bold">Design award</span></p>
            </div>
            
            {/* Chemistry Club */}
            <div className="space-y-4 group">
              <div className="h-1 w-16 bg-purple-600 transition-all duration-300 group-hover:w-24" />
              <Beaker className="w-8 h-8 text-purple-600" />
              <h5 className="text-xl font-semibold text-neutral-900">
                Chemistry Club
              </h5>
              <p className="text-base text-neutral-600 leading-relaxed">Created a space for              <span className="font-bold">curiosity</span>-driven science learning</p>
            </div>
            
            {/* Coffee Shop */}
            <div className="space-y-4 group">
              <div className="h-1 w-16 bg-amber-700 transition-all duration-300 group-hover:w-24" />
              <Coffee className="w-8 h-8 text-amber-700" />
              <h5 className="text-xl font-semibold text-neutral-900">
                Home Café
              </h5>
              <p className="text-base text-neutral-600 leading-relaxed">Built a <b>third place</b><span className=""></span> for my friends to explore <b>coffee</b> culture and rituals</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}