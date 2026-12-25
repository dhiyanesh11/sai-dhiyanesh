import { motion } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";

type Project = {
  title: string;
  description: string;
  tech: string[];
  github?: string;
  link?: string;
  linkLabel?: string;
  featured?: boolean;
};

const projects: Project[] = [
  {
    title: "Ark100k",
    description: "An interactive colony-ship game website set aboard a 100,000-pod ship bound for Kepler-452b. Players can explore the ship in 3D, book a pod, and choose a crew role. Deployed on AWS and Cloudflare, with 6,000+ players.",
    tech: ["Interactive Game", "3D Exploration", "AWS", "Cloudflare", "6,000+ Players"],
    link: "https://ark100k.space",
    linkLabel: "Explore Ark100k",
  },
  {
    title: "Autonomous AI Software Engineer",
    description: "An AI coding agent built to plan engineering tasks, generate and inspect code, debug failures, and coordinate a software delivery workflow.",
    tech: ["Python", "LLMs", "LangChain", "Agentic AI", "Git"],
    github: "https://github.com/dhiyanesh11/autonomous-ai-software-engineer",
    featured: true,
  },
  {
    title: "Domain-Specialized LLM with Hybrid RAG",
    description: "A domain-focused question answering system combining retrieval augmented generation with hybrid search over a specialized knowledge base.",
    tech: ["Python", "LLMs", "RAG", "Hybrid Search"],
    github: "https://github.com/dhiyanesh11/Domain-specialized-LLM-with-hybrid-RAG-",
    featured: true,
  },
  {
    title: "Neural Network Optimization & Benchmarking",
    description: "A config-driven framework for applying model optimizations and comparing accuracy, latency, model size, and memory under a consistent protocol.",
    tech: ["Python", "PyTorch", "Model Optimization", "Benchmarking"],
    github: "https://github.com/dhiyanesh11/Neural-Network-Optimization-Benchmarking-Framework",
    featured: true,
  },
  {
    title: "Intelligent API Traffic Management",
    description: "An API gateway and control plane for request routing, rate limiting, traffic visibility, and adaptive protection, with a local observability stack.",
    tech: ["Python", "FastAPI", "Redis", "PostgreSQL", "Prometheus"],
    github: "https://github.com/dhiyanesh11/Intelligent-API-Traffic-Management-System",
    featured: true,
  },
  {
    title: "AI-Powered Lost & Found",
    description:
      "A full-stack Lost & Found platform with AI-ready matching workflows. Users can report lost items, admins manage found items. Features secure JWT auth, role-based access, and AWS S3 image storage.",
    tech: ["React", "Node.js", "MongoDB", "AWS S3", "JWT", "REST APIs"],
    github: "https://github.com/dhiyanesh11/lost-and-found",
    link: "https://lost-and-found-nu-rust.vercel.app/",
  },
  {
    title: "Lost & Found AI Matching Service",
    description:
      "An AI-enhanced microservice that uses machine learning and natural language processing to match lost item descriptions with found items. Features text similarity models and a recommendation engine.",
    tech: ["Python", "Machine Learning", "NLP", "FastAPI", "scikit-learn"],
    github: "https://github.com/dhiyanesh11/Lost-Found-AI-Matching-Service",
  },
  {
    title: "AI Resume Matcher",
    description: "A resume matching project for comparing candidate profiles with job requirements using machine learning and natural language processing.",
    tech: ["Python", "Machine Learning", "NLP"],
    github: "https://github.com/dhiyanesh11/resume-matcher-ai",
  },
  {
    title: "UniMart — University Marketplace",
    description:
      "Full-stack marketplace for university students with React & Django. Includes secure REST APIs, user authentication, PostgreSQL optimization, and AWS S3 integration.",
    tech: ["React", "Django", "PostgreSQL", "AWS S3"],
    github: "https://github.com/dhiyanesh11/Uni-Mart",
  },
  {
    title: "Age & Gender Detection",
    description:
      "Computer vision model to detect age group and gender using deep learning. Includes dataset preprocessing, CNN training, and real-time camera demo.",
    tech: ["Python", "OpenCV", "TensorFlow", "Keras"],
    github: "https://github.com/dhiyanesh11/age-and-gender",
  },
  {
    title: "Football Analysis",
    description:
      "Data analysis project extracting insights from football data — team performance, scoring patterns, and feature importance through EDA and visualization.",
    tech: ["Python", "pandas", "NumPy", "Matplotlib"],
    github: "https://github.com/dhiyanesh11/football-analysis-model",
  },
];

const ProjectsSection = () => {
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

        <div className="grid gap-6 md:grid-cols-2">
          {projects.map((project, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass-card p-8 hover:border-primary/30 transition-all duration-300 hover:glow-border"
            >
              <div className="flex items-start justify-between gap-4 mb-3">
                <h3 className="text-xl font-bold">{project.title}</h3>
                {project.featured && <span className="shrink-0 font-mono text-[10px] uppercase tracking-wider text-primary">Featured AI</span>}
              </div>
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
              <div className="flex items-center gap-4">
                {project.github && (
                  <a href={project.github} target="_blank" rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-foreground hover:text-primary transition-colors">
                    <Github size={18} /> <span className="text-sm">Source</span>
                  </a>
                )}
                {project.link && (
                  <a href={project.link} target="_blank" rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-foreground hover:text-primary transition-colors">
                    <ExternalLink size={18} /> <span className="text-sm">{project.linkLabel ?? "Live demo"}</span>
                  </a>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
