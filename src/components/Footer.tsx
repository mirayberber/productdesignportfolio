import React from 'react';
import { Mail, Linkedin, Github, ArrowUp } from 'lucide-react';

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t-2 border-neutral-200 bg-[#FCFCFA]">
      <div className="px-6 py-12 md:px-12 lg:px-24 max-w-[1400px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Left - Branding */}
          <div className="space-y-4">
            <h4 className="text-[18px]">LET'S CONNECT</h4>
            <p className="text-neutral-600 text-base">
              Open to product/ux design opportunities and collaborations.
            </p>
            <div className="flex gap-4 pt-2">
              <a 
                href="mailto:mirayb.ca@gmail.com" 
                className="w-10 h-10 border-2 border-black flex items-center justify-center hover:bg-black hover:text-white transition-all duration-300"
                aria-label="Email"
              >
                <Mail size={20} />
              </a>
              <a 
                href="https://www.linkedin.com/in/mirayberber/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 border-2 border-black flex items-center justify-center hover:bg-black hover:text-white transition-all duration-300"
                aria-label="LinkedIn"
              >
                <Linkedin size={20} />
              </a>
              <a 
                href="https://github.com/mirayberber" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 border-2 border-black flex items-center justify-center hover:bg-black hover:text-white transition-all duration-300"
                aria-label="GitHub"
              >
                <Github size={20} />
              </a>
            </div>
          </div>

          {/* Middle - Quick Links */}
          <div className="space-y-4">
            <h4 className="text-lg uppercase tracking-wider text-neutral-900">Navigate</h4>
            <nav className="flex flex-wrap gap-x-6 gap-y-2">
              <a href="#case-studies" className="text-sm text-neutral-600 hover:text-black transition-colors duration-200">
                Case Studies
              </a>
              <a href="#outside-work" className="text-sm text-neutral-600 hover:text-black transition-colors duration-200">
                Outside Work
              </a>
              <a href="#testimonials" className="text-sm text-neutral-600 hover:text-black transition-colors duration-200">
                Testimonials
              </a>
              <a href="#skills" className="text-sm text-neutral-600 hover:text-black transition-colors duration-200">
                Skills
              </a>
              
            </nav>
          </div>

          {/* Right - Back to Top */}
          <div className="space-y-4 md:text-right">
            <button 
              onClick={scrollToTop}
              className="group inline-flex items-center gap-2 px-6 py-3 border-2 border-black-200 hover:bg-black hover:text-white transition-all duration-300"
            >
              <span>Back to Top</span>
              <ArrowUp size={20} />
            </button>
            <p className="text-sm text-neutral-500 mt-4">
              · Designed with intention · 
            </p>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t-2 border-neutral-200 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-neutral-600 text-sm">
            © {new Date().getFullYear()} Miray Berber. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}