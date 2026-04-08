import { motion } from 'framer-motion';
import { experiences } from '../data/experience';

const Experience = () => {
  const container = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.2 } }
  };

  const item = {
    hidden: { opacity: 0, x: -20 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.6 } }
  };

  return (
    <section className="py-24 md:py-48 px-6 md:px-12 max-w-[1400px] mx-auto relative overflow-hidden" id="experience">
      <div className="flex items-center gap-6 mb-24">
        <motion.h2 initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="text-5xl md:text-6xl font-bold font-headline text-white tracking-tight">
          Active <span className="text-secondary italic font-light">History</span>
        </motion.h2>
        <div className="h-[1px] flex-1 bg-white/10 hidden md:block" />
      </div>

      <div className="relative md:pl-20">
        <div className="absolute left-0 md:left-[39px] top-0 bottom-0 w-[2px] bg-white/5 hidden md:block origin-top">
          <motion.div 
            initial={{ scaleY: 0 }} 
            whileInView={{ scaleY: 1 }} 
            viewport={{ once: true }} 
            transition={{ duration: 1.5 }} 
            className="w-full h-full bg-gradient-to-b from-primary via-secondary to-transparent" 
            style={{ willChange: 'transform' }}
          />
        </div>

        <motion.div variants={container} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} className="space-y-16">
          {experiences.map((exp) => (
            <motion.div key={exp.id} variants={item} className="relative group">
              <div className="absolute left-0 md:left-[-45px] top-12 z-20 hidden md:block">
                <motion.div initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ type: "spring", delay: 0.4 }} className={`w-4 h-4 rounded-full border-4 border-black ${exp.accent === 'primary' ? 'bg-primary shadow-[0_0_10px_#d2bbff]' : 'bg-secondary shadow-[0_0_10px_#adc6ff]'}`} />
              </div>

              <motion.div whileHover={{ x: 10 }} className="premium-glass p-8 md:p-12 rounded-3xl flex flex-col md:flex-row gap-8 md:gap-12 items-start premium-card-hover border-white/5 relative z-10 transition-all duration-500 hover:bg-white/[0.02] overflow-hidden">
                <div 
                  className={`absolute left-0 top-0 w-[2px] h-full transition-transform duration-500 ease-out origin-top scale-y-0 group-hover:scale-y-100 ${exp.accent === 'primary' ? 'bg-primary shadow-[0_0_15px_#d2bbff]' : 'bg-secondary shadow-[0_0_15px_#adc6ff]'}`} 
                  style={{ willChange: 'transform' }}
                />
                
                <div className="relative shrink-0">
                  <motion.div animate={{ scale: [1, 1.1, 1], opacity: [0.3, 0.6, 0.3] }} transition={{ duration: 3, repeat: Infinity }} className={`absolute inset-0 blur-xl rounded-full ${exp.accent === 'primary' ? 'bg-primary/20' : 'bg-secondary/20'}`} />
                  <div className="w-16 h-16 rounded-2xl bg-black border border-white/10 flex items-center justify-center relative z-10">
                    <span className={`material-symbols-outlined text-3xl transition-transform group-hover:scale-110 ${exp.accent === 'primary' ? 'text-primary' : 'text-secondary'}`}>{exp.icon}</span>
                  </div>
                </div>
                
                <div className="flex-1">
                  <div className="flex flex-wrap justify-between items-baseline gap-4 mb-6">
                    <h3 className="text-2xl md:text-3xl font-bold font-headline text-white group-hover:text-primary transition-colors">
                      {exp.title} <span className="text-zinc-500 font-light mx-2">/</span> {exp.company}
                    </h3>
                    <span className={`text-[10px] font-bold tracking-widest uppercase px-3 py-1 rounded-full border border-white/5 bg-white/5 ${exp.accent === 'primary' ? 'text-primary' : 'text-secondary'}`}>
                      {exp.period}
                    </span>
                  </div>
                  <p className="text-zinc-500 text-lg leading-relaxed font-light group-hover:text-zinc-400 transition-colors">
                    {exp.description}
                  </p>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Experience;
