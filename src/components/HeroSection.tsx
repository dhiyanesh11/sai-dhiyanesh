import { motion } from "framer-motion";
import profileImg from "@/assets/profile.jpeg";
import { Github, Linkedin, Mail, Phone, ChevronDown } from "lucide-react";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center section-padding overflow-hidden">
      {/* Background grid */}
      <div className="absolute inset-0 opacity-[0.03]" style={{
        backgroundImage: 'linear-gradient(hsl(var(--foreground)) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--foreground)) 1px, transparent 1px)',
        backgroundSize: '60px 60px'
      }} />
      
      <div className="relative z-10 w-full max-w-6xl mx-auto grid md:grid-cols-[1fr_auto] gap-12 items-center">
        <motion.div className="order-2 md:order-1 text-center md:text-left"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="font-mono text-primary text-sm mb-4 tracking-wider">Hi, my name is</p>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-2">
            Sai Dhiyanesh
          </h1>
          <h2 className="text-3xl md:text-5xl font-bold text-muted-foreground mb-6">
            AI/ML Engineer & Full-Stack Developer.
          </h2>
          <p className="text-secondary-foreground max-w-xl text-lg leading-relaxed mb-8">
            AI/ML engineer & full-stack developer at SRM University, building intelligent systems 
            with deep learning, computer vision, and NLP — and shipping them as production-ready 
            web applications with modern stacks.
          </p>
          <div className="flex items-center gap-4">
            <a href="https://github.com/dhiyanesh11" target="_blank" rel="noopener noreferrer"
              className="p-3 rounded-lg border border-border hover:border-primary hover:text-primary transition-colors duration-300">
              <Github size={20} />
            </a>
            <a href="https://linkedin.com/in/sai-dhiyanesh" target="_blank" rel="noopener noreferrer"
              className="p-3 rounded-lg border border-border hover:border-primary hover:text-primary transition-colors duration-300">
              <Linkedin size={20} />
            </a>
            <a href="mailto:dhiyanesh11.dgl@gmail.com"
              className="p-3 rounded-lg border border-border hover:border-primary hover:text-primary transition-colors duration-300">
              <Mail size={20} />
            </a>
            <a href="tel:+917418874139"
              className="p-3 rounded-lg border border-border hover:border-primary hover:text-primary transition-colors duration-300">
              <Phone size={20} />
            </a>
          </div>
        </motion.div>

        <motion.div className="order-1 md:order-2 flex justify-center mb-8 md:mb-0"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          
        >
          <div className="relative group">
            <div className="absolute -inset-1 rounded-2xl bg-primary/20 blur-xl group-hover:bg-primary/30 transition-colors duration-500" />
            <div className="relative w-48 h-48 md:w-72 md:h-72 rounded-2xl overflow-hidden border-2 border-primary/30">
              <img src={profileImg} alt="Sai Dhiyanesh" className="w-full h-full object-cover object-top" />
              <div className="absolute inset-0 bg-primary/10 mix-blend-multiply" />
            </div>
          </div>
        </motion.div>
      </div>

      <motion.a
        href="#about"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-muted-foreground hover:text-primary transition-colors cursor-pointer"
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
      >
        <ChevronDown size={24} />
      </motion.a>
    </section>
  );
};

export default HeroSection;
