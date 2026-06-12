import { ExternalLink, Github } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import comicimg from "@/assets/comicweb.png";
import livestockimg from "@/assets/predictweb.png";
import portimg from "@/assets/portoweb.png";
import hospitalimg from "@/assets/hospitalweb.png";

const Projects = () => {
  const projects = [
    {
      title: "Web Notes App",
      description: "A simple web notes app for my personal comics list.",
      image: comicimg,
      tags: ["React", "Typescript", "Firestore"],
      github: "https://github.com/agstaldhi/komik-manager-web",
      demo: "#",
    },
    {
      title: "Livestock Birth Rate Prediction Application",
      description:
        "A machine learning application for predicting livestock birth rate.",
      image: livestockimg,
      tags: ["Python", "Streamlit", "Machine Learning"],
      github: "#",
      demo: "https://prediksiapp.streamlit.app/",
    },
    {
      title: "Hospital Management System",
      description:
        "A hospital management system for managing all the needs in the hospital.",
      image: hospitalimg,
      tags: ["PHP", "Express", "PostgreSQL"],
      github: "https://github.com/agstaldhi/simrs",
      demo: "#",
    },
    {
      title: "Portfolio Website",
      description: "My other personal portofolio project.",
      image: portimg,
      tags: ["HTML", "CSS", "JavaScript"],
      github: "https://github.com/agstaldhi/my-portfolio",
      demo: "#",
    },
  ];

  return (
    <section id="projects" className="py-20 bg-transparent">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Projects
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary via-secondary to-accent mx-auto rounded-full" />
          <p className="text-muted-foreground mt-6 max-w-2xl mx-auto text-lg">
            Here are some of my recent works
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {projects.map((project, index) => (
            <Card
              key={index}
              className="overflow-hidden border-border/50 hover:border-primary/50 transition-all duration-300 hover:shadow-2xl group animate-fade-in bg-card/80 backdrop-blur-sm"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="relative overflow-hidden h-56">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-6 gap-3">
                  <Button
                    size="sm"
                    variant="secondary"
                    className="shadow-lg"
                    asChild
                  >
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Github className="h-4 w-4 mr-2" />
                      Code
                    </a>
                  </Button>
                  <Button size="sm" className="shadow-lg" asChild>
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <ExternalLink className="h-4 w-4 mr-2" />
                      Demo
                    </a>
                  </Button>
                </div>
              </div>
              <CardHeader>
                <CardTitle className="group-hover:text-primary transition-colors duration-300">
                  {project.title}
                </CardTitle>
                <CardDescription>{project.description}</CardDescription>
              </CardHeader>
              <CardFooter>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag, tagIndex) => (
                    <span
                      key={tagIndex}
                      className="px-3 py-1 text-xs font-medium bg-accent/20 text-primary rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
