import { motion } from "framer-motion";
import { ExternalLink, Github, Folder } from "lucide-react";

const projects = [
  {
    title: "AI-Powered Lost & Found",
    description:
      "A full-stack Lost & Found platform with AI-ready matching workflows. Users can report lost items, admins manage found items. Features secure JWT auth, role-based access, and AWS S3 image storage.",
    tech: ["React", "Node.js", "MongoDB", "AWS S3", "JWT"],
    github: "https://github.com/dhiyanesh11",
    featured: true,
  },
  {
    title: "University Marketplace",
    description:
      "Full-stack marketplace for university students with React & Django. Includes secure REST APIs, user authentication, PostgreSQL optimization, and AWS S3 integration.",
    tech: ["React", "Django", "PostgreSQL", "AWS S3"],
    github: "https://github.com/dhiyanesh11",
    featured: true,
  },
  {
    title: "Age & Gender Detection",
    description:
      "Computer vision model to detect age group and gender using deep learning. Includes dataset preprocessing, CNN training, and real-time camera demo.",
    tech: ["Python", "OpenCV", "TensorFlow", "Keras"],
    github: "https://github.com/dhiyanesh11",
    featured: false,
  },
  {
    title: "Football Analysis",
    description:
      "Data analysis project extracting insights from football data — team performance, scoring patterns, and feature importance through EDA and visualization.",
    tech: ["Python", "pandas", "NumPy", "Matplotlib"],
    github: "https://github.com/dhiyanesh11",
    featured: false,
  },
];

const ProjectsSection = () => {
  const featured = projects.filter((p) => p.featured);
  const other = projects.filter((p) => !p.featured);

  return (
    <section id="projects" className="section-padding">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex items-center gap-3 mb-12"
        >
          <span className="font-mono text-primary text-sm">03.</span>
          <h2 className="text-3xl font-bold">Projects</h2>
          <div className="flex-1 h-px bg-border ml-4" />
        </motion.div>

        {/* Featured */}
        <div className="space-y-16 mb-16">
          {featured.map((project, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="glass-card p-8 hover:border-primary/30 transition-all duration-300 hover:glow-border"
            >
              <p className="font-mono text-primary text-sm mb-2">Featured Project</p>
              <h3 className="text-2xl font-bold mb-3">{project.title}</h3>
              <p className="text-secondary-foreground leading-relaxed mb-6">
                {project.description}
              </p>
              <div className="flex flex-wrap gap-2 mb-4">
                {project.tech.map((t) => (
                  <span key={t} className="font-mono text-xs px-3 py-1 rounded-full bg-primary/10 text-primary">
                    {t}
                  </span>
                ))}
              </div>
              <a href={project.github} target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-foreground hover:text-primary transition-colors">
                <Github size={18} />
              </a>
            </motion.div>
          ))}
        </div>

        {/* Other */}
        <h3 className="text-center text-xl font-semibold mb-8">Other Noteworthy Projects</h3>
        <div className="grid md:grid-cols-2 gap-4">
          {other.map((project, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass-card p-6 hover:border-primary/30 hover:-translate-y-1 transition-all duration-300 group"
            >
              <div className="flex justify-between items-start mb-4">
                <Folder size={32} className="text-primary" />
                <a href={project.github} target="_blank" rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-primary transition-colors">
                  <Github size={18} />
                </a>
              </div>
              <h4 className="text-lg font-semibold mb-2 group-hover:text-primary transition-colors">
                {project.title}
              </h4>
              <p className="text-secondary-foreground text-sm leading-relaxed mb-4">
                {project.description}
              </p>
              <div className="flex flex-wrap gap-2">
                {project.tech.map((t) => (
                  <span key={t} className="font-mono text-xs text-muted-foreground">{t}</span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
