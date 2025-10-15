import ProjectCard from '../ProjectCard'
import projectImage from '@assets/generated_images/Web_application_project_screenshot_7cf4e8d2.png'

export default function ProjectCardExample() {
  return (
    <div className="p-8 max-w-md">
      <ProjectCard
        title="E-Commerce Platform"
        description="A modern e-commerce solution with real-time inventory management and seamless checkout experience"
        image={projectImage}
        category="Web"
        tags={["React", "Node.js", "MongoDB"]}
        onClick={() => console.log("Project clicked")}
      />
    </div>
  )
}
