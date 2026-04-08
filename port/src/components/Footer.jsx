const Footer = () => {
  return (
    <footer className="py-24 px-6 md:px-12 border-t border-white/5">
      <div className="max-w-[1600px] mx-auto flex flex-col md:flex-row justify-between items-center gap-12 text-center md:text-left">
        {/* Brand/Identity */}
        <div className="space-y-2">
          <span className="text-xl font-bold text-white font-headline tracking-tighter">
            Rishabh Singh
          </span>
          <p className="text-[10px] tracking-[0.2em] uppercase text-zinc-600">
            Systems Architecture & Performance Optimization
          </p>
        </div>

        {/* Links */}
        <div className="flex gap-8 md:gap-12 text-xs font-bold tracking-widest uppercase text-zinc-500">
          <a className="hover:text-white transition-colors duration-300" href="https://github.com/Rishabh821" target="_blank" rel="noopener noreferrer">GitHub</a>
          <a className="hover:text-white transition-colors duration-300" href="www.linkedin.com/in/rsingh100" target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a className="hover:text-white transition-colors duration-300" href="mailto:r.singh100101@gmail.com">Email</a>
        </div>

        {/* Copyright */}
        <p className="text-[10px] uppercase tracking-widest text-zinc-700">
          © 2024 Rishabh Singh. Available for Collaboration.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
