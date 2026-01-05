import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { ExternalLink, Github, ChevronDown, ChevronUp } from "lucide-react";
import { Button } from "./ui/button";

const projects = [
  {
    title: "Billarc – SaaS Billing & Invoicing Platform",
    duration: "Oct 2025 – Present",
    role: "Full Stack Developer (ReactJS + Django + PostgreSQL)",
    problem: "Businesses need streamlined billing workflows with secure multi-tenant architecture.",
    bullets: [
      "Built tenant onboarding, billing workflows, and authentication systems",
      "Integrated REST APIs and developed reusable UI components",
      "Implemented secure role-based access control (RBAC)",
      "Designed database schemas optimized for multi-tenant SaaS",
    ],
    techStack: ["ReactJS", "Django", "Python", "PostgreSQL", "REST APIs"],
    gradient: "from-primary to-cyan-glow",
  },
  {
    title: "Fintech Lending Platform (SaaS)",
    duration: "Oct 2025 – Present",
    role: "Full Stack Developer (ReactJS + Django + MySQL)",
    problem: "Streamlining customer loan applications with secure data handling.",
    bullets: [
      "Developed customer loan application flow and profile management",
      "Built interactive dashboards and API integrations",
      "Implemented form validations and error handling",
      "Focused on secure data handling and smooth user experience",
    ],
    techStack: ["ReactJS", "Django", "Python", "MySQL", "REST APIs"],
    gradient: "from-accent to-purple-glow",
  },
];

const ProjectCard = ({ project, index }: { project: typeof projects[0]; index: number }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.2 }}
      className="group relative"
    >
      <div className="relative p-8 rounded-3xl glass hover-lift overflow-hidden">
        {/* Gradient accent */}
        <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-500`} />
        
        {/* Content */}
        <div className="relative z-10">
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-6">
            <div>
              <h3 className="font-display text-xl md:text-2xl font-bold text-foreground mb-2">
                {project.title}
              </h3>
              <p className="text-sm text-primary font-mono">{project.duration}</p>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" className="text-xs" asChild>
                <a href="#" target="_blank" rel="noopener noreferrer">
                  <ExternalLink className="h-3 w-3 mr-1" />
                  Live Demo
                </a>
              </Button>
              <Button variant="outline" size="sm" className="text-xs" asChild>
                <a href="#" target="_blank" rel="noopener noreferrer">
                  <Github className="h-3 w-3 mr-1" />
                  Source
                </a>
              </Button>
            </div>
          </div>

          {/* Role */}
          <p className="text-muted-foreground mb-4">{project.role}</p>

          {/* Problem statement */}
          <p className="text-foreground font-medium mb-4">
            <span className="text-primary">Problem:</span> {project.problem}
          </p>

          {/* Bullets */}
          <motion.div
            initial={false}
            animate={{ height: isExpanded ? "auto" : "80px" }}
            className="overflow-hidden mb-4"
          >
            <ul className="space-y-2">
              {project.bullets.map((bullet, i) => (
                <li key={i} className="flex items-start gap-2 text-muted-foreground">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                  {bullet}
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Expand button */}
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="text-primary text-sm flex items-center gap-1 hover:underline mb-6"
          >
            {isExpanded ? (
              <>
                Show less <ChevronUp className="h-4 w-4" />
              </>
            ) : (
              <>
                Show more <ChevronDown className="h-4 w-4" />
              </>
            )}
          </button>

          {/* Tech stack */}
          <div className="flex flex-wrap gap-2">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="px-3 py-1 text-xs font-mono rounded-full bg-primary/10 text-primary border border-primary/20"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export const ProjectsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="projects" className="section-padding bg-gradient-radial">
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
              Featured Work
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.3 }}
              className="font-display text-3xl md:text-4xl font-bold mt-3"
            >
              Projects that{" "}
              <span className="text-gradient">make an impact</span>
            </motion.h2>
          </div>

          {/* Projects grid */}
          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <ProjectCard key={project.title} project={project} index={index} />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
