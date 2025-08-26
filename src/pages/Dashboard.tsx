import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import Header from '../components/Header';
import StatCard from '../components/StatCard';
import Chart from '../components/Chart';
import ProjectCard from '../components/ProjectCard';
import ActivityFeed from '../components/ActivityFeed';
import Footer from '../components/Footer';

const Dashboard: React.FC = () => {
  useEffect(() => {
    document.title = 'Dashboard - Projet Famille Skarniak';
  }, []);

  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <Header />
      
      <main className="flex-grow p-4 md:p-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-6"
        >
          <h1 className="text-3xl md:text-4xl font-bold text-slate-800 mb-2">
            Bonjour, <span className="text-blue-600">Florent</span>
          </h1>
          <p className="text-slate-600">
            Bienvenue dans le tableau de bord du Projet Famille Skarniak
          </p>
        </motion.div>

        {/* Section des statistiques */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8"
        >
          <StatCard 
            title="Utilisateurs" 
            value="1,254" 
            change="+12%" 
            isPositive={true} 
            icon="users"
            color="blue"
          />
          <StatCard 
            title="Sessions" 
            value="5,643" 
            change="+7.3%" 
            isPositive={true} 
            icon="clock"
            color="purple"
          />
          <StatCard 
            title="Taux de rebond" 
            value="32.4%" 
            change="-4.5%" 
            isPositive={true} 
            icon="bounce"
            color="teal"
          />
          <StatCard 
            title="Objectifs" 
            value="87%" 
            change="+2.4%" 
            isPositive={true} 
            icon="target"
            color="indigo"
          />
        </motion.div>

        {/* Section des graphiques */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="bg-white rounded-xl shadow-lg p-4 md:p-6"
          >
            <h2 className="text-xl font-bold text-slate-800 mb-4">Activité des utilisateurs</h2>
            <Chart type="line" />
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="bg-white rounded-xl shadow-lg p-4 md:p-6"
          >
            <h2 className="text-xl font-bold text-slate-800 mb-4">Répartition des fonctionnalités</h2>
            <Chart type="doughnut" />
          </motion.div>
        </div>

        {/* Section des projets et activités */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="lg:col-span-2 bg-white rounded-xl shadow-lg p-4 md:p-6"
          >
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-bold text-slate-800">Projets en cours</h2>
              <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="text-sm font-medium text-blue-600 hover:text-blue-800"
              >
                Voir tous
              </motion.button>
            </div>
            
            <div className="space-y-4">
              <ProjectCard 
                title="Application principale" 
                description="Développement de l'interface utilisateur" 
                progress={75}
                team={['F', 'A', 'M']}
                dueDate="14 Sept 2025"
                priority="Haute"
              />
              <ProjectCard 
                title="App complémentaire" 
                description="Intégration des fonctionnalités de notification" 
                progress={45}
                team={['F', 'S']}
                dueDate="22 Oct 2025"
                priority="Moyenne"
              />
              <ProjectCard 
                title="Analyse des besoins" 
                description="Sessions de brainstorming et enquêtes" 
                progress={90}
                team={['F', 'A', 'M', 'S']}
                dueDate="5 Sept 2025"
                priority="Terminé"
              />
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="bg-white rounded-xl shadow-lg p-4 md:p-6"
          >
            <h2 className="text-xl font-bold text-slate-800 mb-4">Activités récentes</h2>
            <ActivityFeed />
          </motion.div>
        </div>
        
        {/* Section des insights */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.7 }}
          className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-xl shadow-lg p-6 md:p-8 text-white mb-8"
        >
          <h2 className="text-2xl font-bold mb-4">Insights et Recommandations</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="text-lg font-semibold mb-2">Performance</h3>
              <p className="text-blue-100 mb-4">Les tests de performance montrent une amélioration de 23% suite aux dernières optimisations.</p>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-4 py-2 bg-white text-blue-700 rounded-lg font-medium shadow-md hover:shadow-lg transition-all"
              >
                Voir les détails
              </motion.button>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-2">Prochaines étapes</h3>
              <ul className="text-blue-100 space-y-2">
                <li className="flex items-center">
                  <span className="mr-2">✓</span>
                  Finaliser le prototype des interfaces
                </li>
                <li className="flex items-center">
                  <span className="mr-2">✓</span>
                  Implémenter les protocoles de sécurité
                </li>
                <li className="flex items-center">
                  <span className="mr-2">○</span>
                  Tester la scalabilité de l'architecture
                </li>
              </ul>
            </div>
          </div>
        </motion.div>
      </main>
      
      <Footer />
    </div>
  );
};

export default Dashboard;
