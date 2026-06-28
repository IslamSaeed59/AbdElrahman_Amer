import React from 'react';
import useIntersectionObserver from '../../hooks/useIntersectionObserver';

const Experience = () => {
  useIntersectionObserver();

  return (
    <section className="py-16 md:py-32 bg-surface-container-low/30 relative" id="experience">
      <div className="max-w-container-max mx-auto px-5 md:px-margin-desktop">
        <div className="flex flex-col items-center mb-12 md:mb-24">
          <span className="font-label-sm text-primary mb-4 uppercase tracking-[0.3em] md:tracking-[0.4em] text-[10px] md:text-xs">Career Evolution</span>
          <h2 className="font-headline-lg text-white text-3xl md:text-5xl text-center">Professional Experience</h2>
        </div>

        {/* Timeline - mobile: left-aligned, desktop: alternating */}
        <div className="relative mb-16 md:mb-32">
          {/* Timeline line: left on mobile, center on desktop */}
          <div className="absolute left-4 md:left-1/2 md:-translate-x-1/2 top-0 h-full w-[1px] glow-line"></div>
          
          <div className="space-y-10 md:space-y-24">
            {/* Item 1 - Concentrix */}
            <div className="relative flex items-start md:items-center md:justify-between group">
              <div className="absolute left-4 md:left-1/2 -translate-x-1/2 w-3 h-3 md:w-4 md:h-4 bg-primary rounded-full border-2 border-background z-10 shadow-[0_0_20px_rgba(34,211,238,0.4)] group-hover:scale-150 transition-transform top-6 md:top-auto"></div>
              <div className="w-full md:w-[45%] pl-10 md:pl-0 fade-up">
                <div className="glass-panel p-6 md:p-10 rounded-2xl hover:border-primary/50 transition-all">
                  <span className="text-secondary font-label-sm tracking-widest text-[10px] md:text-xs">NOV 2025 - PRESENT</span>
                  <h3 className="font-headline-md text-white mt-2 md:mt-3 mb-1 text-base md:text-2xl">Customer Service Advisor</h3>
                  <p className="text-primary font-medium text-sm md:text-base">Concentrix, Egypt</p>
                </div>
              </div>
              <div className="hidden md:block md:w-[45%]"></div>
            </div>

            {/* Item 2 - Coordinator DECI */}
            <div className="relative flex items-start md:items-center md:flex-row-reverse md:justify-between group">
              <div className="absolute left-4 md:left-1/2 -translate-x-1/2 w-3 h-3 md:w-4 md:h-4 bg-secondary rounded-full border-2 border-background z-10 shadow-[0_0_20px_rgba(34,211,238,0.4)] group-hover:scale-150 transition-transform top-6 md:top-auto"></div>
              <div className="w-full md:w-[45%] pl-10 md:pl-0 fade-up">
                <div className="glass-panel p-6 md:p-10 rounded-2xl hover:border-secondary/50 transition-all">
                  <span className="text-secondary font-label-sm tracking-widest text-[10px] md:text-xs">JAN 2025 - PRESENT</span>
                  <h3 className="font-headline-md text-white mt-2 md:mt-3 mb-1 text-base md:text-2xl">Coordinator & AI-Mentor</h3>
                  <p className="text-primary font-medium mb-3 md:mb-5 text-sm md:text-base">Digital Egypt Cubs Initiative (DECI), Egypt</p>
                  <ul className="text-on-surface-variant font-body-md leading-relaxed list-disc list-inside text-sm md:text-base">
                    <li>Spearheaded coordination and delivery of nationwide AI training initiatives.</li>
                    <li>Oversaw curriculum implementation and contributed to educational advancement.</li>
                    <li>Facilitated seamless program operations and enhanced participant engagement.</li>
                  </ul>
                </div>
              </div>
              <div className="hidden md:block md:w-[45%]"></div>
            </div>

            {/* Item 3 - Instructor DECI */}
            <div className="relative flex items-start md:items-center md:justify-between group">
              <div className="absolute left-4 md:left-1/2 -translate-x-1/2 w-3 h-3 md:w-4 md:h-4 bg-primary rounded-full border-2 border-background z-10 shadow-[0_0_20px_rgba(34,211,238,0.4)] group-hover:scale-150 transition-transform top-6 md:top-auto"></div>
              <div className="w-full md:w-[45%] pl-10 md:pl-0 fade-up">
                <div className="glass-panel p-6 md:p-10 rounded-2xl hover:border-primary/50 transition-all">
                  <span className="text-secondary font-label-sm tracking-widest text-[10px] md:text-xs">JUL 2024 - PRESENT</span>
                  <h3 className="font-headline-md text-white mt-2 md:mt-3 mb-1 text-base md:text-2xl">Instructor & AI-Mentor</h3>
                  <p className="text-primary font-medium mb-3 md:mb-5 text-sm md:text-base">Digital Egypt Cubs Initiative (DECI), Egypt</p>
                  <ul className="text-on-surface-variant font-body-md leading-relaxed list-disc list-inside text-sm md:text-base">
                    <li>Instructed AI scholarship recipients, distilling complex technical concepts.</li>
                    <li>Enhanced and improved curriculum, showcased leadership in team-based environments.</li>
                  </ul>
                </div>
              </div>
              <div className="hidden md:block md:w-[45%]"></div>
            </div>

            {/* Item 4 - AI Trainer Outlier */}
            <div className="relative flex items-start md:items-center md:flex-row-reverse md:justify-between group">
              <div className="absolute left-4 md:left-1/2 -translate-x-1/2 w-3 h-3 md:w-4 md:h-4 bg-secondary rounded-full border-2 border-background z-10 shadow-[0_0_20px_rgba(34,211,238,0.4)] group-hover:scale-150 transition-transform top-6 md:top-auto"></div>
              <div className="w-full md:w-[45%] pl-10 md:pl-0 fade-up">
                <div className="glass-panel p-6 md:p-10 rounded-2xl hover:border-secondary/50 transition-all">
                  <span className="text-secondary font-label-sm tracking-widest text-[10px] md:text-xs">OCT 2024 - MAY 2025</span>
                  <h3 className="font-headline-md text-white mt-2 md:mt-3 mb-1 text-base md:text-2xl">AI Trainer</h3>
                  <p className="text-primary font-medium mb-3 md:mb-5 text-sm md:text-base">Outlier (Remote)</p>
                  <ul className="text-on-surface-variant font-body-md leading-relaxed list-disc list-inside text-sm md:text-base">
                    <li>Optimized the performance of advanced AI models using AWS cloud solutions.</li>
                    <li>Applied analytical and programming skills to solve real-world business challenges.</li>
                  </ul>
                </div>
              </div>
              <div className="hidden md:block md:w-[45%]"></div>
            </div>

            {/* Item 5 - Research Assistant ERU */}
            <div className="relative flex items-start md:items-center md:justify-between group">
              <div className="absolute left-4 md:left-1/2 -translate-x-1/2 w-3 h-3 md:w-4 md:h-4 bg-primary rounded-full border-2 border-background z-10 shadow-[0_0_20px_rgba(34,211,238,0.4)] group-hover:scale-150 transition-transform top-6 md:top-auto"></div>
              <div className="w-full md:w-[45%] pl-10 md:pl-0 fade-up">
                <div className="glass-panel p-6 md:p-10 rounded-2xl hover:border-primary/50 transition-all">
                  <span className="text-secondary font-label-sm tracking-widest text-[10px] md:text-xs">JAN 2023 - JUN 2023</span>
                  <h3 className="font-headline-md text-white mt-2 md:mt-3 mb-1 text-base md:text-2xl">Research Assistant & Technical Writer</h3>
                  <p className="text-primary font-medium mb-3 md:mb-5 text-sm md:text-base">Egyptian Russian University</p>
                  <ul className="text-on-surface-variant font-body-md leading-relaxed list-disc list-inside text-sm md:text-base">
                    <li>Conducted original research on emotion analysis using NLP.</li>
                    <li>Authored technical documentation for academic and business stakeholders.</li>
                  </ul>
                </div>
              </div>
              <div className="hidden md:block md:w-[45%]"></div>
            </div>
          </div>
        </div>

        {/* Internships Section */}
        <div className="flex flex-col items-center mb-12 md:mb-24">
          <span className="font-label-sm text-secondary mb-4 uppercase tracking-[0.3em] md:tracking-[0.4em] text-[10px] md:text-xs">Development</span>
          <h2 className="font-headline-lg text-white text-3xl md:text-5xl text-center">Internships & Workshops</h2>
        </div>
        <div className="relative">
          <div className="absolute left-4 md:left-1/2 md:-translate-x-1/2 top-0 h-full w-[1px] glow-line"></div>
          <div className="space-y-10 md:space-y-24">
            {/* ITI */}
            <div className="relative flex items-start md:items-center md:justify-between group">
              <div className="absolute left-4 md:left-1/2 -translate-x-1/2 w-3 h-3 md:w-4 md:h-4 bg-primary rounded-full border-2 border-background z-10 shadow-[0_0_20px_rgba(34,211,238,0.4)] group-hover:scale-150 transition-transform top-6 md:top-auto"></div>
              <div className="w-full md:w-[45%] pl-10 md:pl-0 fade-up">
                <div className="glass-panel p-6 md:p-10 rounded-2xl hover:border-primary/50 transition-all">
                  <span className="text-secondary font-label-sm tracking-widest text-[10px] md:text-xs">SEP 2023 - OCT 2023</span>
                  <h3 className="font-headline-md text-white mt-2 md:mt-3 mb-1 text-base md:text-2xl">AI Internship Trainer</h3>
                  <p className="text-primary font-medium mb-3 md:mb-5 text-sm md:text-base">ITI (Information Technology Institute)</p>
                  <ul className="text-on-surface-variant font-body-md leading-relaxed list-disc list-inside text-sm md:text-base">
                    <li>Delivered a comprehensive 72-hour AI and Machine Learning curriculum.</li>
                    <li>Guided hands-on projects to develop core programming skills among trainees.</li>
                  </ul>
                </div>
              </div>
              <div className="hidden md:block md:w-[45%]"></div>
            </div>
            
            {/* Mentorness */}
            <div className="relative flex items-start md:items-center md:flex-row-reverse md:justify-between group">
              <div className="absolute left-4 md:left-1/2 -translate-x-1/2 w-3 h-3 md:w-4 md:h-4 bg-secondary rounded-full border-2 border-background z-10 shadow-[0_0_20px_rgba(34,211,238,0.4)] group-hover:scale-150 transition-transform top-6 md:top-auto"></div>
              <div className="w-full md:w-[45%] pl-10 md:pl-0 fade-up">
                <div className="glass-panel p-6 md:p-10 rounded-2xl hover:border-secondary/50 transition-all">
                  <span className="text-secondary font-label-sm tracking-widest text-[10px] md:text-xs">APR 2024 - MAY 2024</span>
                  <h3 className="font-headline-md text-white mt-2 md:mt-3 mb-1 text-base md:text-2xl">AI Internship Trainer</h3>
                  <p className="text-primary font-medium mb-3 md:mb-5 text-sm md:text-base">Mentorness (Remote)</p>
                  <ul className="text-on-surface-variant font-body-md leading-relaxed list-disc list-inside text-sm md:text-base">
                    <li>Led data science projects focused on customer churn prediction and event analytics.</li>
                    <li>Mentored trainees in the application of statistical and machine learning techniques.</li>
                  </ul>
                </div>
              </div>
              <div className="hidden md:block md:w-[45%]"></div>
            </div>

            {/* SYNC */}
            <div className="relative flex items-start md:items-center md:justify-between group">
              <div className="absolute left-4 md:left-1/2 -translate-x-1/2 w-3 h-3 md:w-4 md:h-4 bg-primary rounded-full border-2 border-background z-10 shadow-[0_0_20px_rgba(34,211,238,0.4)] group-hover:scale-150 transition-transform top-6 md:top-auto"></div>
              <div className="w-full md:w-[45%] pl-10 md:pl-0 fade-up">
                <div className="glass-panel p-6 md:p-10 rounded-2xl hover:border-primary/50 transition-all">
                  <span className="text-secondary font-label-sm tracking-widest text-[10px] md:text-xs">APR 2024 - MAY 2024</span>
                  <h3 className="font-headline-md text-white mt-2 md:mt-3 mb-1 text-base md:text-2xl">AI Internship Trainer</h3>
                  <p className="text-primary font-medium mb-3 md:mb-5 text-sm md:text-base">SYNC (Remote)</p>
                  <ul className="text-on-surface-variant font-body-md leading-relaxed list-disc list-inside text-sm md:text-base">
                    <li>Built deep learning models for automated plant disease detection.</li>
                    <li>Developed handwritten digit recognition models using Python and TensorFlow.</li>
                  </ul>
                </div>
              </div>
              <div className="hidden md:block md:w-[45%]"></div>
            </div>

            {/* AITB */}
            <div className="relative flex items-start md:items-center md:flex-row-reverse md:justify-between group">
              <div className="absolute left-4 md:left-1/2 -translate-x-1/2 w-3 h-3 md:w-4 md:h-4 bg-secondary rounded-full border-2 border-background z-10 shadow-[0_0_20px_rgba(34,211,238,0.4)] group-hover:scale-150 transition-transform top-6 md:top-auto"></div>
              <div className="w-full md:w-[45%] pl-10 md:pl-0 fade-up">
                <div className="glass-panel p-6 md:p-10 rounded-2xl hover:border-secondary/50 transition-all">
                  <span className="text-secondary font-label-sm tracking-widest text-[10px] md:text-xs">APR 2024 - MAY 2024</span>
                  <h3 className="font-headline-md text-white mt-2 md:mt-3 mb-1 text-base md:text-2xl">Internship Trainer</h3>
                  <p className="text-primary font-medium mb-3 md:mb-5 text-sm md:text-base">AITB (Egypt)</p>
                  <ul className="text-on-surface-variant font-body-md leading-relaxed list-disc list-inside text-sm md:text-base">
                    <li>Attended and contributed to workshops on digital transformation and process innovation.</li>
                  </ul>
                </div>
              </div>
              <div className="hidden md:block md:w-[45%]"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
