import { motion, useInView, useMotionValue, useTransform, animate } from 'framer-motion';
import { useEffect, useRef } from 'react';

const FADE_UP_VARIANT = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] }
};

const StatCounter = ({ value, label, suffix = "", delay = 0 }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const count = useMotionValue(0);
  const rounded = useTransform(count, (latest) => Math.round(latest));

  useEffect(() => {
    if (isInView) {
      const controls = animate(count, value, {
        duration: 2,
        delay: delay,
        ease: "easeOut",
      });
      return controls.stop;
    }
  }, [isInView, count, value, delay]);

  return (
    <div ref={ref}>
      <div className="text-5xl font-bold text-white font-headline flex items-baseline">
        <motion.span>{rounded}</motion.span>
        <span className="text-sm font-light text-zinc-500 ml-1">{suffix}</span>
      </div>
      <div className="text-[10px] uppercase tracking-[0.2em] mt-3 font-bold text-zinc-500">
        {label}
      </div>
    </div>
  );
};

const About = () => {

  return (
    <section className="py-24 md:py-48 px-6 md:px-12 max-w-[1400px] mx-auto" id="about">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 lg:gap-32 items-center">
        
        {/* Left Side: Content */}
        <div className="space-y-10">
          <div className="space-y-4">
            <motion.span 
              {...FADE_UP_VARIANT}
              transition={{ ...FADE_UP_VARIANT.transition, delay: 0.1 }}
              className="text-xs font-bold tracking-[0.3em] text-primary/60 uppercase"
            >
              The Philosophy
            </motion.span>
            <motion.h2 
              {...FADE_UP_VARIANT}
              transition={{ ...FADE_UP_VARIANT.transition, delay: 0.2 }}
              className="text-5xl font-bold font-headline text-white tracking-tight leading-tight"
            >
              Engineering as <br/>
              <span className="text-primary italic font-light">Digital Craftsmanship.</span>
            </motion.h2>
          </div>

          <motion.div 
            {...FADE_UP_VARIANT}
            transition={{ ...FADE_UP_VARIANT.transition, delay: 0.3 }}
            className="space-y-6 text-on-surface-variant text-lg leading-relaxed font-light"
          >
            <p>
              I am a Computer Science student dedicated to the craft of building scalable, efficient systems. 
              My focus lies at the intersection of extreme performance and minimalistic architecture.
            </p>
            <p>
              I believe that code is more than just instructions—it's the foundation of modern infrastructure. 
              Every module is a component of a larger machine that must operate with zero friction.
            </p>
          </motion.div>

          {/* Stats Row */}
          <motion.div 
            {...FADE_UP_VARIANT}
            transition={{ ...FADE_UP_VARIANT.transition, delay: 0.4 }}
            className="flex flex-wrap gap-12 md:gap-16 pt-8"
          >
            <StatCounter value={2} suffix="ND" label="Academic Year" delay={0.5} />
            <StatCounter value={12} suffix="+" label="Core Systems" delay={0.7} />
            <div className="flex flex-col">
              <div className="text-5xl font-bold text-white font-headline flex items-baseline">
                A<span className="text-sm font-light text-zinc-500 ml-1">+</span>
              </div>
              <div className="text-[10px] uppercase tracking-[0.2em] mt-3 font-bold text-zinc-500">
                Grade Index
              </div>
            </div>
          </motion.div>
        </div>

        {/* Right Side: Code Card */}
        <motion.div 
          {...FADE_UP_VARIANT}
          transition={{ ...FADE_UP_VARIANT.transition, delay: 0.5 }}
          className="premium-glass p-12 rounded-3xl relative group overflow-hidden border-white/5"
        >
          {/* Subtle Background Glow */}
          <div className="absolute -top-24 -right-24 w-48 h-48 bg-primary/5 blur-[60px] rounded-full pointer-events-none" />
          
          <div className="absolute top-0 right-0 p-4">
            <div className="w-12 h-12 border border-white/10 rounded-full flex items-center justify-center">
              <span className="material-symbols-outlined text-white/20">code</span>
            </div>
          </div>

          <div className="relative z-10 font-mono text-sm space-y-3">
            <p><span className="text-primary/80">class</span> <span className="text-white">RishabhSingh</span> {'{'}</p>
            <p className="pl-4">constructor() {'{'}</p>
            <p className="pl-8 text-on-surface-variant/60 italic">
              this.focus = <span className="text-secondary/80">"Architecture & Scale"</span>;
            </p>
            <p className="pl-8 text-on-surface-variant/60 italic">
              this.status = <span className="text-secondary/80">"Iterating Daily"</span>;
            </p>
            <p className="pl-4">{'}'}</p>
            <p className="pl-4">solve(problem) {'{'}</p>
            <p className="pl-8 text-on-surface-variant/60 italic">
              return industrialLogic(problem);
            </p>
            <p className="pl-4">{'}'}</p>
            <p>{'}'}</p>
          </div>

          {/* Hover Decorative Element */}
          <div className="absolute bottom-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-primary/20 to-transparent transform scale-x-0 group-hover:scale-x-100 transition-transform duration-700" />
        </motion.div>

      </div>
    </section>
  );
};

export default About;
