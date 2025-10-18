'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { FaShoppingCart, FaRobot, FaMobileAlt, FaChartLine, FaCloud, FaSlack, FaArrowRight } from 'react-icons/fa'

const Projects = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const [filter, setFilter] = useState('all')

  const projects = [
    {
      id: 1,
      title: 'E-Commerce App Redesign',
      description: 'Complete UI/UX overhaul for better conversion rates and user experience.',
      icon: FaShoppingCart,
      category: 'ui-ux',
      tags: ['Figma', 'Next.js', 'Tailwind CSS'],
      gradient: 'from-purple-500 to-pink-500',
    },
    {
      id: 2,
      title: 'n8n CRM Automation',
      description: 'Automated lead nurturing pipeline that increased conversion by 40%.',
      icon: FaRobot,
      category: 'automation',
      tags: ['n8n', 'Zapier', 'Node.js'],
      gradient: 'from-blue-500 to-cyan-500',
    },
    {
      id: 3,
      title: 'Mobile Banking Interface',
      description: 'Intuitive design for fintech app with focus on security and usability.',
      icon: FaMobileAlt,
      category: 'ui-ux',
      tags: ['Figma', 'Photoshop', 'A/B Testing'],
      gradient: 'from-green-500 to-teal-500',
    },
    {
      id: 4,
      title: 'Workflow Dashboard',
      description: 'Custom n8n-powered analytics tool for monitoring business metrics.',
      icon: FaChartLine,
      category: 'automation',
      tags: ['n8n', 'React', 'Google Analytics'],
      gradient: 'from-orange-500 to-red-500',
    },
    {
      id: 5,
      title: 'SaaS Platform Design',
      description: 'Modern dashboard design for B2B software with complex data visualization.',
      icon: FaCloud,
      category: 'ui-ux',
      tags: ['Figma', 'Illustrator', 'Notion'],
      gradient: 'from-indigo-500 to-purple-500',
    },
    {
      id: 6,
      title: 'Project Management Automation',
      description: 'Custom n8n workflow for automated team notifications and task management.',
      icon: FaSlack,
      category: 'automation',
      tags: ['n8n', 'Zapier', 'Trello'],
      gradient: 'from-pink-500 to-rose-500',
    },
  ]

  const filters = [
    { id: 'all', label: 'All' },
    { id: 'ui-ux', label: 'UI/UX' },
    { id: 'automation', label: 'Automation' },
  ]

  const filteredProjects = filter === 'all' 
    ? projects 
    : projects.filter(project => project.category === filter)

  return (
    <section id="projects" className="py-20 md:py-32 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 gradient-text">
            Featured Projects
          </h2>

          {/* Filters */}
          <div className="flex justify-center gap-4 mb-12 flex-wrap">
            {filters.map((filterBtn) => (
              <button
                key={filterBtn.id}
                onClick={() => setFilter(filterBtn.id)}
                className={`px-6 py-3 rounded-xl font-medium transition-all duration-300 ${
                  filter === filterBtn.id
                    ? 'bg-gradient-primary text-white shadow-lg shadow-primary-500/25'
                    : 'glass-effect text-gray-400 hover:text-white'
                }`}
              >
                {filterBtn.label}
              </button>
            ))}
          </div>

          {/* Projects Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 50 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="glass-effect rounded-3xl overflow-hidden hover:scale-105 hover:shadow-2xl hover:shadow-primary-500/20 transition-all duration-300 cursor-pointer group"
              >
                {/* Project Image/Icon */}
                <div className={`h-48 bg-gradient-to-br ${project.gradient} flex items-center justify-center relative overflow-hidden`}>
                  <project.icon className="text-6xl text-white z-10" />
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
                </div>

                {/* Project Content */}
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-2">{project.title}</h3>
                  <p className="text-gray-400 mb-4 line-clamp-2">{project.description}</p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tags.map((tag, i) => (
                      <span
                        key={i}
                        className="px-3 py-1 text-xs rounded-lg bg-primary-500/15 text-primary-400 border border-primary-500/20"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <button className="flex items-center gap-2 text-primary-400 hover:text-primary-300 font-semibold transition-colors duration-300">
                    View Case Study
                    <FaArrowRight className="text-sm group-hover:translate-x-1 transition-transform duration-300" />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Projects

