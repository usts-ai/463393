import React from 'react';
import { motion } from 'framer-motion';
import { FiTwitter, FiGithub, FiLinkedin, FiFacebook, FiInstagram } from 'react-icons/fi';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-800 text-slate-300">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-1 lg:col-span-1">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="flex items-center mb-4"
            >
              <div className="bg-gradient-to-r from-blue-500 to-indigo-600 w-10 h-10 rounded-lg flex items-center justify-center text-white font-bold mr-3">
                FS
              </div>
              <h2 className="text-xl font-bold text-white">Famille Skarniak</h2>
            </motion.div>
            <p className="mb-6">
              Une application innovante pour répondre aux besoins spécifiques de notre cible, développée en collaboration avec les frères de Florent.
            </p>
            <div className="flex space-x-4">
              <motion.a
                whileHover={{ y: -4, color: '#1DA1F2' }}
                href="#"
                className="text-slate-300 hover:text-white transition-colors"
                aria-label="Twitter"
              >
                <FiTwitter size={20} />
              </motion.a>
              <motion.a
                whileHover={{ y: -4, color: '#4267B2' }}
                href="#"
                className="text-slate-300 hover:text-white transition-colors"
                aria-label="Facebook"
              >
                <FiFacebook size={20} />
              </motion.a>
              <motion.a
                whileHover={{ y: -4, color: '#E4405F' }}
                href="#"
                className="text-slate-300 hover:text-white transition-colors"
                aria-label="Instagram"
              >
                <FiInstagram size={20} />
              </motion.a>
              <motion.a
                whileHover={{ y: -4, color: '#0A66C2' }}
                href="#"
                className="text-slate-300 hover:text-white transition-colors"
                aria-label="LinkedIn"
              >
                <FiLinkedin size={20} />
              </motion.a>
              <motion.a
                whileHover={{ y: -4, color: '#6e5494' }}
                href="#"
                className="text-slate-300 hover:text-white transition-colors"
                aria-label="GitHub"
              >
                <FiGithub size={20} />
              </motion.a>
            </div>
          </div>

          <div className="col-span-1">
            <h3 className="text-lg font-semibold text-white mb-4">Liens rapides</h3>
            <ul className="space-y-2">
              <li>
                <motion.a 
                  whileHover={{ x: 4 }}
                  href="#" 
                  className="text-slate-300 hover:text-white transition-colors"
                >
                  Tableau de bord
                </motion.a>
              </li>
              <li>
                <motion.a 
                  whileHover={{ x: 4 }}
                  href="#" 
                  className="text-slate-300 hover:text-white transition-colors"
                >
                  Projets
                </motion.a>
              </li>
              <li>
                <motion.a 
                  whileHover={{ x: 4 }}
                  href="#" 
                  className="text-slate-300 hover:text-white transition-colors"
                >
                  Rapports
                </motion.a>
              </li>
              <li>
                <motion.a 
                  whileHover={{ x: 4 }}
                  href="#" 
                  className="text-slate-300 hover:text-white transition-colors"
                >
                  Équipe
                </motion.a>
              </li>
            </ul>
          </div>

          <div className="col-span-1">
            <h3 className="text-lg font-semibold text-white mb-4">Ressources</h3>
            <ul className="space-y-2">
              <li>
                <motion.a 
                  whileHover={{ x: 4 }}
                  href="#" 
                  className="text-slate-300 hover:text-white transition-colors"
                >
                  Documentation
                </motion.a>
              </li>
              <li>
                <motion.a 
                  whileHover={{ x: 4 }}
                  href="#" 
                  className="text-slate-300 hover:text-white transition-colors"
                >
                  Centre d'aide
                </motion.a>
              </li>
              <li>
                <motion.a 
                  whileHover={{ x: 4 }}
                  href="#" 
                  className="text-slate-300 hover:text-white transition-colors"
                >
                  API
                </motion.a>
              </li>
              <li>
                <motion.a 
                  whileHover={{ x: 4 }}
                  href="#" 
                  className="text-slate-300 hover:text-white transition-colors"
                >
                  Statut système
                </motion.a>
              </li>
            </ul>
          </div>

          <div className="col-span-1">
            <h3 className="text-lg font-semibold text-white mb-4">Contact</h3>
            <ul className="space-y-2">
              <li className="flex items-start">
                <span className="text-blue-400 mr-2">Email:</span>
                <a href="mailto:contact@skarniak.com" className="text-slate-300 hover:text-white transition-colors">
                  contact@skarniak.com
                </a>
              </li>
              <li className="flex items-start">
                <span className="text-blue-400 mr-2">Téléphone:</span>
                <span>+33 1 23 45 67 89</span>
              </li>
              <li className="flex items-start">
                <span className="text-blue-400 mr-2">Adresse:</span>
                <span>10 Avenue des Innovations, 75001 Paris</span>
              </li>
            </ul>
          </div>
        </div>

        <hr className="border-slate-700 my-8" />
        
        <div className="flex flex-col md:flex-row justify-between items-center">
          <p className="text-sm">
            © {currentYear} Projet Famille Skarniak. Tous droits réservés.
          </p>
          <div className="flex mt-4 md:mt-0 space-x-6">
            <a href="#" className="text-sm text-slate-400 hover:text-white transition-colors">
              Mentions légales
            </a>
            <a href="#" className="text-sm text-slate-400 hover:text-white transition-colors">
              Politique de confidentialité
            </a>
            <a href="#" className="text-sm text-slate-400 hover:text-white transition-colors">
              Conditions d'utilisation
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
