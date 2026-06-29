import React, { useState, useEffect } from 'react';

const Home = () => {
  const [text, setText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [loopNum, setLoopNum] = useState(0);
  
  const roles = ["AI Engineer", "AI Educator", "NLP Researcher", "Tech Lead", "Deep Learning Specialist"];
  const typeSpeed = 100;

  useEffect(() => {
    let ticker = setTimeout(() => {
      const i = loopNum % roles.length;
      const fullText = roles[i];

      setText(isDeleting ? fullText.substring(0, text.length - 1) : fullText.substring(0, text.length + 1));

      if (!isDeleting && text === fullText) {
        setTimeout(() => setIsDeleting(true), 2000);
      } else if (isDeleting && text === '') {
        setIsDeleting(false);
        setLoopNum(loopNum + 1);
      }
    }, isDeleting ? typeSpeed / 2 : (text === roles[loopNum % roles.length] ? 2000 : (text === '' ? 500 : typeSpeed)));

    return () => clearTimeout(ticker);
  }, [text, isDeleting, loopNum]);

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-[#050505] pt-24 pb-16 md:py-20" id="home">
      <div className="absolute inset-0 z-0">
        <img alt="Hero Background" className="w-full h-full object-cover object-top md:object-center" src="/Hero.png"/>
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/80 md:via-[#050505]/50 to-transparent"></div>
      </div>
      <div className="relative z-10 w-full max-w-container-max mx-auto px-5 md:px-margin-desktop text-center">
        <div className="max-w-4xl mx-auto space-y-5 md:space-y-8">
          <div className="space-y-3 md:space-y-4">
            <div className="flex items-center justify-center gap-3">
              <div className="w-8 md:w-12 h-[1px] bg-primary"></div>
              <span className="font-label-sm text-primary uppercase tracking-[0.3em] md:tracking-[0.4em] text-[10px] md:text-sm">Initialize</span>
              <div className="w-8 md:w-12 h-[1px] bg-primary"></div>
            </div>
            <h1 className="font-headline-lg text-white text-4xl sm:text-5xl md:text-[80px] leading-[1.1] tracking-tighter fade-up">
              <span className="block opacity-90">AbdElrahman</span>
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Amer.</span>
            </h1>
          </div>
          <div className="relative h-8 md:h-12 flex justify-center items-center fade-up stagger-1">
            <span className="font-headline-md text-lg sm:text-2xl md:text-3xl text-secondary typewriter-cursor">
              {text}
            </span>
          </div>
          <p className="font-body-md md:font-body-lg text-on-surface-variant/90 max-w-4xl mx-auto leading-relaxed text-sm md:text-lg fade-up stagger-2">
            Resourceful and adaptable engineer with a robust background in artificial intelligence, programming, and business management. Extensive experience leading projects, training teams, and optimizing business and technical operations.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-3 md:gap-5 pt-4 md:pt-8 fade-up stagger-3">
            <a href="#experience" className="w-full sm:w-auto px-8 md:px-10 py-3.5 md:py-4 bg-white text-background font-bold rounded-xl hover:bg-on-surface transition-all shadow-xl hover:scale-105 active:scale-95 text-sm md:text-base inline-block">
              Explore Experience
            </a>
            <a href="#skills" className="w-full sm:w-auto px-8 md:px-10 py-3.5 md:py-4 bg-surface-container-low text-white font-bold rounded-xl border border-white/10 hover:bg-white/5 transition-all hover:scale-105 active:scale-95 group flex justify-center items-center gap-2 text-sm md:text-base inline-flex">
              <span>View Skills</span>
              <span className="material-symbols-outlined text-sm group-hover:translate-x-1 transition-transform">arrow_forward</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Home;
