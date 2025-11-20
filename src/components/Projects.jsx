import React from 'react'
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa'

const Projects = () => {
  const projects = [
    {
      title: 'E-Commerce Platform',
      description: 'A full-stack e-commerce application with user authentication, product management, and payment integration.',
      technologies: ['React', 'Node.js', 'MongoDB', 'Stripe'],
      github: '#',
      demo: '#',
      image: '🛒'
    },
    {
      title: 'Task Management App',
      description: 'A collaborative task management tool with real-time updates, drag-and-drop functionality, and team collaboration features.',
      technologies: ['React', 'TypeScript', 'Firebase', 'Tailwind CSS'],
      github: '#',
      demo: '#',
      image: '📋'
    },
    {
      title: 'Weather Dashboard',
      description: 'A responsive weather application that provides real-time weather data and forecasts for multiple locations.',
      technologies: ['React', 'API Integration', 'Chart.js', 'CSS3'],
      github: '#',
      demo: '#',
      image: '🌤️'
    },
    {
      title: 'Social Media Analytics',
      description: 'An analytics dashboard for tracking social media metrics with data visualization and reporting features.',
      technologies: ['React', 'Python', 'PostgreSQL', 'D3.js'],
      github: '#',
      demo: '#',
      image: '📊'
    },
  ]

  return (
    <section id="projects" className="section-container bg-gray-50">
      <h2 className="section-title">Featured Projects</h2>
      <p className="section-subtitle">
        A showcase of my recent work and personal projects
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
        {projects.map((project, index) => (
          <div
            key={index}
            className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-shadow"
          >
            <div className="bg-gradient-to-br from-primary-400 to-primary-600 h-48 flex items-center justify-center text-6xl">
              {project.image}
            </div>
            
            <div className="p-6">
              <h3 className="text-2xl font-bold text-gray-900 mb-3">
                {project.title}
              </h3>
              
              <p className="text-gray-600 mb-4 leading-relaxed">
                {project.description}
              </p>
              
              <div className="flex flex-wrap gap-2 mb-6">
                {project.technologies.map((tech, techIndex) => (
                  <span
                    key={techIndex}
                    className="px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-sm font-medium"
                  >
                    {tech}
                  </span>
                ))}
              </div>
              
              <div className="flex space-x-4">
                <a
                  href={project.github}
                  className="flex items-center space-x-2 text-gray-700 hover:text-primary-600 transition-colors"
                >
                  <FaGithub />
                  <span>Code</span>
                </a>
                <a
                  href={project.demo}
                  className="flex items-center space-x-2 text-gray-700 hover:text-primary-600 transition-colors"
                >
                  <FaExternalLinkAlt />
                  <span>Live Demo</span>
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Projects

