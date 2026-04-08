import { memo } from 'react';
import { motion } from 'framer-motion';

const ProjectCard = memo(({ project }) => {
  const isFeatured = project.type === 'featured';

  if (isFeatured) {
    return (
      <motion.div 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.3 }}
        className="featured-glow premium-glass rounded-[2rem] p-8 md:p-12 border-white/5 relative overflow-hidden group mb-12 gpu"
      >
        <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-primary/5 to-transparent pointer-events-none" />
        <div className="absolute -bottom-20 -right-20 w-96 h-96 bg-primary/10 blur-[120px] rounded-full opacity-50 pointer-events-none" />
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8 order-2 lg:order-1">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center">
                <span className="material-symbols-outlined text-3xl text-primary">{project.icon}</span>
              </div>
              <span className="text-[10px] font-bold tracking-[0.3em] text-primary/60 uppercase">{project.category}</span>
            </div>

            <div className="space-y-4">
              <h3 className="text-4xl md:text-5xl font-bold font-headline text-white leading-tight">{project.title}</h3>
              <p className="text-on-surface-variant text-lg font-light leading-relaxed max-w-xl">
                {project.description}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <ul className="space-y-3">
                {project.features.slice(0, 2).map((feat, i) => (
                  <li key={i} className="flex items-center gap-3 text-xs text-zinc-300">
                    <span className="material-symbols-outlined text-primary text-sm">check_circle</span>
                    {feat}
                  </li>
                ))}
              </ul>
              <ul className="space-y-3">
                {project.features.slice(2, 4).map((feat, i) => (
                  <li key={i} className="flex items-center gap-3 text-xs text-zinc-300">
                    <span className="material-symbols-outlined text-primary text-sm">check_circle</span>
                    {feat}
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <span key={tag} className="px-3 py-1 bg-white/5 rounded-md text-[9px] font-bold tracking-widest uppercase text-zinc-400 border border-white/5">
                  {tag}
                </span>
              ))}
            </div>

            <div className="flex gap-4 pt-4">
              <a 
                href={project.links.demo} 
                target="_blank" 
                rel="noopener noreferrer"
                className="px-8 py-3 bg-white text-black rounded-xl font-bold text-xs tracking-widest uppercase hover:bg-primary transition-all text-center"
              >
                Live Demo
              </a>
              <a 
                href={project.links.source} 
                target="_blank" 
                rel="noopener noreferrer"
                className="px-8 py-3 border border-white/10 text-white rounded-xl font-bold text-xs tracking-widest uppercase hover:bg-white/5 transition-all text-center"
              >
                View Source
              </a>
            </div>
          </div>

          {/* Dashboard Preview Visual */}
          <div className="relative order-1 lg:order-2">
            <div className="bg-black/60 rounded-2xl border border-white/10 p-4 shadow-2xl backdrop-blur-xl">
              <div className="flex items-center justify-between mb-6 px-2">
                <div className="flex gap-2">
                  <div className="w-2 h-2 rounded-full bg-zinc-800" />
                  <div className="w-2 h-2 rounded-full bg-zinc-800" />
                  <div className="w-2 h-2 rounded-full bg-zinc-800" />
                </div>
                <div className="text-[10px] text-zinc-500 font-mono">fleet_dashboard_v2.log</div>
              </div>

              <div className="grid grid-cols-3 gap-3 mb-4">
                <div className="bg-white/5 p-3 rounded-lg border border-white/5">
                  <div className="text-[8px] text-zinc-500 uppercase mb-1 text-center">Total Fleet</div>
                  <div className="text-xl font-bold text-white text-center">128</div>
                </div>
                <div className="bg-white/5 p-3 rounded-lg border border-white/5">
                  <div className="text-[8px] text-zinc-500 uppercase mb-1 text-center">Active</div>
                  <div className="text-xl font-bold text-secondary text-center">94</div>
                </div>
                <div className="bg-white/5 p-3 rounded-lg border border-white/5">
                  <div className="text-[8px] text-zinc-500 uppercase mb-1 text-center">Uptime</div>
                  <div className="text-xl font-bold text-tertiary text-center">99.9%</div>
                </div>
              </div>

              <div className="h-48 w-full bg-zinc-900/50 rounded-lg border border-white/5 relative overflow-hidden flex items-center justify-center">
                <div className="absolute inset-0 grid-pattern opacity-20" />
                <div className="relative z-10 flex flex-col items-center gap-2">
                  <span className="material-symbols-outlined text-zinc-700 text-4xl">map</span>
                  <span className="text-[10px] text-zinc-600 uppercase tracking-widest">Real-time mapping active</span>
                </div>
                <div className="absolute top-1/4 left-1/3 w-2 h-2 bg-primary rounded-full shadow-[0_0_10px_#d2bbff]" />
                <div className="absolute bottom-1/3 right-1/4 w-2 h-2 bg-secondary rounded-full shadow-[0_0_10px_#adc6ff]" />
              </div>
            </div>

            <motion.div 
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -bottom-6 -right-2 md:-right-6 bg-primary-container p-4 rounded-xl shadow-xl gpu"
              style={{ willChange: 'transform' }}
            >
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-white text-xl">database</span>
                <div className="text-[9px] font-bold text-white uppercase tracking-tighter">Syncing: 24ms</div>
              </div>
            </motion.div>
          </div>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
      className="premium-glass rounded-[2rem] p-10 border-white/5 group relative overflow-hidden gpu hover:bg-white/[0.04] hover:-translate-y-2 transition-all duration-300"
    >
      <div className="flex justify-between items-start mb-10">
        <div className={`w-14 h-14 rounded-2xl border flex items-center justify-center ${
          project.accentColor === 'secondary' ? 'bg-secondary/10 border-secondary/20 text-secondary' : 'bg-tertiary/10 border-tertiary/20 text-tertiary'
        }`}>
          <span className="material-symbols-outlined text-2xl">{project.icon}</span>
        </div>
        <a 
          href={project.links.source}
          target="_blank"
          rel="noopener noreferrer"
          className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-white hover:text-black transition-all"
        >
          <span className="material-symbols-outlined text-lg">code</span>
        </a>
      </div>

      <div className="space-y-4 mb-8">
        <h3 className={`text-2xl font-bold font-headline text-white group-hover:text-${project.accentColor || 'primary'} transition-colors`}>
          {project.title}
        </h3>
        <p className="text-on-surface-variant text-sm font-light leading-relaxed">
          {project.description}
        </p>
      </div>

      <div className="flex flex-wrap gap-2 mb-8">
        {project.tags.map((tag) => (
          <span key={tag} className="text-[9px] font-bold tracking-widest uppercase text-zinc-500 bg-white/5 px-2 py-1 rounded">
            {tag}
          </span>
        ))}
      </div>
      
      {/* Decorative Glow on Hover */}
      <div className={`absolute -bottom-24 -right-24 w-48 h-48 bg-${project.accentColor || 'primary'}/10 blur-[100px] rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none`} />
    </motion.div>
  );
});

export default ProjectCard;
