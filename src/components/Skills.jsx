import React from 'react'
import { 
  FaReact, 
  FaJs, 
  FaNode, 
  FaPython, 
  FaGitAlt, 
  FaDocker,
  FaAws,
  FaDatabase
} from 'react-icons/fa'
import { SiTailwindcss, SiTypescript, SiMongodb, SiPostgresql } from 'react-icons/si'

const Skills = () => {
  const skillCategories = [
    {
      title: 'Frontend',
      skills: [
        { name: 'React', icon: FaReact, color: 'text-blue-500' },
        { name: 'JavaScript', icon: FaJs, color: 'text-yellow-500' },
        { name: 'TypeScript', icon: SiTypescript, color: 'text-blue-600' },
        { name: 'Tailwind CSS', icon: SiTailwindcss, color: 'text-cyan-500' },
      ]
    },
    {
      title: 'Backend',
      skills: [
        { name: 'Node.js', icon: FaNode, color: 'text-green-600' },
        { name: 'Python', icon: FaPython, color: 'text-blue-400' },
      ]
    },
    {
      title: 'Database',
      skills: [
        { name: 'MongoDB', icon: SiMongodb, color: 'text-green-500' },
        { name: 'PostgreSQL', icon: SiPostgresql, color: 'text-blue-700' },
        { name: 'Database Design', icon: FaDatabase, color: 'text-indigo-500' },
      ]
    },
    {
      title: 'Tools & DevOps',
      skills: [
        { name: 'Git', icon: FaGitAlt, color: 'text-orange-600' },
        { name: 'Docker', icon: FaDocker, color: 'text-blue-400' },
        { name: 'AWS', icon: FaAws, color: 'text-orange-500' },
      ]
    },
  ]

  return (
    <section id="skills" className="section-container bg-gray-50">
      <h2 className="section-title">Skills & Technologies</h2>
      <p className="section-subtitle">
        Technologies and tools I work with to bring ideas to life
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mt-12">
        {skillCategories.map((category, index) => (
          <div
            key={index}
            className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow"
          >
            <h3 className="text-xl font-semibold text-gray-900 mb-6 text-center">
              {category.title}
            </h3>
            <div className="space-y-4">
              {category.skills.map((skill, skillIndex) => (
                <div
                  key={skillIndex}
                  className="flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  <skill.icon className={`${skill.color} text-2xl`} />
                  <span className="text-gray-700 font-medium">{skill.name}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Skills

