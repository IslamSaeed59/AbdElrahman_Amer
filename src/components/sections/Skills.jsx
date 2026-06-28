import React from 'react';
import useIntersectionObserver from '../../hooks/useIntersectionObserver';

const Skills = () => {
  useIntersectionObserver();

  const competencies = [
    {
      title: "AI Engineering",
      icon: "psychology",
      color: "text-primary",
      bg: "bg-primary/10",
      border: "group-hover:border-primary/50",
      skills: ["Deep Learning", "NLP", "PyTorch", "TensorFlow", "Python", "C#", "C++"]
    },
    {
      title: "Business & Management",
      icon: "monitoring",
      color: "text-secondary",
      bg: "bg-secondary/10",
      border: "group-hover:border-secondary/50",
      skills: ["Strategic Planning", "Stakeholder Engagement", "Team Leadership", "Process Optimization"]
    },
    {
      title: "Data Science & Analysis",
      icon: "analytics",
      color: "text-primary",
      bg: "bg-primary/10",
      border: "group-hover:border-primary/50",
      skills: ["Business Intelligence", "Data Visualization", "KPI Tracking", "Market Analysis", "Sentiment Analysis"]
    },
    {
      title: "Operations & Training",
      icon: "groups",
      color: "text-secondary",
      bg: "bg-secondary/10",
      border: "group-hover:border-secondary/50",
      skills: ["Program Design", "Curriculum Development", "Staff Training", "Performance Monitoring"]
    },
    {
      title: "Technical Tools",
      icon: "terminal",
      color: "text-primary",
      bg: "bg-primary/10",
      border: "group-hover:border-primary/50",
      skills: ["MS Office Suite", "Excel", "Power BI", "Advanced PM Tools", "CRM Systems"]
    },
    {
      title: "Professional Skills",
      icon: "lightbulb",
      color: "text-secondary",
      bg: "bg-secondary/10",
      border: "group-hover:border-secondary/50",
      skills: ["Leadership", "Problem-Solving", "Communication", "Time Management", "Adaptability"]
    }
  ];

  return (
    <section className="py-16 md:py-32 px-5 md:px-margin-desktop max-w-container-max mx-auto relative" id="skills">
      {/* Background Subtle Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-[500px] bg-primary/5 blur-[120px] rounded-full pointer-events-none"></div>
      
      <div className="flex flex-col items-center mb-12 md:mb-20 text-center relative z-10">
        <span className="font-label-sm text-secondary mb-4 uppercase tracking-[0.3em] md:tracking-[0.4em] px-4 py-1.5 rounded-full border border-secondary/20 bg-secondary/5 text-[10px] md:text-xs">
          Competency Matrix
        </span>
        <h2 className="font-headline-lg text-white text-3xl md:text-5xl tracking-tight">Technological Arsenal</h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-8 relative z-10">
        {competencies.map((comp, idx) => (
          <div key={idx} className={`fade-up stagger-${(idx % 3) + 1} group`}>
            <div className={`h-full glass-panel p-6 md:p-8 rounded-2xl md:rounded-[2rem] border border-white/5 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-black/50 ${comp.border} bg-gradient-to-b from-white/[0.03] to-transparent`}>
              
              <div className="flex items-center gap-4 md:gap-5 mb-5 md:mb-8">
                <div className={`w-11 h-11 md:w-14 md:h-14 rounded-xl md:rounded-2xl flex items-center justify-center ${comp.bg} border border-white/10 group-hover:scale-110 transition-transform duration-500 shrink-0`}>
                  <span className={`material-symbols-outlined text-2xl md:text-3xl ${comp.color}`} style={{ fontVariationSettings: "'FILL' 1" }}>
                    {comp.icon}
                  </span>
                </div>
                <h3 className="font-headline-md text-base md:text-xl text-white tracking-wide">{comp.title}</h3>
              </div>
              
              <div className="flex flex-wrap gap-2">
                {comp.skills.map((skill, sIdx) => (
                  <span 
                    key={sIdx} 
                    className="text-[10px] md:text-[11px] font-label-sm text-on-surface-variant/90 border border-white/10 bg-white/5 hover:bg-white/15 hover:text-white px-3 md:px-4 py-1.5 md:py-2 rounded-full transition-colors cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
