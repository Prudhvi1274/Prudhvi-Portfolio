import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { 
  Lightbulb, 
  Bug, 
  Plug, 
  Users, 
  Code, 
  Rocket, 
  Trophy, 
  GitBranch, 
  BookOpen 
} from "lucide-react";

const strengths = [
  { name: "Problem Solving", icon: Lightbulb },
  { name: "Debugging", icon: Bug },
  { name: "API Integrations", icon: Plug },
  { name: "Agile Collaboration", icon: Users },
  { name: "Clean Code Practices", icon: Code },
];

const interests = [
  { name: "Exploring New Technologies", icon: Rocket },
  { name: "Hackathons", icon: Trophy },
  { name: "Open-source Contributions", icon: GitBranch },
  { name: "Continuous Learning", icon: BookOpen },
];

export const StrengthsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="section-padding">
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
              What Drives Me
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.3 }}
              className="font-display text-3xl md:text-4xl font-bold mt-3"
            >
              Strengths &{" "}
              <span className="text-gradient">Interests</span>
            </motion.h2>
          </div>

          <div className="max-w-4xl mx-auto space-y-12">
            {/* Strengths */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.4 }}
            >
              <h3 className="font-display text-lg font-semibold text-muted-foreground mb-6 text-center">
                Core Strengths
              </h3>
              <div className="flex flex-wrap justify-center gap-4">
                {strengths.map((strength, index) => (
                  <motion.div
                    key={strength.name}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={isInView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ delay: 0.5 + index * 0.1 }}
                    whileHover={{ scale: 1.05, y: -2 }}
                    className="flex items-center gap-3 px-5 py-3 rounded-full glass hover:bg-primary/10 hover:border-primary/50 transition-all cursor-default"
                  >
                    <strength.icon className="h-4 w-4 text-primary" />
                    <span className="font-medium text-foreground">{strength.name}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Interests */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.6 }}
            >
              <h3 className="font-display text-lg font-semibold text-muted-foreground mb-6 text-center">
                Interests & Passions
              </h3>
              <div className="flex flex-wrap justify-center gap-4">
                {interests.map((interest, index) => (
                  <motion.div
                    key={interest.name}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={isInView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ delay: 0.7 + index * 0.1 }}
                    whileHover={{ scale: 1.05, y: -2 }}
                    className="flex items-center gap-3 px-5 py-3 rounded-full glass hover:bg-accent/10 hover:border-accent/50 transition-all cursor-default"
                  >
                    <interest.icon className="h-4 w-4 text-accent" />
                    <span className="font-medium text-foreground">{interest.name}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
