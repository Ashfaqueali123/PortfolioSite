import { useState } from "react";
import ProjectCard from "@/components/ProjectCard";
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

const allProjects = [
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
  {
    id: 4,
    title: "SaaS Dashboard",
    description: "Analytics dashboard for SaaS platform with real-time metrics and reporting",
    image: webProject,
    category: "Web",
    tags: ["Vue.js", "Python", "PostgreSQL"],
    fullDescription: "Comprehensive analytics dashboard providing real-time insights, custom reporting, and data visualization for enterprise clients.",
  },
  {
    id: 5,
    title: "Fitness Tracking App",
    description: "Cross-platform fitness app with workout tracking and social features",
    image: mobileProject,
    category: "Mobile",
    tags: ["Flutter", "GraphQL", "AWS"],
    fullDescription: "Social fitness platform allowing users to track workouts, share progress, and connect with fitness communities.",
  },
  {
    id: 6,
    title: "Restaurant Website",
    description: "Modern restaurant website with online ordering and table reservation",
    image: designProject,
    category: "Design",
    tags: ["Next.js", "Tailwind", "Stripe"],
    fullDescription: "Beautiful restaurant website featuring online menu, reservation system, and integrated payment processing.",
  },
];

export default function Portfolio() {
  const [selectedProject, setSelectedProject] = useState<typeof allProjects[0] | null>(null);
  const [activeFilter, setActiveFilter] = useState("All");

  const categories = ["All", "Web", "Mobile", "Design"];

  const filteredProjects = activeFilter === "All"
    ? allProjects
    : allProjects.filter(p => p.category === activeFilter);

  return (
    <div className="min-h-screen py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-5xl md:text-6xl font-bold mb-4">
            My Portfolio
          </h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Explore my collection of projects spanning web development, mobile applications, and design work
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
