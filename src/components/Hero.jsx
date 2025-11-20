import React from 'react'
import { FaLinkedin, FaEnvelope, FaPhone } from 'react-icons/fa'
import { HiArrowDown } from 'react-icons/hi'

const Hero = () => {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary-50 via-white to-primary-50 pt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center">
          <div className="mb-8">
            <div className="inline-block rounded-full bg-primary-100 p-4 mb-6">
              <div className="w-32 h-32 rounded-full bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center text-white text-5xl font-bold">
                CG
              </div>
            </div>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold text-gray-900 mb-4">
            Carlos Grullón Mota
          </h1>
          
          <p className="text-2xl md:text-3xl text-gray-600 mb-6">
            Software Developer & Engineer
          </p>
          
          <p className="text-lg md:text-xl text-gray-500 max-w-2xl mx-auto mb-12">
            Passionate about creating innovative solutions and building exceptional digital experiences
          </p>

          <div className="flex justify-center space-x-6 mb-12">
            <a
              href="https://www.linkedin.com/in/carlos-grullon-mota/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center space-x-2 bg-primary-600 text-white px-6 py-3 rounded-lg hover:bg-primary-700 transition-colors shadow-lg hover:shadow-xl"
            >
              <FaLinkedin size={20} />
              <span>LinkedIn</span>
            </a>
            
            <a
              href="mailto:carlos0012010vegan@gmail.com"
              className="flex items-center space-x-2 bg-white text-primary-600 px-6 py-3 rounded-lg border-2 border-primary-600 hover:bg-primary-50 transition-colors shadow-lg hover:shadow-xl"
            >
              <FaEnvelope size={20} />
              <span>Email</span>
            </a>
            
            <a
              href="tel:+18298647008"
              className="flex items-center space-x-2 bg-white text-primary-600 px-6 py-3 rounded-lg border-2 border-primary-600 hover:bg-primary-50 transition-colors shadow-lg hover:shadow-xl"
            >
              <FaPhone size={20} />
              <span>Call</span>
            </a>
          </div>

          <div className="animate-bounce flex justify-center">
            <a href="#about" className="text-primary-600 hover:text-primary-700">
              <HiArrowDown size={32} />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero

