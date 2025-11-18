import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

const Features: React.FC = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const features = [
    {
      title: 'Authentification Multi-Provider',
      description:
        'Système d\'authentification sécurisé avec support email, Google et Apple. Gestion complète des sessions et tokens.',
      icon: '🔐',
      gradient: 'from-blue-500 to-cyan-500',
      image: 'https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=800&q=80',
    },
    {
      title: 'Gestion d\'Avis Vérifiés',
      description:
        'Plateforme complète de gestion et modération d\'avis avec statistiques avancées, upload de contenu et système de vérification.',
      icon: '⭐',
      gradient: 'from-purple-500 to-pink-500',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80',
    },
    {
      title: 'Intégration APIs Publiques',
      description:
        'Connexion avec les APIs françaises (INSEE, SIRENE, RPPS, BAN) pour enrichir automatiquement les données utilisateurs.',
      icon: '🔗',
      gradient: 'from-cyan-500 to-blue-500',
      image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&q=80',
    },
    {
      title: 'Intelligence Artificielle',
      description:
        'Modération automatique et résumé intelligent des contenus grâce à l\'intégration d\'IA avancée.',
      icon: '🤖',
      gradient: 'from-purple-500 to-indigo-500',
      image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&q=80',
    },
    {
      title: 'Dashboard Administrateur',
      description:
        'Interface complète de gestion avec outils de modération, analyse de données et statistiques en temps réel.',
      icon: '📊',
      gradient: 'from-indigo-500 to-purple-500',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80',
    },
    {
      title: 'Architecture Full-Stack',
      description:
        'Stack moderne : Next.js, Node.js, Nest.js, Prisma, PostgreSQL. Architecture scalable et performante.',
      icon: '⚡',
      gradient: 'from-cyan-500 to-teal-500',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80',
    },
  ];

  return (
    <section
      id="fonctionnalites"
      ref={ref}
      className="py-20 sm:py-32 bg-slate-900 relative overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-slate-900 via-purple-900/20 to-slate-900" />
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">
            Fonctionnalités <span className="text-cyan-400">Avancées</span>
          </h2>
          <p className="text-gray-400 text-lg sm:text-xl max-w-2xl mx-auto">
            Des solutions complètes pour vos projets web les plus ambitieux
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 50 }}
              animate={
                isInView
                  ? { opacity: 1, y: 0 }
                  : { opacity: 0, y: 50 }
              }
              transition={{ delay: index * 0.1, duration: 0.6 }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="group relative"
            >
              <div className="relative h-full bg-slate-800/50 backdrop-blur-sm rounded-2xl p-6 sm:p-8 border border-slate-700/50 hover:border-cyan-400/50 transition-all duration-300 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-10 transition-opacity duration-300" style={{
                  background: `linear-gradient(135deg, var(--tw-gradient-stops))`,
                }} />
                
                <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center text-3xl mb-6 shadow-lg`}>
                  {feature.icon}
                </div>

                <h3 className="text-xl sm:text-2xl font-bold text-white mb-4">
                  {feature.title}
                </h3>
                <p className="text-gray-400 leading-relaxed mb-6">
                  {feature.description}
                </p>

                <div className="relative h-48 rounded-lg overflow-hidden mb-4">
                  <img
                    src={feature.image}
                    alt={feature.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent" />
                </div>

                <motion.div
                  whileHover={{ x: 5 }}
                  className="flex items-center text-cyan-400 font-semibold cursor-pointer"
                >
                  En savoir plus
                  <svg
                    className="w-5 h-5 ml-2"
                    fill="none"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path d="M9 5l7 7-7 7" />
                  </svg>
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
