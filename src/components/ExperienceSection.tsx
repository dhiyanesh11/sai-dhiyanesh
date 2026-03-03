import { motion } from "framer-motion";
import { Briefcase } from "lucide-react";

const experiences = [
  {
    title: "Mobile App Development Intern",
    company: "Larsen & Toubro",
    location: "Chennai, India",
    period: "June 2025 – July 2025",
    points: [
      "Developed a cross-platform mobile application using Flutter with focus on UI/UX consistency.",
      "Integrated RESTful APIs and backend services connected to Microsoft SQL Server.",
      "Supported backend debugging and API modifications in .NET Core using C#.",
      "Participated in code reviews and collaborated with cross-functional teams.",
    ],
  },
  {
    title: "Web Development Intern",
    company: "Larsen & Toubro",
    location: "Chennai, India",
    period: "June 2024 – July 2024",
    points: [
      "Developed responsive web applications using Angular with reusable UI components.",
      "Designed and integrated RESTful APIs with Microsoft SQL Server.",
      "Contributed to backend services built with .NET Core and C#.",
      "Optimized SQL queries and indexing strategies, reducing page load time.",
    ],
  },
];

const ExperienceSection = () => {
  return (
    <section id="experience" className="section-padding">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex items-center gap-3 mb-12"
        >
          <span className="font-mono text-primary text-sm">02.</span>
          <h2 className="text-3xl font-bold">Experience</h2>
          <div className="flex-1 h-px bg-border ml-4" />
        </motion.div>

        <div className="space-y-12">
          {experiences.map((exp, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass-card p-6 md:p-8 hover:border-primary/30 transition-colors duration-300"
            >
              <div className="flex items-start gap-4">
                <div className="p-2 rounded-lg bg-primary/10 text-primary mt-1">
                  <Briefcase size={20} />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-semibold">
                    {exp.title} <span className="text-primary">@ {exp.company}</span>
                  </h3>
                  <p className="font-mono text-muted-foreground text-sm mt-1">
                    {exp.period} · {exp.location}
                  </p>
                  <ul className="mt-4 space-y-2">
                    {exp.points.map((point, j) => (
                      <li key={j} className="flex items-start gap-3 text-secondary-foreground">
                        <span className="text-primary mt-1.5 text-xs">▹</span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
