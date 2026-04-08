import { useState } from 'react';
import { motion } from 'framer-motion';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    // Logic for form submission could be added here (e.g., EmailJS)
    console.log('Form submitted:', formData);
    alert('Request Initialized. We will contact you soon!');
    setFormData({ name: '', email: '', message: '' });
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const fadeInUp = {
    initial: { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] }
  };

  return (
    <section className="py-24 md:py-48 px-6 md:px-12 max-w-[1600px] mx-auto" id="contact">
      <motion.div 
        {...fadeInUp}
        className="premium-glass p-12 md:p-20 rounded-[40px] border-white/5 relative overflow-hidden gpu"
      >
        {/* Background Decorative Glow */}
        <div className="absolute -bottom-20 -right-20 w-96 h-96 bg-primary/10 blur-[120px] rounded-full opacity-50 pointer-events-none"></div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 lg:gap-32 relative z-10">
          {/* Left Column: Info */}
          <div className="space-y-12">
            <div className="space-y-6">
              <span className="text-xs font-bold tracking-[0.4em] text-primary uppercase block">Connect</span>
              <h2 className="text-5xl md:text-7xl font-bold font-headline text-white tracking-tighter leading-tight md:leading-none">
                Let's build <br/>the <span className="text-primary italic font-light">future.</span>
              </h2>
            </div>
            
            <p className="text-zinc-400 text-xl font-light leading-relaxed max-w-md">
              I am currently exploring opportunities in large-scale system design and experimental software development.
            </p>
            
            <div className="space-y-8 pt-8">
              <a 
                className="flex items-center gap-6 text-white/80 hover:text-white transition-all group max-w-fit"
                href="mailto:rishabh.singh@university.edu"
              >
                <div className="w-14 h-14 rounded-full border border-white/10 flex items-center justify-center group-hover:bg-white group-hover:text-black transition-all">
                  <span className="material-symbols-outlined text-xl">mail</span>
                </div>
                <span className="text-lg font-light tracking-wide break-all">rishabh.singh@university.edu</span>
              </a>
              
              <div className="flex gap-4">
                <a 
                  className="w-14 h-14 rounded-full border border-white/10 flex items-center justify-center hover:bg-white hover:text-black transition-all group" 
                  href="#"
                  aria-label="LinkedIn"
                >
                  <span className="material-symbols-outlined text-xl">link</span>
                </a>
                <a 
                  className="w-14 h-14 rounded-full border border-white/10 flex items-center justify-center hover:bg-white hover:text-black transition-all group" 
                  href="#"
                  aria-label="Share"
                >
                  <span className="material-symbols-outlined text-xl">share</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Form */}
          <form onSubmit={handleSubmit} className="space-y-10">
            <div className="space-y-4">
              <label className="text-[10px] font-bold uppercase tracking-[0.3em] text-zinc-600">Identification</label>
              <input 
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="w-full bg-transparent border-0 border-b border-white/10 py-4 focus:ring-0 focus:border-primary transition-all text-white placeholder:text-zinc-700 font-light text-lg outline-none" 
                placeholder="Full Name" 
                type="text"
                required
              />
            </div>
            
            <div className="space-y-4">
              <label className="text-[10px] font-bold uppercase tracking-[0.3em] text-zinc-600">Registry</label>
              <input 
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="w-full bg-transparent border-0 border-b border-white/10 py-4 focus:ring-0 focus:border-primary transition-all text-white placeholder:text-zinc-700 font-light text-lg outline-none" 
                placeholder="Email Address" 
                type="email"
                required
              />
            </div>
            
            <div className="space-y-4">
              <label className="text-[10px] font-bold uppercase tracking-[0.3em] text-zinc-600">Proposal</label>
              <textarea 
                name="message"
                value={formData.message}
                onChange={handleChange}
                className="w-full bg-transparent border-0 border-b border-white/10 py-4 focus:ring-0 focus:border-primary transition-all text-white placeholder:text-zinc-700 font-light text-lg outline-none resize-none" 
                placeholder="Project details or inquiry" 
                rows="4"
                required
              ></textarea>
            </div>
            
            <motion.button 
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full py-6 bg-white text-black rounded-2xl font-bold text-sm tracking-[0.2em] uppercase hover:bg-primary hover:text-white transition-all shadow-xl shadow-black/20" 
              type="submit"
            >
              Initialize Request
            </motion.button>
          </form>
        </div>
      </motion.div>
    </section>
  );
};

export default Contact;
