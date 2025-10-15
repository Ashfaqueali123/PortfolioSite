import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ExternalLink } from "lucide-react";

interface ProjectCardProps {
  title: string;
  description: string;
  image: string;
  category: string;
  tags: string[];
  onClick: () => void;
}

export default function ProjectCard({
  title,
  description,
  image,
  category,
  tags,
  onClick,
}: ProjectCardProps) {
  return (
    <Card
      className="group cursor-pointer overflow-hidden hover-elevate active-elevate-2 transition-all duration-300"
      onClick={onClick}
      data-testid={`card-project-${title.toLowerCase().replace(/\s+/g, '-')}`}
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
          <div className="flex items-center gap-2 text-foreground">
            <span className="text-sm font-medium">View Project</span>
            <ExternalLink className="h-4 w-4" />
          </div>
        </div>
      </div>
      <div className="p-6">
        <div className="flex items-center gap-2 mb-3">
          <Badge variant="secondary" data-testid={`badge-category-${category}`}>
            {category}
          </Badge>
        </div>
        <h3 className="text-xl font-semibold mb-2" data-testid={`text-title-${title}`}>
          {title}
        </h3>
        <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
          {description}
        </p>
        <div className="flex flex-wrap gap-2">
          {tags.map((tag) => (
            <Badge key={tag} variant="outline" className="text-xs">
              {tag}
            </Badge>
          ))}
        </div>
      </div>
    </Card>
  );
}
