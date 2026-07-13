import { motion } from "framer-motion";
import { GraduationCap, Award, Code2, ExternalLink, Github } from "lucide-react";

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

            {/* LeetCode Stats */}
            <a
              href="https://leetcode.com/u/dhiyanesh11/"
              target="_blank"
              rel="noopener noreferrer"
              className="glass-card p-5 block hover:border-primary/30 transition-colors duration-300 group"
            >
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3">
                  <Code2 size={18} className="text-primary" />
                  <h3 className="font-semibold text-sm">LeetCode</h3>
                </div>
                <ExternalLink size={14} className="text-muted-foreground group-hover:text-primary transition-colors" />
              </div>
              <div className="grid grid-cols-3 gap-3 text-center">
                <div>
                  <p className="text-xl font-bold text-foreground">143</p>
                  <p className="text-xs text-muted-foreground">Solved</p>
                </div>
                <div>
                  <p className="text-xl font-bold text-foreground">465</p>
                  <p className="text-xs text-muted-foreground">Submissions</p>
                </div>
                <div>
                  <p className="text-xl font-bold text-foreground">21</p>
                  <p className="text-xs text-muted-foreground">Max Streak</p>
                </div>
              </div>
              <div className="flex gap-2 mt-3 justify-center">
                <span className="text-xs px-2 py-0.5 rounded-full bg-green-500/10 text-green-400">Easy 64</span>
                <span className="text-xs px-2 py-0.5 rounded-full bg-yellow-500/10 text-yellow-400">Med 63</span>
                <span className="text-xs px-2 py-0.5 rounded-full bg-red-500/10 text-red-400">Hard 16</span>
              </div>
            </a>

            {/* GitHub Stats */}
            <a
              href="https://github.com/dhiyanesh11"
              target="_blank"
              rel="noopener noreferrer"
              className="glass-card p-5 block hover:border-primary/30 transition-colors duration-300 group"
            >
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3">
                  <Github size={18} className="text-primary" />
                  <h3 className="font-semibold text-sm">GitHub</h3>
                </div>
                <ExternalLink size={14} className="text-muted-foreground group-hover:text-primary transition-colors" />
              </div>
              <div className="grid grid-cols-3 gap-3 text-center">
                <div>
                  <p className="text-xl font-bold text-foreground">12</p>
                  <p className="text-xs text-muted-foreground">Repositories</p>
                </div>
                <div>
                  <p className="text-xl font-bold text-foreground">2</p>
                  <p className="text-xs text-muted-foreground">Followers</p>
                </div>
                <div>
                  <p className="text-xl font-bold text-foreground">0</p>
                  <p className="text-xs text-muted-foreground">Following</p>
                </div>
              </div>
            </a>

            <div className="glass-card p-5">
              <div className="flex items-center gap-3 mb-3">
                <Award size={18} className="text-primary" />
                <h3 className="font-semibold text-sm">Certifications</h3>
              </div>
              <ul className="space-y-2 text-sm text-secondary-foreground">
                <li>
                  <a href="https://coursera.org/verify/DW0VUA4R0L12" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">
                    DeepLearning.AI & Stanford — Supervised ML
                  </a>
                </li>
                <li>NPTEL — Database Systems</li>
                <li>
                  <a href="https://www.credly.com/badges/22ffdf92-b06a-493f-b4e2-fb64c42c3a8b" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">
                    IBM — Web Dev Fundamentals
                  </a>
                </li>
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
