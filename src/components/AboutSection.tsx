import { motion } from "framer-motion";
import { GraduationCap, Award } from "lucide-react";

const AboutSection = () => {
  return (
    <section id="about" className="section-padding">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex items-center gap-3 mb-12"
        >
          <span className="font-mono text-primary text-sm">01.</span>
          <h2 className="text-3xl font-bold">About Me</h2>
          <div className="flex-1 h-px bg-border ml-4" />
        </motion.div>

        <div className="grid md:grid-cols-[3fr_2fr] gap-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-4 text-secondary-foreground leading-relaxed"
          >
            <p>
              I'm an <span className="text-foreground font-medium">AI/ML engineer</span> and CS undergraduate at <span className="text-foreground font-medium">SRM University, Chennai</span> (CGPA: 7.9/10), 
              with deep experience in deep learning, computer vision, and building intelligent systems.
            </p>
            <p>
              I also bring strong full-stack chops — having interned twice at <span className="text-foreground font-medium">Larsen & Toubro</span>, 
              working with Angular, Flutter, .NET Core, and SQL Server to ship enterprise-grade features.
            </p>
            <p>
              I love bridging the gap between <span className="text-foreground font-medium">AI/ML and production software</span> — building 
              models and deploying them as real, usable applications.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15 }}
            className="space-y-4"
          >
            <div className="glass-card p-5">
              <div className="flex items-center gap-3 mb-3">
                <GraduationCap size={18} className="text-primary" />
                <h3 className="font-semibold text-sm">Education</h3>
              </div>
              <p className="text-sm text-foreground">B.Tech CSE — SRM University</p>
              <p className="text-xs text-muted-foreground font-mono mt-1">2023 – 2027 · CGPA: 7.9</p>
            </div>
            <div className="glass-card p-5">
              <div className="flex items-center gap-3 mb-3">
                <Award size={18} className="text-primary" />
                <h3 className="font-semibold text-sm">Certifications</h3>
              </div>
              <ul className="space-y-2 text-sm text-secondary-foreground">
                <li>Stanford ML — 100% Grade</li>
                <li>NPTEL — Database Systems</li>
                <li>IBM — Web Dev Fundamentals</li>
                <li>LeetCode — 100+ Problems</li>
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
