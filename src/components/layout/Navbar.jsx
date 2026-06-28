import React, { useState, useEffect } from 'react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  // Detect scroll for navbar background opacity
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const smoothScroll = (e, targetId) => {
    e.preventDefault();
    setIsOpen(false);
    const el = document.querySelector(targetId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const navLinks = [
    { label: 'Home', href: '#home' },
    { label: 'Skills', href: '#skills' },
    { label: 'Experience', href: '#experience' },
    { label: 'Certifications', href: '#certifications' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <header className={`fixed w-full top-0 z-50 transition-all duration-500 ${scrolled ? 'bg-background/90 backdrop-blur-xl border-b border-white/5 shadow-lg' : 'bg-transparent'}`}>
      <nav className="flex justify-between items-center w-full px-5 md:px-margin-desktop py-4 md:py-5 max-w-container-max mx-auto">
        {/* Logo */}
        <a
          href="#home"
          onClick={(e) => smoothScroll(e, '#home')}
          className="font-headline-lg text-2xl font-bold text-white tracking-tighter z-50 cursor-pointer"
        >
          A<span className="text-primary">A</span>
        </a>
        
        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-10">
          {navLinks.map(link => (
            <a
              key={link.href}
              className="nav-link text-on-surface-variant/80 font-body-md hover:text-white transition-all duration-300 text-sm"
              href={link.href}
              onClick={(e) => smoothScroll(e, link.href)}
            >
              {link.label}
            </a>
          ))}
        </div>

        <a
          href="#contact"
          onClick={(e) => smoothScroll(e, '#contact')}
          className="hidden md:block px-7 py-2.5 bg-primary hover:bg-primary-container text-white rounded-full font-label-sm transition-all shadow-lg shadow-primary/20 hover:shadow-primary/40 active:scale-95 cursor-pointer"
        >
          Connect
        </a>

        {/* Mobile Menu Toggle */}
        <button 
          className="md:hidden z-50 text-white p-1"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
        >
          <span className="material-symbols-outlined text-2xl">
            {isOpen ? 'close' : 'menu'}
          </span>
        </button>

        {/* Mobile Fullscreen Menu */}
        <div className={`fixed inset-0 bg-background/98 backdrop-blur-2xl z-40 md:hidden flex flex-col items-center justify-center transition-all duration-500 ${isOpen ? 'opacity-100 visible translate-y-0' : 'opacity-0 invisible -translate-y-4'}`}>
          <div className="flex flex-col items-center space-y-7">
            {navLinks.map((link, idx) => (
              <a
                key={link.href}
                className="text-2xl text-white font-headline-md hover:text-primary transition-all duration-300"
                href={link.href}
                onClick={(e) => smoothScroll(e, link.href)}
                style={{ transitionDelay: isOpen ? `${idx * 80}ms` : '0ms' }}
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={(e) => smoothScroll(e, '#contact')}
              className="mt-6 px-10 py-4 bg-primary text-white rounded-full font-bold text-base shadow-lg shadow-primary/30 active:scale-95 transition-all"
            >
              Connect
            </a>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
