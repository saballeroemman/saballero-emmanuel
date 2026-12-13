import { useState, useRef, useEffect } from 'react';
import {
  ChevronDown,
  Globe,
  Code2,
  Palette,
  FileSpreadsheet,
  Check,
} from 'lucide-react';

const skillCategories = [
  {
    id: 'web',
    title: 'Web Design & Development',
    icon: Globe,
    skills: [
      'React JS',
      'JavaScript',
      'Tailwind CSS',
      'HTML',
      'CSS',
      'Bootstrap',
      'PHP',
      'MySQL',
      'Git',
      'PSD to HTML/CSS',
    ],
  },
  {
    id: 'programming',
    title: 'Programming Fundamentals',
    icon: Code2,
    skills: ['Java', 'C#', 'ASP.NET', 'C++', 'C', 'Microsoft Visual Basic'],
  },
  {
    id: 'multimedia',
    title: 'Graphics & Multimedia Design',
    icon: Palette,
    skills: [
      'Adobe Photoshop',
      'Adobe Illustrator',
      'Adobe Premiere Pro',
      'Macromedia Flash 8',
      'Canva',
    ],
  },
  {
    id: 'office',
    title: 'MS Office & IT Support',
    icon: FileSpreadsheet,
    skills: [
      'Word',
      'Excel',
      'PowerPoint',
      'Visio',
      'Outlook',
      'Computer Troubleshooting',
    ],
  },
];

export default function TechStack() {
  // Defaults to 'web' so Web Design & Development shows on initial page load
  const [selectedId, setSelectedId] = useState('web');
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  const activeCategory =
    skillCategories.find((cat) => cat.id === selectedId) || skillCategories[0];
  const ActiveIcon = activeCategory.icon;

  // Close dropdown when clicking anywhere outside of it
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSelectCategory = (id) => {
    setSelectedId(id);
    setDropdownOpen(false);
  };

  return (
    <section className="max-w-3xl mx-auto px-6 py-12">

      {/* Single Unified Card Block */}
      <div className="rounded-2xl bg-white/[0.03] border border-white/10 p-6 sm:p-8 shadow-xl">
        {/* Top Row: Label + Category Dropdown Selector */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-5 border-b border-white/10">
         
          {/* Custom Interactive Dropdown Button */}
          <div className="relative w-full sm:w-72" ref={dropdownRef}>

            <p className="text-xs uppercase tracking-widest text-center mb-6">
            Technologies & Skills I Work With
          </p>

            <button
              type="button"
              onClick={() => setDropdownOpen((prev) => !prev)}
              aria-expanded={dropdownOpen}
              className="w-full flex items-center justify-between gap-2 px-4 py-2.5 rounded-xl text-sm font-medium text-white bg-slate-900/90 border border-white/15 hover:border-emerald-400/60 transition-colors cursor-pointer"
            >
              <span className="inline-flex items-center gap-2 truncate">
                <ActiveIcon className="w-4 h-4 text-emerald-400 shrink-0" />
                <span className="truncate">{activeCategory.title}</span>
              </span>
              <ChevronDown
                className={`w-4 h-4 text-emerald-400 shrink-0 transition-transform duration-200 ${
                  dropdownOpen ? 'rotate-180' : ''
                }`}
              />
            </button>

            {/* Dropdown Menu List */}
            {dropdownOpen && (
              <div className="absolute right-0 mt-2 w-full rounded-xl bg-slate-900 border border-white/15 shadow-2xl py-1.5 z-20">
                {skillCategories.map((category) => {
                  const ItemIcon = category.icon;
                  const isSelected = category.id === selectedId;

                  return (
                    <button
                      key={category.id}
                      type="button"
                      onClick={() => handleSelectCategory(category.id)}
                      className={`w-full flex items-center justify-between gap-2 px-4 py-2.5 text-left text-sm transition-colors cursor-pointer ${
                        isSelected
                          ? 'bg-emerald-500/15 text-emerald-300 font-medium'
                          : 'text-slate-300 hover:bg-white/[0.06] hover:text-white'
                      }`}
                    >
                      <span className="inline-flex items-center gap-2.5 truncate">
                        <ItemIcon
                          className={`w-4 h-4 shrink-0 ${
                            isSelected ? 'text-emerald-400' : 'text-slate-400'
                          }`}
                        />
                        <span className="truncate">{category.title}</span>
                      </span>
                      {isSelected && (
                        <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                      )}
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* Filtered Skill Pills Display Area */}
        <div className="pt-6">
          <div className="flex flex-wrap gap-2.5">
            {activeCategory.skills.map((skill) => (
              <span
                key={skill}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs sm:text-sm font-medium text-slate-200 bg-white/[0.04] border border-white/10 hover:border-emerald-400/50 hover:text-emerald-300 hover:bg-emerald-500/10 transition-all duration-200"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
