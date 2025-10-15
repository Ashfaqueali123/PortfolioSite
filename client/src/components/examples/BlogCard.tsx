import BlogCard from '../BlogCard'
import blogImage from '@assets/generated_images/Technology_blog_featured_image_4fa8cbbc.png'

export default function BlogCardExample() {
  return (
    <div className="p-8 max-w-2xl">
      <BlogCard
        title="Building Modern Web Applications"
        excerpt="Learn the best practices and tools for creating scalable, performant web applications in 2024"
        image={blogImage}
        category="Development"
        date="Oct 15, 2025"
        readTime="5 min read"
        onClick={() => console.log("Blog clicked")}
        featured={true}
      />
    </div>
  )
}
