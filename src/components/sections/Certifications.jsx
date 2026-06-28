import React from 'react';

const Certifications = () => {
  return (
    <section className="py-16 md:py-32 px-5 md:px-margin-desktop max-w-container-max mx-auto" id="certifications">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 md:gap-20">
        <div className="lg:col-span-8">
          <div className="mb-10 md:mb-16">
            <span className="font-label-sm text-secondary uppercase tracking-[0.3em] text-[10px] md:text-xs">Validated Expertise</span>
            <h2 className="font-headline-lg text-white mt-4 text-2xl md:text-4xl">Training Data (Certifications)</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-8">
            <div className="glass-panel p-5 md:p-8 rounded-2xl hover:translate-y-[-8px] transition-all border-white/5">
              <div className="flex justify-between items-start mb-4 md:mb-6">
                <span className="material-symbols-outlined text-primary text-3xl md:text-4xl">verified</span>
                <span className="text-[8px] md:text-[10px] font-label-sm opacity-30 tracking-widest">DEEPLEARNING.AI</span>
              </div>
              <h4 className="font-headline-md text-base md:text-xl text-white">Supervised Machine Learning</h4>
              <p className="text-on-surface-variant font-body-md mt-2 md:mt-3 leading-relaxed text-xs md:text-base">Regression and Classification (DeepLearning.AI & Stanford University)</p>
            </div>
            <div className="glass-panel p-5 md:p-8 rounded-2xl hover:translate-y-[-8px] transition-all border-white/5">
              <div className="flex justify-between items-start mb-4 md:mb-6">
                <span className="material-symbols-outlined text-secondary text-3xl md:text-4xl">language</span>
                <span className="text-[8px] md:text-[10px] font-label-sm opacity-30 tracking-widest">ANALYTICS VIDHYA</span>
              </div>
              <h4 className="font-headline-md text-base md:text-xl text-white">Intro to NLP</h4>
              <p className="text-on-surface-variant font-body-md mt-2 md:mt-3 leading-relaxed text-xs md:text-base">Foundation and core NLP concepts.</p>
            </div>
            <div className="glass-panel p-5 md:p-8 rounded-2xl hover:translate-y-[-8px] transition-all border-white/5">
              <div className="flex justify-between items-start mb-4 md:mb-6">
                <span className="material-symbols-outlined text-primary text-3xl md:text-4xl">code</span>
                <span className="text-[8px] md:text-[10px] font-label-sm opacity-30 tracking-widest">DATACAMP</span>
              </div>
              <h4 className="font-headline-md text-base md:text-xl text-white">Intro & Intermediate Python</h4>
              <p className="text-on-surface-variant font-body-md mt-2 md:mt-3 leading-relaxed text-xs md:text-base">Core programming skills in Python.</p>
            </div>
            <div className="glass-panel p-5 md:p-8 rounded-2xl hover:translate-y-[-8px] transition-all border-white/5">
              <div className="flex justify-between items-start mb-4 md:mb-6">
                <span className="material-symbols-outlined text-secondary text-3xl md:text-4xl">work</span>
                <span className="text-[8px] md:text-[10px] font-label-sm opacity-30 tracking-widest">MENTORNESS</span>
              </div>
              <h4 className="font-headline-md text-base md:text-xl text-white">Machine Learning Internship</h4>
              <p className="text-on-surface-variant font-body-md mt-2 md:mt-3 leading-relaxed text-xs md:text-base">Hands-on application of ML techniques.</p>
            </div>
            <div className="glass-panel p-5 md:p-8 rounded-2xl hover:translate-y-[-8px] transition-all border-white/5">
              <div className="flex justify-between items-start mb-4 md:mb-6">
                <span className="material-symbols-outlined text-primary text-3xl md:text-4xl">visibility</span>
                <span className="text-[8px] md:text-[10px] font-label-sm opacity-30 tracking-widest">WORKSHOPS</span>
              </div>
              <h4 className="font-headline-md text-base md:text-xl text-white">Computer Vision & Transformation</h4>
              <p className="text-on-surface-variant font-body-md mt-2 md:mt-3 leading-relaxed text-xs md:text-base">Digital Transformation & Computer Vision Workshops</p>
            </div>
            <div className="glass-panel p-5 md:p-8 rounded-2xl hover:translate-y-[-8px] transition-all border-white/5">
              <div className="flex justify-between items-start mb-4 md:mb-6">
                <span className="material-symbols-outlined text-secondary text-3xl md:text-4xl">insights</span>
                <span className="text-[8px] md:text-[10px] font-label-sm opacity-30 tracking-widest">ALISON</span>
              </div>
              <h4 className="font-headline-md text-base md:text-xl text-white">Business Intelligence</h4>
              <p className="text-on-surface-variant font-body-md mt-2 md:mt-3 leading-relaxed text-xs md:text-base">Introduction to Business Intelligence</p>
            </div>
            <div className="glass-panel p-5 md:p-8 rounded-2xl hover:translate-y-[-8px] transition-all border-white/5">
              <div className="flex justify-between items-start mb-4 md:mb-6">
                <span className="material-symbols-outlined text-primary text-3xl md:text-4xl">bar_chart</span>
                <span className="text-[8px] md:text-[10px] font-label-sm opacity-30 tracking-widest">ALISON</span>
              </div>
              <h4 className="font-headline-md text-base md:text-xl text-white">Data Analysis with Power BI</h4>
              <p className="text-on-surface-variant font-body-md mt-2 md:mt-3 leading-relaxed text-xs md:text-base">Practical BI implementation and data visualization.</p>
            </div>
            <div className="glass-panel p-5 md:p-8 rounded-2xl hover:translate-y-[-8px] transition-all border-white/5">
              <div className="flex justify-between items-start mb-4 md:mb-6">
                <span className="material-symbols-outlined text-secondary text-3xl md:text-4xl">schedule</span>
                <span className="text-[8px] md:text-[10px] font-label-sm opacity-30 tracking-widest">ALISON</span>
              </div>
              <h4 className="font-headline-md text-base md:text-xl text-white">Time Management & Productivity</h4>
              <p className="text-on-surface-variant font-body-md mt-2 md:mt-3 leading-relaxed text-xs md:text-base">Optimizing professional workflows and efficiency.</p>
            </div>
            <div className="glass-panel p-5 md:p-8 rounded-2xl hover:translate-y-[-8px] transition-all border-white/5 sm:col-span-2">
              <div className="flex justify-between items-start mb-4 md:mb-6">
                <span className="material-symbols-outlined text-primary text-3xl md:text-4xl">task</span>
                <span className="text-[8px] md:text-[10px] font-label-sm opacity-30 tracking-widest">COURSERA</span>
              </div>
              <h4 className="font-headline-md text-base md:text-xl text-white">Project Management Fundamentals</h4>
              <p className="text-on-surface-variant font-body-md mt-2 md:mt-3 leading-relaxed text-xs md:text-base">Core concepts in agile and waterfall project management.</p>
            </div>
          </div>
        </div>
        <div className="lg:col-span-4 space-y-8 md:space-y-12">
          <div>
            <div className="mb-6 md:mb-10">
              <span className="font-label-sm text-primary uppercase tracking-[0.3em] text-[10px] md:text-xs">Distinctions</span>
              <h2 className="font-headline-md text-white mt-4 text-xl md:text-2xl">Honors</h2>
            </div>
            <div className="glass-panel p-6 md:p-10 rounded-2xl relative overflow-hidden group border-white/5">
              <div className="absolute -right-6 -top-6 opacity-5 group-hover:opacity-10 group-hover:scale-110 transition-all duration-700">
                <span className="material-symbols-outlined text-[120px] md:text-[160px] text-yellow-500">military_tech</span>
              </div>
              <div className="relative z-10 text-center">
                <div className="w-20 h-20 md:w-24 md:h-24 bg-yellow-500/10 rounded-full flex items-center justify-center mx-auto mb-4 md:mb-6 border border-yellow-500/30 shadow-[0_0_30px_rgba(234,179,8,0.2)]">
                  <span className="text-4xl md:text-5xl">🥉</span>
                </div>
                <h4 className="font-headline-md text-white text-lg md:text-xl">Kaggle Bronze Medal</h4>
                <p className="text-on-surface-variant mt-2 md:mt-3 text-xs md:text-sm leading-relaxed">CyberAttack Competition (Excellence in Data Analysis & Problem-Solving)</p>
              </div>
            </div>
          </div>
          <div>
            <div className="mb-6 md:mb-8">
              <span className="font-label-sm text-secondary uppercase tracking-[0.3em] text-[10px] md:text-xs">Academic Core</span>
              <h2 className="font-headline-md text-white mt-4 text-xl md:text-2xl">Education</h2>
            </div>
            <div className="glass-panel p-5 md:p-8 rounded-2xl border-white/5">
              <h4 className="font-headline-md text-base md:text-xl text-white">B.Sc. in Artificial Intelligence</h4>
              <p className="text-primary font-medium mt-2 text-sm md:text-base">Egyptian Russian University</p>
            </div>
          </div>
          <div>
            <div className="mb-6 md:mb-8">
              <span className="font-label-sm text-primary uppercase tracking-[0.3em] text-[10px] md:text-xs">Community</span>
              <h2 className="font-headline-md text-white mt-4 text-xl md:text-2xl">Volunteering</h2>
            </div>
            <div className="glass-panel p-5 md:p-8 rounded-2xl border-white/5">
              <ul className="text-on-surface-variant font-body-md leading-relaxed list-disc list-inside text-sm md:text-base">
                <li>ECPC 2022</li>
                <li className="mt-2">ERU Community Coach & Volunteer (2023, 2024)</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Certifications;
