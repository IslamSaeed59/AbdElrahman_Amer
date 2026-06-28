import React, { useState, useEffect, useRef } from 'react';
import useIntersectionObserver from '../../hooks/useIntersectionObserver';

const CountUp = ({ end, suffix = '', duration = 2000 }) => {
  const [count, setCount] = useState(0);
  const [hasStarted, setHasStarted] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasStarted) {
          setHasStarted(true);
        }
      },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [hasStarted]);

  useEffect(() => {
    if (!hasStarted) return;

    let startTime = null;
    const animate = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      // Ease out cubic for smooth deceleration
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * end));
      if (progress < 1) {
        requestAnimationFrame(animate);
      } else {
        setCount(end);
      }
    };
    requestAnimationFrame(animate);
  }, [hasStarted, end, duration]);

  return <span ref={ref}>{count}{suffix}</span>;
};

const Stats = () => {
  useIntersectionObserver();

  return (
    <section className="py-12 md:py-20 border-y border-white/5 bg-surface-container-lowest/50 backdrop-blur-sm">
      <div className="max-w-container-max mx-auto px-5 md:px-margin-desktop relative z-10">
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-6 md:gap-12 text-center">
          <div className="fade-up">
            <div className="text-white font-display-lg text-3xl md:text-4xl mb-1">
              <CountUp end={3} suffix="+" duration={1500} />
            </div>
            <div className="font-label-sm text-on-surface-variant uppercase tracking-widest text-[10px]">Years Exp.</div>
          </div>
          <div className="fade-up stagger-1">
            <div className="text-white font-display-lg text-3xl md:text-4xl mb-1">
              <CountUp end={500} suffix="+" duration={2000} />
            </div>
            <div className="font-label-sm text-on-surface-variant uppercase tracking-widest text-[10px]">Students</div>
          </div>
          <div className="fade-up stagger-2">
            <div className="text-white font-display-lg text-3xl md:text-4xl mb-1">
              <CountUp end={10} suffix="+" duration={1500} />
            </div>
            <div className="font-label-sm text-on-surface-variant uppercase tracking-widest text-[10px]">AI Projects</div>
          </div>
          <div className="fade-up stagger-3">
            <div className="text-white font-display-lg text-3xl md:text-4xl mb-1">
              <CountUp end={1} suffix="" duration={1000} />
            </div>
            <div className="font-label-sm text-on-surface-variant uppercase tracking-widest text-[10px]">Kaggle Bronze</div>
          </div>
          <div className="fade-up stagger-3 col-span-2 sm:col-span-1">
            <div className="text-white font-display-lg text-3xl md:text-4xl mb-1">
              <CountUp end={72} suffix="h" duration={1800} />
            </div>
            <div className="font-label-sm text-on-surface-variant uppercase tracking-widest text-[10px]">Curriculum</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Stats;
