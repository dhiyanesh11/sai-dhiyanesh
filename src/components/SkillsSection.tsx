import { motion } from "framer-motion";

const skillCategories = [
  {
    title: "AI / ML",
    skills: ["TensorFlow", "Keras", "OpenCV", "NLP", "Deep Learning"],
  },
  {
    title: "Data Science",
    skills: ["Python", "pandas", "NumPy", "Matplotlib", "Seaborn"],
  },
  {
    title: "Frontend",
    skills: ["React", "Angular", "Flutter", "Tailwind CSS"],
  },
  {
    title: "Backend",
    skills: ["Node.js", "Express", "Django", ".NET Core"],
  },
  {
    title: "Databases",
    skills: ["MongoDB", "PostgreSQL", "MS SQL Server"],
  },
  {
    title: "Cloud & DevOps",
    skills: ["AWS S3", "Git", "REST APIs", "JWT Auth"],
  },
];

const SkillsSection = () => {
  return (
    <section id="skills" className="section-padding">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex items-center gap-3 mb-12"
        >
          <span className="font-mono text-primary text-sm">04.</span>
          <h2 className="text-3xl font-bold">Skills & Tools</h2>
          <div className="flex-1 h-px bg-border ml-4" />
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {skillCategories.map((cat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="glass-card p-5"
            >
              <h3 className="font-mono text-primary text-sm mb-3">{cat.title}</h3>
              <ul className="space-y-1.5">
                {cat.skills.map((skill) => (
                  <li key={skill} className="flex items-center gap-2 text-secondary-foreground text-sm">
                    <span className="text-primary text-xs">▹</span>
                    {skill}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
