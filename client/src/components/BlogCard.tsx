import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar, Clock } from "lucide-react";

interface BlogCardProps {
  title: string;
  excerpt: string;
  image: string;
  category: string;
  date: string;
  readTime: string;
  onClick: () => void;
  featured?: boolean;
}

export default function BlogCard({
  title,
  excerpt,
  image,
  category,
  date,
  readTime,
  onClick,
  featured = false,
}: BlogCardProps) {
  return (
    <Card
      className={`group cursor-pointer overflow-hidden hover-elevate active-elevate-2 transition-all duration-300 ${
        featured ? "md:col-span-2" : ""
      }`}
      onClick={onClick}
      data-testid={`card-blog-${title.toLowerCase().replace(/\s+/g, '-')}`}
    >
      <div className={`relative overflow-hidden ${featured ? "aspect-[21/9]" : "aspect-video"}`}>
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
      </div>
      <div className="p-6">
        <Badge variant="secondary" className="mb-3" data-testid={`badge-category-${category}`}>
          {category}
        </Badge>
        <h3 className={`font-semibold mb-3 ${featured ? "text-2xl" : "text-xl"}`} data-testid={`text-title-${title}`}>
          {title}
        </h3>
        <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
          {excerpt}
        </p>
        <div className="flex items-center gap-4 text-xs text-muted-foreground">
          <div className="flex items-center gap-1">
            <Calendar className="h-3 w-3" />
            <span data-testid={`text-date-${date}`}>{date}</span>
          </div>
          <div className="flex items-center gap-1">
            <Clock className="h-3 w-3" />
            <span data-testid={`text-readtime-${readTime}`}>{readTime}</span>
          </div>
        </div>
      </div>
    </Card>
  );
}
