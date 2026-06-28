import React from 'react';

const Footer = () => {
  return (
    <footer className="full-width py-10 md:py-16 bg-surface-container-lowest/80 border-t border-white/5 backdrop-blur-md">
      <div className="flex flex-col md:flex-row justify-between items-center px-5 md:px-margin-desktop gap-6 md:gap-12 max-w-container-max mx-auto">
        <div className="flex flex-col items-center md:items-start">
          <span className="font-headline-md text-2xl text-white mb-2 md:mb-3 tracking-tighter">A<span className="text-primary">A</span></span>
          <p className="font-label-sm text-on-surface-variant/60 text-center md:text-left text-[10px] md:text-xs">© 2024 AbdElrahman Amer. Neural Architecture by AA.</p>
        </div>
        <div className="flex flex-wrap justify-center gap-6 md:gap-10">
          <a className="text-on-surface-variant/80 hover:text-white transition-colors duration-200 font-label-sm uppercase tracking-widest text-[10px]" href="#">GitHub</a>
          <a className="text-on-surface-variant/80 hover:text-white transition-colors duration-200 font-label-sm uppercase tracking-widest text-[10px]" href="#">LinkedIn</a>
          <a className="text-on-surface-variant/80 hover:text-white transition-colors duration-200 font-label-sm uppercase tracking-widest text-[10px]" href="#">Kaggle</a>
          <a className="text-on-surface-variant/80 hover:text-white transition-colors duration-200 font-label-sm uppercase tracking-widest text-[10px]" href="#">Scholar</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
