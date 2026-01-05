import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";

const skillCategories = [
  {
    title: "Frontend",
    skills: [
      { name: "HTML5", tooltip: "Semantic markup for accessible web applications" },
      { name: "CSS3", tooltip: "Modern styling with Flexbox, Grid, and animations" },
      { name: "JavaScript", tooltip: "ES6+, async/await, DOM manipulation" },
      { name: "ReactJS", tooltip: "Component-based UI with hooks and state management" },
    ],
  },
  {
    title: "Backend",
    skills: [
      { name: "Python", tooltip: "Core language for Django and data processing" },
      { name: "Django", tooltip: "Built RBAC and authentication for SaaS platforms" },
      { name: "PHP", tooltip: "Server-side scripting for web applications" },
      { name: "REST APIs", tooltip: "Designed and consumed RESTful services" },
    ],
  },
  {
    title: "Databases",
    skills: [
      { name: "MySQL", tooltip: "Relational database for fintech applications" },
      { name: "PostgreSQL", tooltip: "Advanced queries and schema design for SaaS" },
    ],
  },
  {
    title: "Tools & Others",
    skills: [
      { name: "Git", tooltip: "Version control with branching strategies" },
      { name: "VS Code", tooltip: "Primary development environment" },
      { name: "JWT Auth", tooltip: "Secure token-based authentication" },
    ],
  },
  {
    title: "Networking & OS",
    skills: [
      { name: "Windows Networking", tooltip: "Enterprise network configuration" },
      { name: "TCP/IP", tooltip: "Network protocol fundamentals" },
      { name: "DNS", tooltip: "Domain name resolution management" },
      { name: "DHCP", tooltip: "Dynamic IP address allocation" },
    ],
  },
  {
    title: "Cloud & Security",
    skills: [
      { name: "Microsoft Azure", tooltip: "Basic cloud services deployment" },
      { name: "Firewall", tooltip: "Network security configuration" },
      { name: "Cybersecurity", tooltip: "Security best practices and essentials" },
    ],
  },
  {
    title: "Data & Analytics",
    skills: [
      { name: "Power BI", tooltip: "Interactive dashboards and reports" },
      { name: "DAX", tooltip: "Data Analysis Expressions for BI" },
      { name: "SQL", tooltip: "Complex queries and data analysis" },
      { name: "MS Excel", tooltip: "Advanced data manipulation and analysis" },
    ],
  },
];

const SkillChip = ({ skill }: { skill: { name: string; tooltip: string } }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div className="relative">
      <motion.div
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        whileHover={{ scale: 1.05, y: -2 }}
        className="px-4 py-2 rounded-full glass cursor-pointer transition-all duration-300 hover:bg-primary/10 hover:border-primary/50"
      >
        <span className="text-sm font-medium text-foreground">{skill.name}</span>
      </motion.div>
      
      {/* Tooltip */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: isHovered ? 1 : 0, y: isHovered ? 0 : 10 }}
        className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-3 py-2 bg-card border border-border rounded-lg shadow-xl z-20 w-48 pointer-events-none"
      >
        <p className="text-xs text-muted-foreground text-center">{skill.tooltip}</p>
        <div className="absolute top-full left-1/2 -translate-x-1/2 -mt-1 w-2 h-2 bg-card border-r border-b border-border rotate-45" />
      </motion.div>
    </div>
  );
};

export const SkillsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="skills" className="section-padding">
      <div className="container-tight">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          {/* Section header */}
          <div className="text-center mb-16">
            <motion.span
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ delay: 0.2 }}
              className="text-primary font-mono text-sm tracking-wider uppercase"
            >
              Technical Skills
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.3 }}
              className="font-display text-3xl md:text-4xl font-bold mt-3"
            >
              Technologies I{" "}
              <span className="text-gradient">work with</span>
            </motion.h2>
          </div>

          {/* Skills grid */}
          <div className="space-y-10">
            {skillCategories.map((category, catIndex) => (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.4 + catIndex * 0.1 }}
              >
                <h3 className="text-lg font-display font-semibold text-muted-foreground mb-4">
                  {category.title}
                </h3>
                <div className="flex flex-wrap gap-3">
                  {category.skills.map((skill) => (
                    <SkillChip key={skill.name} skill={skill} />
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
