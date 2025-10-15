import { useState } from "react";
import Hero from "@/components/Hero";
import ProjectCard from "@/components/ProjectCard";
import ContactForm from "@/components/ContactForm";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";

import webProject from "@assets/generated_images/Web_application_project_screenshot_7cf4e8d2.png";
import mobileProject from "@assets/generated_images/Mobile_app_project_mockup_18bf364a.png";
import designProject from "@assets/generated_images/Design_portfolio_project_showcase_da9b9763.png";

const projects = [
  {
    id: 1,
    title: "E-Commerce Platform",
    description: "A modern e-commerce solution with real-time inventory management and seamless checkout experience",
    image: webProject,
    category: "Web",
    tags: ["React", "Node.js", "MongoDB"],
    fullDescription: "Full-featured e-commerce platform built with modern technologies. Includes real-time inventory tracking, secure payment processing, and an intuitive admin dashboard.",
  },
  {
    id: 2,
    title: "Mobile Banking App",
    description: "Secure and user-friendly mobile banking application with biometric authentication",
    image: mobileProject,
    category: "Mobile",
    tags: ["React Native", "Firebase", "TypeScript"],
    fullDescription: "A comprehensive mobile banking solution featuring biometric authentication, real-time transactions, and budget tracking tools.",
  },
  {
    id: 3,
    title: "Brand Identity System",
    description: "Complete brand identity design including logo, color palette, and design guidelines",
    image: designProject,
    category: "Design",
    tags: ["Figma", "Branding", "UI/UX"],
    fullDescription: "A cohesive brand identity system developed for a tech startup, including comprehensive design guidelines and marketing materials.",
  },
];

export default function Home() {
  const [selectedProject, setSelectedProject] = useState<typeof projects[0] | null>(null);
  const [activeFilter, setActiveFilter] = useState("All");

  const categories = ["All", "Web", "Mobile", "Design"];

  const filteredProjects = activeFilter === "All"
    ? projects
    : projects.filter(p => p.category === activeFilter);

  return (
    <div>
      <Hero />

      <section id="portfolio" className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Featured Projects
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              A selection of my recent work across web development, mobile apps, and design
            </p>
          </div>

          <div className="flex justify-center gap-2 mb-12 flex-wrap">
            {categories.map((category) => (
              <Button
                key={category}
                variant={activeFilter === category ? "default" : "outline"}
                onClick={() => setActiveFilter(category)}
                data-testid={`button-filter-${category.toLowerCase()}`}
              >
                {category}
              </Button>
            ))}
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project) => (
              <ProjectCard
                key={project.id}
                title={project.title}
                description={project.description}
                image={project.image}
                category={project.category}
                tags={project.tags}
                onClick={() => setSelectedProject(project)}
              />
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="py-24 px-6 bg-muted/30">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Let's Work Together
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Have a project in mind? I'm always open to discussing new opportunities
            </p>
          </div>
          <ContactForm />
        </div>
      </section>

      <Dialog open={!!selectedProject} onOpenChange={() => setSelectedProject(null)}>
        <DialogContent className="max-w-3xl" data-testid="dialog-project-details">
          {selectedProject && (
            <>
              <DialogHeader>
                <DialogTitle className="text-2xl">{selectedProject.title}</DialogTitle>
              </DialogHeader>
              <div className="space-y-6">
                <img
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  className="w-full rounded-md"
                />
                <div>
                  <Badge variant="secondary" className="mb-4">
                    {selectedProject.category}
                  </Badge>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    {selectedProject.fullDescription}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.tags.map((tag) => (
                      <Badge key={tag} variant="outline">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
