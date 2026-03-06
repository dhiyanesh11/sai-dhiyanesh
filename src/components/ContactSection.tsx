import { motion } from "framer-motion";
import { Mail } from "lucide-react";

const ContactSection = () => {
  return (
    <section id="contact" className="section-padding">
      <div className="max-w-2xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="font-mono text-primary text-sm mb-4">05. What's Next?</p>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Get In Touch</h2>
          <p className="text-secondary-foreground leading-relaxed mb-8 max-w-lg mx-auto">
            If you're building interesting things in AI or software and think we should talk, feel free to reach out — I'd be glad to connect.
          </p>
          <a
            href="mailto:dhiyanesh11.dgl@gmail.com"
            className="inline-flex items-center gap-2 px-8 py-4 border border-primary text-primary rounded-lg font-mono text-sm hover:bg-primary/10 transition-colors duration-300"
          >
            <Mail size={16} />
            Let's Connect
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default ContactSection;
