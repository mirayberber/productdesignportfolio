import React, { useState } from 'react';
import { ArrowRight, Circle } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { motion, AnimatePresence } from 'motion/react';

interface Metric {
  value: string;
  label: string;
}

interface Project {
  id: number;
  title: string;
  subtitle: string;
  role: string;
  year: string;
  challenge: string;
  solution: string;
  impact: string;
  tags: string[];
  metrics: Metric[];
  accentColor: string;
  status?: string;
  previewImage: string;
}

const projects: Project[] = [
   {
    id: 1,
    title: 'Method',
    subtitle: 'CRM for Small Businesses',
    year: '2025',
    role: 'Product Designer',
    challenge: 'High user confusion during sign-up was driving increased support tickets.',
    solution: 'Redesigned the sign-up experience to strategically surface “Sign up with Intuit” as the primary conversion driver, using existing components to deliver a cleaner interface with no added cost.',
    impact: 'Collaborated with developers to build a user-friendly educational experience that dramatically increased engagement and reach.',
    tags: ['SaaS', 'B2B', 'B2C', 'Cross-functional'],
    metrics: [
      { value: '+28%', label: 'User Engagement' },
      { value: '0', label: 'Support Tickets' },
      { value: '183~ ☕️', label: 'of coffee consumed' }
    ],
    accentColor: 'bg-blue-700',
    previewImage: ''
  },
  {
    id: 2,
    title: 'tRacket',
    subtitle: 'Noise Dashboard for Torontonians',
    role: ' Product Designer',
    year: '2024',
    challenge: 'Toronto lacked a publicly available source of up-to-date noise data.',
    solution: 'Designed an intuitive dashboard that transforms complex noise data, collected by sensors in various neighborhoods, into simple and actionable insights through user research and iterative prototyping.',
    impact: 'Leading end-to-end design process, collaborating with data scientists and engineers to create the first delightful noise tracking experience.',
    tags: ['SaaS','B2C', 'Social Impact', 'Cross-functional'],
    metrics: [
      { value: '+30%', label: 'User Engagement' },
      { value: '+20%', label: 'Active Users' },
      { value: '140~ ☕️', label: 'of coffee consumed' }],
    accentColor: 'bg-blue-900',
    /* add the source link if needed*/ previewImage: ''
  },
  {
    id: 3,
    title: 'GroundsUp',
    subtitle: 'E-Commerce for Social Good',
    role: 'Product Designer',
    year: '2023',
    challenge: 'A sustainability startup needed to establish their online presence from scratch while competing in the crowded e-commerce space.',
    solution: 'Developed end-to-end brand guidelines and an e-commerce platform informed by holistic UX research, aligning commercial goals with environmental values. Led client consultation on platform selection and product adoption strategy.',
    impact: 'Delivered a complete brand and digital experience that increased sales and expanded their composting program reach.',
    tags: ['B2B', 'B2C', 'E-Commerce'],
    metrics: [
      { value: '+22%', label: 'Increased Sales' },
      { value: '+5.3%', label: 'Composting Reach' },
      { value: '118~ ☕️', label: 'of coffee consumed' }
    ],
    accentColor: 'bg-orange-900',
    previewImage: ''
  },

];

