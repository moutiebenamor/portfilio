'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

const Skills = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const skillGroups = [
    {
      title: 'Design',
      skills: ['Figma', 'Photoshop', 'Illustrator'],
    },
    {
      title: 'Development',
      skills: ['React', 'Next.js', 'Tailwind CSS', 'Node.js', 'Git'],
    },
    {
      title: 'Automation',
      skills: ['n8n', 'Zapier'],
    },
    {
      title: 'Tools & Others',
      skills: ['A/B Testing', 'Notion', 'Trello', 'Google Analytics'],
    },
  ]

  return (
    <section id="skills" className="py-20 md:py-32 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 gradient-text">
            Skills & Tools
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {skillGroups.map((group, groupIndex) => (
              <motion.div
                key={groupIndex}
                initial={{ opacity: 0, y: 50 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: groupIndex * 0.1 }}
                className="glass-effect rounded-3xl p-8 hover:scale-105 hover:shadow-2xl hover:shadow-primary-500/10 transition-all duration-300"
              >
                <h3 className="text-xl font-bold mb-6 gradient-text">{group.title}</h3>
                <div className="flex flex-wrap gap-2">
                  {group.skills.map((skill, skillIndex) => (
                    <motion.span
                      key={skillIndex}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={inView ? { opacity: 1, scale: 1 } : {}}
                      transition={{ duration: 0.3, delay: groupIndex * 0.1 + skillIndex * 0.05 }}
                      className="px-3 py-2 rounded-xl bg-primary-500/10 text-white text-sm border border-primary-500/20 hover:bg-gradient-primary hover:scale-105 transition-all duration-300 cursor-default"
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Skills

