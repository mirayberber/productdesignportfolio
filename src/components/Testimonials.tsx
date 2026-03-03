import React from 'react';

interface Testimonial {
  id: number;
  title: string;
  quote: string;
  author: string;
  company: string;
  color: string;
}

const testimonials: Testimonial[] = [
  {
    id: 1,
    title: 'Strategic',
    quote: 'Miray consistently delivers thoughtful, well-researched solutions, even when navigating shifting priorities and complex design challenges.',
    author: 'Courtney R.',
    company: ' ',
    color: 'bg-purple-600'
  },
  {
    id: 2,
    title: 'Collaborative',
    quote: 'Miray has an amazing passion, is a great public speaker, and is able to manage great collaboration but also close relationships with her coworkers.',
    author: 'David Z.',
    company: ' ',
    color: 'bg-red-900'
  },
  {
    id: 3,
    title: 'Creative',
    quote: 'Miray\’s creativity and attention to detail were instrumental in bringing the product to life, and her enthusiasm makes her a strong asset to any team',
    author: 'Mitch B.',
    company: ' ',
    color: 'bg-green-800'
  },
  {
    id: 4,
    title: 'Enthusiastic',
    quote: 'Miray consistently demonstrates exceptional organizational skills and generously shares her expertise to mentor our community. ',
    author: 'Cristina L.',
    company: ' ',
    color: 'bg-blue-900'
  },
]; 

export function Testimonials() {
  return (
    <section className="px-6 py-20 md:px-12 lg:px-24 max-w-[1400px] mx-auto">
      {/* Header */}
      <div className="mb-16">
        <h2 className="text-5xl md:text-6xl lg:text-7xl mb-2">
          Reviews
        </h2>
        <h3 className="text-[40px] text-neutral-600">What it’s like to work with me</h3>
      </div>

     {/* Testimonials Grid */}
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 lg:gap-8 mb-12">
  {testimonials.map((testimonial) => (
    <div key={testimonial.id} className="group">
      {/* Color accent bar */}
      <div
        className={`h-1 w-16 ${testimonial.color} mb-5 transition-all duration-300 group-hover:w-full`}
      />

      {/* Title */}
      <h4 className="mb-5">
        {testimonial.title}
      </h4>

      {/* Quote */}
      <blockquote className="mb-6 text-neutral-600 italic">
        {testimonial.quote}
      </blockquote>

      {/* Attribution */}
      <div className="text-sm text-neutral-900">
        <div className="font-bold">{testimonial.author}</div>
        <div className="text-neutral-500">{testimonial.company}</div>
      </div>
    </div>
  ))}
</div>


      {/* View All Button */}
      <div className="flex justify-center">
        
        <button className="group relative px-8 py-4 border-2 border-black overflow-hidden transition-all duration-300 hover:text-white">
          <span className="relative z-10">
               View All Reviews
          </span>
          <div className="absolute inset-0 bg-black transform -translate-x-full transition-transform duration-300 group-hover:translate-x-0" />
          <a href="https://www.linkedin.com/in/mirayberber/details/recommendations"> 
            <span className="absolute inset-0 z-10 flex items-center justify-center text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100">
           View All Reviews 
          </span>
          </a>
        </button>
          
      </div>
    </section>
  );
}