export function CaseStudiesSplitScreen() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeProject = projects[activeIndex];

  return (
    <section className="min-h-screen py-20">
      <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[600px]">
        {/* Left Side - Fixed Navigation */}
       <div className="px-6 md:px-12 lg:px-24 lg:sticky lg:top-0 lg:h-screen flex flex-col justify-center py-12">


          {/* Header */}
          <div className="mb-12">
             <h2 className="text-5xl md:text-6xl lg:text-7xl mb-2">
          Case Studies
        </h2>
        <h3 className="text-[40px] text-neutral-600">
          Impact through design
        </h3>

          </div>

          <div className="space-y-5">
            {projects.map((project, index) => (
              <button
                key={project.id}
                onClick={() => setActiveIndex(index)}
                className={`w-full text-left transition-all duration-300 group relative overflow-visible ${
                  index === activeIndex ? '' : 'opacity-40 hover:opacity-70'
                }`}
              >
                {/* Large overlay preview card - only for active */}
            
                
                <div className="flex items-start gap-3 pb-5 border-b-2 border-neutral-200 relative z-10 bg-[#FCFCFA]">
                  {/* Number indicator */}
                  <div className={`flex-shrink-0 w-10 h-10 border-2 border-black flex items-center justify-center text-lg transition-all duration-300 ${
                    index === activeIndex ? 'bg-black text-white scale-110' : 'bg-white'
                  }`}>
                    {index + 1}
                  </div>

                  {/* Content */}
                  <div className="flex-1">
                    
                    <h4 className={`text-2xl md:text-3xl mb-1 transition-all duration-300 ${
                      index === activeIndex ? 'text-black' : 'text-neutral-600'
                    }`}>
                      {project.title}
                    </h4>
                    
                    <p className="text-base text-neutral-500">
                      {project.subtitle}
                    </p>

                    {/* Tags - only show for active with better labeling */}
                    {index === activeIndex && (
                      <div className="mt-3">
                        
                        <div className="flex flex-wrap gap-2">
                          {project.tags.map((tag) => (
                            <span
                              key={tag}
                              className="px-2.5 py-1 bg-black text-white text-xs uppercase tracking-wider"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Arrow indicator */}
                  {index === activeIndex && (
                    <ArrowRight className="flex-shrink-0 mt-2" size={24} />
                  )}
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Right Side - Project Details with Preview Image */}
        <div className={`px-6 md:px-12 lg:px-24 py-12 ${activeProject.accentColor} text-white flex flex-col justify-center relative overflow-hidden`}>
          {/* Animated background preview image with scale and blur */}
    
          
          {/* Decorative elements */}
          <div className="absolute -top-12 -right-12 w-64 h-64 bg-white/10 rounded-full blur-3xl" />
          <div className="absolute -bottom-12 -left-12 w-64 h-64 bg-black/10 rounded-full blur-3xl" />
          
          {/* Animated content panel - slides in from right with fade */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeProject.id}
              initial={{ x: 100, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: -100, opacity: 0 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
              className="max-w-2xl space-y-6 relative z-10"
            >
              {/* Accent bar */}
              <div className="h-2 w-24 bg-white" />

              {/* Title */}
              <div>
                <h4 className="text-5xl md:text-6xl lg:text-7xl mb-3">
                  {activeProject.title}
                </h4>
                <p className="text-2xl md:text-3xl text-white/90">
                  {activeProject.subtitle}
                </p>
              </div>

             
              
              {/* Challenge */}
              <div>
                <h5 className="text-sm uppercase tracking-widest text-white/70 mb-2">
                  The Challenge
                </h5>
                <p className="text-lg leading-relaxed text-white/95">
                  {activeProject.challenge}
                </p>
              </div>

              {/* Solution */}
              <div>
                <h5 className="text-sm uppercase tracking-widest text-white/70 mb-2">
                  My Solution
                </h5>
                <p className="text-lg leading-relaxed text-white/95">
                  {activeProject.solution}
                </p>
              </div>

              
              {/* Metrics or Status */}
              {activeProject.status ? (
                <div className="border-2 border-white/30 bg-white/10 backdrop-blur-sm p-6">
                  <p className="text-2xl">
                    {activeProject.status}
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-3 gap-4 pt-4">
                  {activeProject.metrics.map((metric, idx) => (
                    <div key={idx} className="border-l-2 border-white/50 pl-3">
                      <div className="text-3xl md:text-4xl mb-1">
                        {metric.value}
                      </div>
                      <div className="text-xs text-white/80 uppercase tracking-wider">
                        {metric.label}
                      </div>
                    </div>
                  ))}
                </div>
              )}

             {/* CTA */}
<div className="pt-4">
  <button
    className="group relative px-8 py-4 border-2 border-white overflow-hidden transition-all duration-300"
  >
    {/* Hover background */}
    <div className="absolute inset-0 bg-white -translate-x-full transition-transform duration-300 group-hover:translate-x-0 z-0" />

    {/* Default state */}
    <span className="relative z-10 flex items-center gap-2 text-white transition-opacity duration-300 group-hover:opacity-0">
      View Full Case Study
      <ArrowRight size={20} />
    </span>

    {/* Hover state */}
    <span className="absolute inset-0 z-10 flex items-center justify-center gap-2 text-black opacity-0 transition-opacity duration-300 group-hover:opacity-100">
      View Full Case Study
      <ArrowRight size={20} />
    </span>
  </button>
</div>

            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}