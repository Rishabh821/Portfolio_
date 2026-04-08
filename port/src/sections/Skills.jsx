import { motion } from 'framer-motion';

const skillCategories = [
  {
    title: "Core Stack",
    icon: "terminal",
    accent: "secondary",
    skills: ["JavaScript / ES6+", "Python 3.x", "Java / Spring"]
  },
  {
    title: "Interface",
    icon: "layers",
    accent: "primary",
    skills: ["React & Next.js", "Tailwind Design", "Motion Architecture"]
  },
  {
    title: "Operations",
    icon: "settings_input_component",
    accent: "tertiary",
    skills: ["Linux / DevOps", "Git Systems", "Cloud Infrastructure"]
  }
];

const Skills = () => {
  const containerVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.21, 0.47, 0.32, 0.98],
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.5 }
    }
  };

  return (
    <section className="py-24 md:py-48 px-6 md:px-12 max-w-[1400px] mx-auto" id="skills">
      <div className="text-center mb-24 md:mb-32 space-y-4">
        <motion.span 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-xs font-bold tracking-[0.4em] text-primary uppercase"
        >
          Infrastructure
        </motion.span>
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-5xl font-bold font-headline text-white tracking-tight"
        >
          The Technical <span className="font-light italic">Arsenal</span>
        </motion.h2>
      </div>

      <motion.div 
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="grid grid-cols-1 md:grid-cols-3 gap-12"
      >
        {skillCategories.map((category) => (
          <motion.div 
            key={category.title}
            variants={itemVariants}
            whileHover={{ scale: 1.02, backgroundColor: "rgba(255,255,255,0.02)" }}
            className="p-10 space-y-8 border-l border-white/5 relative group cursor-default transition-colors duration-500"
          >
            {/* Growing Border Effect */}
            <div 
              className={`absolute -left-[1px] top-0 w-[2px] h-full origin-top transition-transform duration-500 ease-in-out scale-y-0 group-hover:scale-y-100 ${
                category.accent === 'primary' ? 'bg-primary shadow-[0_0_15px_#d2bbff]' : 
                category.accent === 'secondary' ? 'bg-secondary shadow-[0_0_15px_#adc6ff]' : 'bg-tertiary shadow-[0_0_15px_#2fd9f4]'
              }`}
              style={{ willChange: 'transform' }}
            />

            <div className="flex items-center gap-3">
              <span className={`material-symbols-outlined transition-transform duration-500 group-hover:scale-110 ${
                category.accent === 'primary' ? 'text-primary' : 
                category.accent === 'secondary' ? 'text-secondary' : 'text-tertiary'
              }`}>
                {category.icon}
              </span>
              <h3 className="text-sm font-bold tracking-[0.3em] uppercase text-white/40 group-hover:text-white/60 transition-colors">
                {category.title}
              </h3>
            </div>

            <div className="space-y-6">
              {category.skills.map((skill) => (
                <div key={skill} className="flex justify-between items-center group/item text-on-surface-variant hover:text-white transition-colors duration-300">
                  <span className="text-lg font-light leading-none">{skill}</span>
                  <span className={`w-1.5 h-1.5 rounded-full ${
                    category.accent === 'primary' ? 'bg-primary' : 
                    category.accent === 'secondary' ? 'bg-secondary' : 'bg-tertiary'
                  } shadow-[0_0_8px_currentColor] opacity-50 group-hover/item:opacity-100 transition-opacity`} />
                </div>
              ))}
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
};

export default Skills;
