import React, { useState } from 'react';
import { Plus, Minus } from 'lucide-react';

interface FAQItem {
  id: number;
  question: string;
  answer: string;
  accentColor: string;
}

const faqs: FAQItem[] = [
  {
    id: 1,
    question: 'How would you describe your design process end to end?',
    answer: 'My process starts with remembering the problem: understanding user needs, business objectives, and constraints through research, data, and stakeholder input. I then explore solutions through ideation and prototyping, fasten the process with AI prototyping, validate designs via testing and feedback, and collaborate closely with engineers to ensure smooth implementation. Post-launch, I measure outcomes and iterate based on real-world usage and insights.',
    accentColor: 'bg-purple-600'
  },
  {
    id: 2,
    question: 'How do you handle trade-offs or constraints?',
    answer: 'I prioritize based on user impact, business goals, and technical feasibility. When constraints exist; whether time, scope, or engineering capacity, I focus on delivering the highest-value solution first and clearly communicate what\'s deferred and why. This approach has helped me ship meaningful improvements while keeping teams aligned and momentum strong.',
    accentColor: 'bg-blue-600'
  },
  {
    id: 3,
    question: 'What feedback have you received that changed how you work?',
    answer: 'Early feedback highlighted that while my designs were strong, stakeholders sometimes needed clearer visibility into the "why." That pushed me to better articulate my decision-making using data, user insights, and clear success metrics. Since then, I\'ve more focused on storytelling; connecting UX decisions to business impact, which has improved trust and alignment across teams.',
    accentColor: 'bg-amber-700'
  },
  {
    id: 4,
    question: 'How do you maintain alignment remotely, across time zones?',
    answer: 'I rely heavily on clear async communication and documentation. I use tools like Notion to centralize decisions, rationale, and next steps, and I share concise updates with context so stakeholders can move forward without waiting for meetings. When live collaboration is needed, I\'m intentional about overlap windows and always follow up with written summaries to maintain alignment.',
    accentColor: 'bg-red-900'
  }
];

export function FAQ() {
  const [openId, setOpenId] = useState<number | null>(null);

  const toggleFAQ = (id: number) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section className="px-6 py-20 md:px-12 lg:px-24 max-w-[1400px] mx-auto">
      {/* Header */}
      <div className="mb-16">
        <h2 className="text-5xl md:text-6xl lg:text-7xl mb-2">
          Questions?
        </h2>
        <h3 className="text-[40px] text-neutral-600 mb-6">
          I've got answers
        </h3>
        <p className="text-xl text-neutral-600 max-w-7xl">
          Everything you need to know about working with me, my process, and what I bring to the table.
        </p>
      </div>

      {/* FAQ Items */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-7xl">
        {faqs.map((faq) => {
          const isOpen = openId === faq.id;
          
          return (
            <div
              key={faq.id}
              className="group border-2 border-neutral-200 hover:border-black transition-all duration-300"
            >
              {/* Question Button */}
              <button
                onClick={() => toggleFAQ(faq.id)}
                className="w-full text-left p-5 md:p-6 flex items-start justify-between gap-4"
              >
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <div className={`h-1 w-8 ${faq.accentColor} transition-all duration-300 ${
                      isOpen ? 'w-16' : 'w-8'
                    }`} />
                    <span className="text-sm text-neutral-500">
                      {String(faq.id).padStart(2, '0')}
                    </span>
                  </div>
                  <h4 className="text-xl md:text-2xl pr-4">
                    {faq.question}
                  </h4>
                </div>
                
                {/* Icon */}
                <div className={`flex-shrink-0 w-10 h-10 border-2 border-black flex items-center justify-center transition-all duration-300 ${
                  isOpen ? 'bg-black text-white rotate-180' : 'bg-white text-black'
                }`}>
                  {isOpen ? <Minus size={20} /> : <Plus size={20} />}
                </div>
              </button>

              {/* Answer */}
              <div
                className={`overflow-hidden transition-all duration-300 ${
                  isOpen ? 'max-h-96' : 'max-h-0'
                }`}
              >
                <div className="px-5 md:px-6 pb-5 md:pb-6 pt-0">
                  <div className={`border-l-4 ${faq.accentColor.replace('bg-', 'border-')} pl-5`}>
                    <p className="text-lg text-neutral-600 leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

    </section>
  );
}