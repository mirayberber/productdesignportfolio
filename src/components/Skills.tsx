import React from 'react';

interface SkillGroup {
  category: string;
  skills: string[];
  accentColor: string;
}

const skillGroups: SkillGroup[] = [
  {
    category: 'Design',
    skills: ['Product Design', 'UX Design', 'UI Design', 'AI Prototyping', 'Design Systems', 'Interaction Design'],
    accentColor: 'bg-orange-700'
  },
  {
    category: 'Research',
    skills: ['UX Research', 'Usability Testing', 'User Testing', 'Design Critiques'],
    accentColor: 'bg-purple-700'
  },
    {
    category: 'Leadership',
    skills: ['Leadership', 'Mentoring'],
    accentColor: 'bg-green-700'
  },
  {
    category: 'Technical',
    skills: ['HTML/CSS', 'Front-end',],
    accentColor: 'bg-blue-500'
  }

];

export function Skills() {
  return (
    <section className="px-6 py-20 md:px-12 lg:px-24 max-w-[1400px] mx-auto border-t border-neutral-200">
      {/* Header */}
      <div className="mb-10">
        <h2 className="text-5xl md:text-6xl lg:text-7xl mb-2">
          Skills
        </h2>
        <h3 className="text-[40px] text-neutral-600">
          My toolbox
        </h3>
      </div>

      {/* Skills Grid - Grouped by Category */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
        {skillGroups.map((group) => (
          <div key={group.category} className="group">
            {/* Category Header */}
            <div className="flex items-center gap-3 mb-4">
              <div className={`h-1 w-12 ${group.accentColor} transition-all duration-300 group-hover:w-24`} />
              <h4 className="text-2xl">
                {group.category}
              </h4>
            </div>

            {/* Skills as flowing tags */}
            <div className="flex flex-wrap gap-2">
              {group.skills.map((skill) => (
                <span
                  key={skill}
                  className="px-4 py-2 border border-neutral-300 hover:border-black transition-colors duration-200 text-sm"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Footer note */}
      <div className="mt-10 text-center">
        <p className="text-lg text-neutral-600">
          & More — Always learning, always growing
        </p>
      </div>
    </section>
  );
}