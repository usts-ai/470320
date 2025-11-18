import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

const Stats: React.FC = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  const stats = [
    { label: 'Projets livrés', value: '50+', suffix: '' },
    { label: 'Technologies maîtrisées', value: '15+', suffix: '' },
    { label: 'Années d\'expérience', value: '5+', suffix: '' },
    { label: 'Satisfaction client', value: '98', suffix: '%' },
  ];

  const technologies = [
    { name: 'Next.js', level: 95, color: 'from-blue-500 to-cyan-500' },
    { name: 'Node.js', level: 92, color: 'from-green-500 to-emerald-500' },
    { name: 'TypeScript', level: 90, color: 'from-blue-600 to-indigo-600' },
    { name: 'PostgreSQL', level: 88, color: 'from-blue-400 to-cyan-400' },
    { name: 'Prisma', level: 85, color: 'from-indigo-500 to-purple-500' },
    { name: 'Nest.js', level: 87, color: 'from-red-500 to-pink-500' },
  ];

  return (
    <section
      id="technologies"
      ref={ref}
      className="py-20 sm:py-32 bg-gradient-to-br from-slate-900 via-indigo-900/30 to-slate-900 relative overflow-hidden"
    >
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=1920&q=80')] bg-cover bg-center opacity-5" />
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">
            Expertise <span className="text-cyan-400">Technique</span>
          </h2>
          <p className="text-gray-400 text-lg sm:text-xl max-w-2xl mx-auto">
            Maîtrise approfondie des technologies modernes
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8 mb-20">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.5 }}
              animate={
                isInView
                  ? { opacity: 1, scale: 1 }
                  : { opacity: 0, scale: 0.5 }
              }
              transition={{ delay: index * 0.1, duration: 0.6, type: 'spring' }}
              whileHover={{ scale: 1.1, y: -5 }}
              className="text-center p-6 bg-slate-800/50 backdrop-blur-sm rounded-2xl border border-slate-700/50 hover:border-cyan-400/50 transition-all duration-300"
            >
              <motion.div
                initial={{ opacity: 0 }}
                animate={isInView ? { opacity: 1 } : { opacity: 0 }}
                transition={{ delay: index * 0.1 + 0.3, duration: 0.6 }}
                className="text-4xl sm:text-5xl md:text-6xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent mb-2"
              >
                {stat.value}
                {stat.suffix}
              </motion.div>
              <div className="text-gray-400 text-sm sm:text-base font-medium">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>

        <div className="max-w-4xl mx-auto">
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="text-2xl sm:text-3xl font-bold text-white mb-12 text-center"
          >
            Stack Technologique
          </motion.h3>

          <div className="space-y-6">
            {technologies.map((tech, index) => (
              <motion.div
                key={tech.name}
                initial={{ opacity: 0, x: -50 }}
                animate={
                  isInView
                    ? { opacity: 1, x: 0 }
                    : { opacity: 0, x: -50 }
                }
                transition={{ delay: 0.6 + index * 0.1, duration: 0.6 }}
                className="group"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-white font-semibold text-lg">
                    {tech.name}
                  </span>
                  <span className="text-cyan-400 font-bold">
                    {tech.level}%
                  </span>
                </div>
                <div className="h-3 bg-slate-800 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={isInView ? { width: `${tech.level}%` } : { width: 0 }}
                    transition={{
                      delay: 0.7 + index * 0.1,
                      duration: 1,
                      ease: 'easeOut',
                    }}
                    className={`h-full bg-gradient-to-r ${tech.color} rounded-full shadow-lg group-hover:shadow-cyan-500/50 transition-shadow duration-300`}
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Stats;
