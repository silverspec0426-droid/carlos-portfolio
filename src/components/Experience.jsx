import React from 'react'
import { FaBriefcase, FaCalendarAlt, FaMapMarkerAlt } from 'react-icons/fa'

const Experience = () => {
  const experiences = [
    {
      title: 'Software Developer',
      company: 'Company Name',
      location: 'Location',
      period: '2022 - Present',
      description: [
        'Developed and maintained web applications using React and Node.js',
        'Collaborated with cross-functional teams to deliver high-quality software solutions',
        'Implemented responsive designs and optimized application performance',
        'Participated in code reviews and maintained coding standards',
      ]
    },
    {
      title: 'Junior Developer',
      company: 'Previous Company',
      location: 'Location',
      period: '2020 - 2022',
      description: [
        'Built user interfaces using modern frontend frameworks',
        'Worked with RESTful APIs and database integration',
        'Assisted in debugging and troubleshooting application issues',
        'Contributed to team projects and learned best practices',
      ]
    },
  ]

  return (
    <section id="experience" className="section-container bg-white">
      <h2 className="section-title">Professional Experience</h2>
      <p className="section-subtitle">
        My journey and contributions in the tech industry
      </p>

      <div className="max-w-4xl mx-auto mt-12">
        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <div
              key={index}
              className="relative pl-8 pb-8 border-l-2 border-primary-500"
            >
              <div className="absolute -left-3 top-0 w-6 h-6 bg-primary-500 rounded-full"></div>
              
              <div className="bg-gray-50 rounded-lg p-6 hover:shadow-lg transition-shadow">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">
                      {exp.title}
                    </h3>
                    <div className="flex items-center text-primary-600 mb-2">
                      <FaBriefcase className="mr-2" />
                      <span className="font-semibold">{exp.company}</span>
                    </div>
                  </div>
                  
                  <div className="flex flex-col md:items-end mt-2 md:mt-0">
                    <div className="flex items-center text-gray-600 mb-1">
                      <FaCalendarAlt className="mr-2" />
                      <span>{exp.period}</span>
                    </div>
                    <div className="flex items-center text-gray-600">
                      <FaMapMarkerAlt className="mr-2" />
                      <span>{exp.location}</span>
                    </div>
                  </div>
                </div>

                <ul className="space-y-2 mt-4">
                  {exp.description.map((item, itemIndex) => (
                    <li key={itemIndex} className="flex items-start text-gray-700">
                      <span className="text-primary-500 mr-2">▸</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Experience

