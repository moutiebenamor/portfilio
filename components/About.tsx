'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { FaFigma, FaReact, FaNodeJs, FaCheckCircle, FaProjectDiagram } from 'react-icons/fa'
import { SiAdobexd, SiTailwindcss } from 'react-icons/si'
import Image from 'next/image'

const About = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const skills = [
    { icon: FaFigma, name: 'Figma' },
    { icon: FaReact, name: 'React' },
    { icon: FaNodeJs, name: 'Next.js' },
    { icon: SiTailwindcss, name: 'Tailwind' },
    { icon: FaProjectDiagram, name: 'n8n' },
  ]

  const highlights = [
    { text: 'UI/UX Design Excellence', color: 'text-green-400' },
    { text: 'Automation Expertise', color: 'text-blue-400' },
    { text: 'Full-Stack Development', color: 'text-purple-400' },
  ]

  return (
    <section id="about" className="py-20 md:py-32 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 gradient-text">
            About Me
          </h2>

          <div className="grid md:grid-cols-3 gap-12 items-center">
            {/* Profile Image */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="flex justify-center"
            >
              <div className="relative w-80 h-80 rounded-3xl overflow-hidden border-2 border-primary-500/30 shadow-2xl shadow-primary-500/20 hover:scale-105 transition-transform duration-300 profile-image">
                <Image
                  src="/images/profile.jpg"
                  alt="Moutie Ben Amor - UI/UX Designer & Automation Developer"
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                  priority
                />
                {/* Gradient overlay for better text contrast */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent z-0" />
                {/* Floating elements */}
                <div className="absolute top-4 right-4 w-3 h-3 bg-green-400 rounded-full animate-pulse status-indicator z-10" />
                <div className="absolute bottom-4 left-4 px-3 py-1 bg-black/70 backdrop-blur-sm rounded-full text-white text-sm font-medium border border-white/20 z-10">
                  Available
                </div>
                {/* Decorative elements */}
                <div className="absolute top-6 left-6 w-2 h-2 bg-primary-500 rounded-full opacity-60 animate-ping" />
                <div className="absolute bottom-6 right-6 w-1 h-1 bg-secondary-500 rounded-full opacity-40" />
              </div>
            </motion.div>

            {/* Content */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="md:col-span-2"
            >
              <div className="space-y-6">
                <p className="text-xl text-gray-300 leading-relaxed">
                  Passionate UI/UX designer with a knack for turning complex ideas into intuitive interfaces.
                  Also an automation wizard using n8n to streamline workflows and boost efficiency.
                  <span className="text-primary-400 font-semibold"> Based in Tunisia</span>. Let&apos;s collaborate!
                </p>

                <p className="text-lg text-gray-400 leading-relaxed">
                  With over <span className="text-primary-400 font-semibold">5 years of experience</span> in design and automation,
                  I specialize in creating user-centered solutions that not only look beautiful but also function seamlessly.
                  My expertise spans from crafting pixel-perfect interfaces to building complex automation workflows that save time and reduce manual errors.
                </p>

                {/* Highlights */}
                <div className="flex flex-wrap gap-4 py-4">
                  {highlights.map((highlight, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={inView ? { opacity: 1, scale: 1 } : {}}
                      transition={{ duration: 0.4, delay: 0.6 + index * 0.1 }}
                      className={`flex items-center gap-2 ${highlight.color}`}
                    >
                      <FaCheckCircle />
                      <span className="font-medium">{highlight.text}</span>
                    </motion.div>
                  ))}
                </div>

                {/* Core Skills */}
                <div className="pt-6">
                  <h3 className="text-xl font-semibold mb-4 gradient-text">Core Skills</h3>
                  <div className="flex flex-wrap gap-4">
                    {skills.map((skill, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 20 }}
                        animate={inView ? { opacity: 1, y: 0 } : {}}
                        transition={{ duration: 0.4, delay: 0.8 + index * 0.1 }}
                        className="w-16 h-16 glass-effect rounded-2xl flex items-center justify-center hover:bg-gradient-primary hover:scale-110 transition-all duration-300 cursor-pointer"
                        title={skill.name}
                      >
                        <skill.icon className="text-2xl" />
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default About

