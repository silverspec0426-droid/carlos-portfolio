import React from 'react'

const About = () => {
  return (
    <section id="about" className="section-container bg-white">
      <div className="max-w-4xl mx-auto">
        <h2 className="section-title">About Me</h2>
        <p className="section-subtitle">
          Get to know more about my background and passion for technology
        </p>
        
        <div className="prose prose-lg max-w-none">
          <p className="text-gray-700 leading-relaxed mb-6">
            I am a dedicated software developer and engineer with a passion for creating 
            innovative solutions and building exceptional digital experiences. My journey 
            in technology has been driven by curiosity, continuous learning, and a commitment 
            to excellence.
          </p>
          
          <p className="text-gray-700 leading-relaxed mb-6">
            With expertise in modern web technologies and software development practices, 
            I specialize in building scalable, maintainable, and user-friendly applications. 
            I believe in writing clean code, following best practices, and staying up-to-date 
            with the latest industry trends.
          </p>
          
          <p className="text-gray-700 leading-relaxed">
            When I'm not coding, I enjoy exploring new technologies, contributing to open-source 
            projects, and sharing knowledge with the developer community. I'm always excited 
            to take on new challenges and collaborate on innovative projects.
          </p>
        </div>
      </div>
    </section>
  )
}

export default About

