import { Github, Linkedin, Heart } from "lucide-react";

export const Footer = () => {
  return (
    <footer className="py-8 border-t border-border">
      <div className="container-tight">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Copyright */}
          <p className="text-sm text-muted-foreground flex items-center gap-1">
            © {new Date().getFullYear()} Ganasala Prudhvi Raj. Built with{" "}
            <Heart className="h-3 w-3 text-destructive fill-destructive" /> using React & Tailwind
          </p>

          {/* Social links */}
          <div className="flex items-center gap-4">
            <a
              href="https://linkedin.com/in/prudhviraj"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-primary transition-colors"
            >
              <Linkedin className="h-5 w-5" />
            </a>
            <a
              href="https://github.com/prudhviraj"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-primary transition-colors"
            >
              <Github className="h-5 w-5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
