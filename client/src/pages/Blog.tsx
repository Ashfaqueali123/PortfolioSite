import BlogCard from "@/components/BlogCard";
import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Calendar, Clock } from "lucide-react";

import techBlog from "@assets/generated_images/Technology_blog_featured_image_4fa8cbbc.png";
import codingBlog from "@assets/generated_images/Coding_workspace_blog_image_c6036001.png";

const blogPosts = [
  {
    id: 1,
    title: "Building Modern Web Applications with React and TypeScript",
    excerpt: "Learn the best practices and tools for creating scalable, performant web applications in 2025",
    image: techBlog,
    category: "Development",
    date: "Oct 15, 2025",
    readTime: "5 min read",
    content: "In this comprehensive guide, we'll explore the latest techniques for building modern web applications using React and TypeScript. We'll cover component architecture, state management, performance optimization, and deployment strategies that will help you create production-ready applications.",
  },
  {
    id: 2,
    title: "The Art of Clean Code: Best Practices",
    excerpt: "Essential coding principles every developer should follow for maintainable software",
    image: codingBlog,
    category: "Best Practices",
    date: "Oct 10, 2025",
    readTime: "7 min read",
    content: "Writing clean, maintainable code is an art that every developer should master. This article covers fundamental principles like SOLID, DRY, and KISS, along with practical examples of how to apply them in your daily coding practices.",
  },
  {
    id: 3,
    title: "UI/UX Design Trends for 2025",
    excerpt: "Discover the latest design trends shaping digital experiences this year",
    image: techBlog,
    category: "Design",
    date: "Oct 5, 2025",
    readTime: "6 min read",
    content: "The design landscape is constantly evolving. In this post, we explore the emerging trends in UI/UX design for 2025, including minimalist interfaces, micro-interactions, and accessibility-first approaches.",
  },
  {
    id: 4,
    title: "Mastering CSS Grid and Flexbox",
    excerpt: "A comprehensive guide to modern CSS layout techniques",
    image: codingBlog,
    category: "Development",
    date: "Sep 28, 2025",
    readTime: "8 min read",
    content: "CSS Grid and Flexbox are powerful tools for creating responsive layouts. This tutorial provides in-depth coverage of both technologies with practical examples and real-world use cases.",
  },
];

export default function Blog() {
  const [selectedPost, setSelectedPost] = useState<typeof blogPosts[0] | null>(null);

  return (
    <div className="min-h-screen py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-5xl md:text-6xl font-bold mb-4">
            Blog
          </h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Thoughts on development, design, and technology
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {blogPosts.map((post, index) => (
            <BlogCard
              key={post.id}
              title={post.title}
              excerpt={post.excerpt}
              image={post.image}
              category={post.category}
              date={post.date}
              readTime={post.readTime}
              onClick={() => setSelectedPost(post)}
              featured={index === 0}
            />
          ))}
        </div>
      </div>

      <Dialog open={!!selectedPost} onOpenChange={() => setSelectedPost(null)}>
        <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto" data-testid="dialog-blog-post">
          {selectedPost && (
            <>
              <DialogHeader>
                <div className="space-y-4">
                  <Badge variant="secondary">{selectedPost.category}</Badge>
                  <DialogTitle className="text-3xl">{selectedPost.title}</DialogTitle>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <Calendar className="h-4 w-4" />
                      <span>{selectedPost.date}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="h-4 w-4" />
                      <span>{selectedPost.readTime}</span>
                    </div>
                  </div>
                </div>
              </DialogHeader>
              <div className="space-y-6 mt-6">
                <img
                  src={selectedPost.image}
                  alt={selectedPost.title}
                  className="w-full rounded-md"
                />
                <p className="text-muted-foreground leading-relaxed text-lg">
                  {selectedPost.content}
                </p>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
