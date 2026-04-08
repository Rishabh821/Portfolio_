import { motion } from 'framer-motion';

const Hero = () => {
  const fadeInUp = (delay = 0) => ({
    initial: { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: {
      duration: 0.4,
      delay: delay,
      ease: [0.22, 1, 0.36, 1]
    }
  });

  return (
    <>
      <section id="home" className="min-h-screen flex items-center px-6 md:px-12 max-w-[1600px] mx-auto relative z-10 pt-20">
        {/* Abstract Background Glows */}
        <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[300px] md:w-[500px] h-[300px] md:h-[500px] bg-primary/10 blur-[80px] md:blur-[120px] rounded-full pointer-events-none -z-10" />
        <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-[300px] md:w-[500px] h-[300px] md:h-[500px] bg-secondary/10 blur-[80px] md:blur-[120px] rounded-full pointer-events-none -z-10" />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center w-full">
          {/* Content Left */}
          <div className="space-y-10">
            <div className="space-y-6">
              <motion.div 
                {...fadeInUp(0.2)}
                className="flex items-center gap-3"
              >
                <div className="h-[1px] w-8 bg-primary/50" />
                <span className="text-[10px] font-bold tracking-[0.4em] text-tertiary uppercase font-label">
                  Engineering Portfolio 2024
                </span>
              </motion.div>

              <motion.h1 
                {...fadeInUp(0.4)}
                className="text-6xl md:text-7xl lg:text-8xl font-bold font-headline tracking-tighter leading-[0.95] text-white"
              >
                Building Real-World <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Systems</span>, Not Just Interfaces
              </motion.h1>
            </div>

            <motion.div 
              {...fadeInUp(0.6)}
              className="space-y-6"
            >
              <p className="text-xl md:text-2xl text-on-surface-variant max-w-xl font-light leading-relaxed">
                Computer Science student focused on <span className="text-white font-medium">scalable applications</span>, problem-solving, and continuous learning.
              </p>
              <p className="text-sm text-zinc-500 font-medium tracking-wide uppercase border-l-2 border-primary/20 pl-4">
                Currently exploring backend systems, data structures, and production-level thinking.
              </p>
            </motion.div>

            <motion.div 
              {...fadeInUp(0.8)}
              className="flex flex-wrap gap-6 items-center"
            >
              <a 
                href="#projects"
                className="relative group px-10 py-5 overflow-hidden rounded-xl bg-gradient-to-r from-primary-container to-secondary transition-all hover:shadow-[0_0_30px_-5px_rgba(124,58,237,0.5)]"
              >
                <span className="relative z-10 text-white font-bold text-sm tracking-widest uppercase flex items-center gap-2">
                  View Projects
                  <span className="material-symbols-outlined text-lg">east</span>
                </span>
              </a>
              <a 
                href="#contact"
                className="px-10 py-5 rounded-xl border border-white/10 hover:border-white/30 text-white font-bold text-sm tracking-widest uppercase transition-all hover:shadow-[0_0_20px_rgba(255,255,255,0.05)] bg-white/5"
              >
                Contact Me
              </a>
            </motion.div>
          </div>

          {/* Featured Card Right */}
          <motion.div 
            {...fadeInUp(1.0)}
            className="relative hidden lg:block gpu"
          >
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              style={{ willChange: 'transform' }}
            >
              <div className="premium-glass p-8 rounded-[2rem] border-white/10 shadow-2xl relative overflow-hidden">
                <div className="absolute top-0 right-0 p-6 flex gap-2">
                  <div className="w-2 h-2 rounded-full bg-red-500/50" />
                  <div className="w-2 h-2 rounded-full bg-yellow-500/50" />
                  <div className="w-2 h-2 rounded-full bg-green-500/50" />
                </div>

                <div className="flex items-center gap-4 mb-8">
                  <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center border border-primary/20">
                    <span className="material-symbols-outlined text-primary">directions_bus</span>
                  </div>
                  <div>
                    <h3 className="text-lg font-bold font-headline text-white">Bus Tracking System</h3>
                    <p className="text-[10px] text-zinc-500 uppercase tracking-widest">Active Node: v2.4.0-prod</p>
                  </div>
                </div>

                <div className="space-y-6">
                  <div className="bg-black/40 rounded-xl p-4 border border-white/5 space-y-3">
                    <div className="flex justify-between items-center text-[10px] font-bold uppercase tracking-wider">
                      <span className="text-zinc-500">Live Telemetry</span>
                      <span className="text-green-400 flex items-center gap-1">
                        <span className="w-1 h-1 rounded-full bg-green-400 animate-pulse" /> Synchronized
                      </span>
                    </div>
                    <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                      <div className="h-full bg-primary w-[75%] rounded-full shadow-[0_0_10px_#7c3aed]" />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-white/5 p-4 rounded-xl border border-white/5">
                      <div className="text-[10px] text-zinc-500 uppercase mb-1">Route Alpha</div>
                      <div className="text-lg font-bold text-white">12.4s <span className="text-[10px] font-light text-zinc-600 ml-1">Lat</span></div>
                    </div>
                    <div className="bg-white/5 p-4 rounded-xl border border-white/5">
                      <div className="text-[10px] text-zinc-500 uppercase mb-1">Active Units</div>
                      <div className="text-lg font-bold text-secondary">42</div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>
      <div className="thin-separator" />
    </>
  );
};

export default Hero;
