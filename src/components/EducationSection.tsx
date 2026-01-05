import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { GraduationCap, Award, Calendar } from "lucide-react";

const education = [
  {
    degree: "B.Tech in Information Technology",
    institution: "Anurag University",
    years: "2019 – 2023",
    icon: GraduationCap,
  },
  {
    degree: "Intermediate (MPC)",
    institution: "Narayana Jr College",
    years: "2017 – 2019",
    icon: GraduationCap,
  },
  {
    degree: "Secondary Education",
    institution: "St. Xavier's High School",
    years: "2016 – 2017",
    icon: GraduationCap,
  },
];

const certifications = [
  { name: "Data Analyst", issuer: "Hareesh IT Industries", date: "Jun 2025" },
  { name: "Cybersecurity Essentials", issuer: "Cisco", date: "Jul 2022" },
  { name: "Programming Essentials in Python", issuer: "OpenEDG", date: "Nov 2020" },
  { name: "Programming Essentials in C++", issuer: "Cisco", date: "Jan 2020" },
];

export const EducationSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="education" className="section-padding bg-gradient-radial">
      <div className="container-tight">
        <motion.div ref={ref}>
          {/* Section header */}
          <div className="text-center mb-16">
            <motion.span
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ delay: 0.2 }}
              className="text-primary font-mono text-sm tracking-wider uppercase"
            >
              Learning Path
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.3 }}
              className="font-display text-3xl md:text-4xl font-bold mt-3"
            >
              Education &{" "}
              <span className="text-gradient">Certifications</span>
            </motion.h2>
          </div>

          {/* Education cards */}
          <div className="mb-16">
            <motion.h3
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ delay: 0.4 }}
              className="font-display text-xl font-semibold mb-6 flex items-center gap-2"
            >
              <GraduationCap className="h-5 w-5 text-primary" />
              Education
            </motion.h3>
            <div className="grid md:grid-cols-3 gap-6">
              {education.map((edu, index) => (
                <motion.div
                  key={edu.degree}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.5 + index * 0.1 }}
                  className="p-6 rounded-2xl glass hover-lift group"
                >
                  <div className="p-3 rounded-xl bg-primary/10 text-primary w-fit mb-4 group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300">
                    <edu.icon className="h-5 w-5" />
                  </div>
                  <h4 className="font-display font-semibold text-foreground mb-2">
                    {edu.degree}
                  </h4>
                  <p className="text-muted-foreground mb-2">{edu.institution}</p>
                  <div className="flex items-center gap-2 text-sm text-primary">
                    <Calendar className="h-3 w-3" />
                    {edu.years}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Certifications */}
          <div>
            <motion.h3
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ delay: 0.6 }}
              className="font-display text-xl font-semibold mb-6 flex items-center gap-2"
            >
              <Award className="h-5 w-5 text-primary" />
              Certifications
            </motion.h3>
            <div className="flex flex-wrap gap-3">
              {certifications.map((cert, index) => (
                <motion.div
                  key={cert.name}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ delay: 0.7 + index * 0.1 }}
                  whileHover={{ scale: 1.02 }}
                  className="px-4 py-3 rounded-xl glass flex items-center gap-3 hover:bg-primary/5 transition-colors cursor-default"
                >
                  <Award className="h-4 w-4 text-primary flex-shrink-0" />
                  <div>
                    <p className="font-medium text-foreground text-sm">{cert.name}</p>
                    <p className="text-xs text-muted-foreground">
                      {cert.issuer} • {cert.date}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
