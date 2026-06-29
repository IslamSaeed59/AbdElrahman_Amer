import React from 'react';

const Contact = () => {
  return (
    <section className="py-20 md:py-40 relative bg-[#050505]" id="contact">
      <div className="absolute inset-0 bg-primary/5 -skew-y-2 z-0"></div>
      <div className="relative z-10 max-w-container-max mx-auto px-5 md:px-margin-desktop grid grid-cols-1 lg:grid-cols-2 gap-10 md:gap-20 items-center">
        <div>
          <span className="font-label-sm text-secondary uppercase tracking-[0.3em] md:tracking-[0.4em] text-[10px] md:text-xs">Contact</span>
          <h2 className="font-headline-lg text-white mt-4 md:mt-6 mb-5 md:mb-8 text-3xl md:text-5xl">Initialize Connection</h2>
          <p className="font-body-md md:font-body-lg text-on-surface-variant/90 mb-8 md:mb-10 max-w-md leading-relaxed text-sm md:text-lg">
            Ready to collaborate on visionary AI projects or inquire about research opportunities? Let's sync and build the future of intelligence together.
          </p>
          <div className="space-y-4 md:space-y-6">
            <div className="flex items-center gap-4 md:gap-5 text-on-surface group">
              <div className="w-10 h-10 md:w-12 md:h-12 rounded-full glass-panel flex items-center justify-center group-hover:border-primary transition-colors shrink-0">
                <span className="material-symbols-outlined text-primary text-lg md:text-xl">mail</span>
              </div>
              <span className="text-sm md:text-lg break-all">abduamer08@gmail.com</span>
            </div>
            <div className="flex items-center gap-4 md:gap-5 text-on-surface group">
              <div className="w-10 h-10 md:w-12 md:h-12 rounded-full glass-panel flex items-center justify-center group-hover:border-secondary transition-colors shrink-0">
                <span className="material-symbols-outlined text-secondary text-lg md:text-xl">call</span>
              </div>
              <span className="text-sm md:text-lg">+20 100 981 5295</span>
            </div>
            <div className="flex items-center gap-4 md:gap-5 text-on-surface group">
              <div className="w-10 h-10 md:w-12 md:h-12 rounded-full glass-panel flex items-center justify-center group-hover:border-primary transition-colors shrink-0">
                <span className="material-symbols-outlined text-primary text-lg md:text-xl">public</span>
              </div>
              <span className="text-sm md:text-lg">Cairo, Egypt</span>
            </div>
          </div>
        </div>
        <div className="glass-panel p-6 md:p-14 rounded-2xl md:rounded-[32px] border-white/10 shadow-2xl">
          <form className="space-y-5 md:space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-8">
              <div className="space-y-2 md:space-y-3">
                <label className="font-label-sm opacity-40 ml-1 uppercase text-[10px] tracking-widest">Identity</label>
                <input className="w-full bg-black/30 border-0 border-b border-white/10 focus:ring-0 focus:border-secondary transition-all p-3 md:p-4 text-white placeholder-white/20 text-sm md:text-base" placeholder="Full Name" type="text" />
              </div>
              <div className="space-y-2 md:space-y-3">
                <label className="font-label-sm opacity-40 ml-1 uppercase text-[10px] tracking-widest">Secure Channel</label>
                <input className="w-full bg-black/30 border-0 border-b border-white/10 focus:ring-0 focus:border-secondary transition-all p-3 md:p-4 text-white placeholder-white/20 text-sm md:text-base" placeholder="Email Address" type="email" />
              </div>
            </div>
            <div className="space-y-2 md:space-y-3">
              <label className="font-label-sm opacity-40 ml-1 uppercase text-[10px] tracking-widest">Signal Intent</label>
              <input className="w-full bg-black/30 border-0 border-b border-white/10 focus:ring-0 focus:border-secondary transition-all p-3 md:p-4 text-white placeholder-white/20 text-sm md:text-base" placeholder="Project Type" type="text" />
            </div>
            <div className="space-y-2 md:space-y-3">
              <label className="font-label-sm opacity-40 ml-1 uppercase text-[10px] tracking-widest">Message Payload</label>
              <textarea className="w-full bg-black/30 border-0 border-b border-white/10 focus:ring-0 focus:border-secondary transition-all p-3 md:p-4 text-white resize-none placeholder-white/20 text-sm md:text-base" placeholder="How can we advance the architecture?" rows="4"></textarea>
            </div>
            <button className="w-full py-4 md:py-5 bg-white text-background font-bold rounded-xl md:rounded-2xl shadow-xl hover:bg-on-surface hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-3 text-sm md:text-base">
              Send Transmission
              <span className="material-symbols-outlined text-sm">send</span>
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
