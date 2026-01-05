import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Code2, Building2, Briefcase, MapPin } from "lucide-react";

const stats = [
  {
    icon: Code2,
    label: "Tech Stack",
    value: "ReactJS, Django, Python, SQL",
  },
  {
    icon: Building2,
    label: "Domains",
    value: "SaaS Billing, Fintech Lending",
  },
  {
    icon: Briefcase,
    label: "Experience",
    value: "Fullstack Web Developer Intern",
  },
  {
    icon: MapPin,
    label: "Location",
    value: "Hyderabad, India",
  },
];

export const AboutSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="section-padding bg-gradient-radial">
      <div className="container-tight">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="max-w-6xl mx-auto"
        >
          {/* Section header */}
          <div className="text-center mb-16">
            <motion.span
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ delay: 0.2 }}
              className="text-primary font-mono text-sm tracking-wider uppercase"
            >
              About Me
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.3 }}
              className="font-display text-3xl md:text-4xl font-bold mt-3"
            >
              Building the future of{" "}
              <span className="text-gradient">digital experiences</span>
            </motion.h2>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* About text */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.4, duration: 0.6 }}
            >
              <div className="space-y-6">
                <p className="text-lg text-muted-foreground leading-relaxed">
                  I'm a <span className="text-foreground font-medium">highly driven and detail-oriented full stack developer</span> with hands-on experience building scalable web applications using ReactJS, Django, Python, and SQL.
                </p>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Currently working as a <span className="text-primary font-medium">Fullstack Web Developer Intern at WebArclight</span> (remote), where I contribute to SaaS-based billing platforms and fintech lending solutions that serve real users and solve complex business problems.
                </p>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  I thrive on turning ideas into production-ready products with clean code, secure authentication, and seamless user experiences.
                </p>
              </div>
            </motion.div>

            {/* Stats grid */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.5, duration: 0.6 }}
              className="grid grid-cols-1 sm:grid-cols-2 gap-4"
            >
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.6 + index * 0.1 }}
                  className="p-6 rounded-2xl glass hover-lift group"
                >
                  <div className="flex items-start gap-4">
                    <div className="p-3 rounded-xl bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300">
                      <stat.icon className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">{stat.label}</p>
                      <p className="font-medium text-foreground">{stat.value}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
