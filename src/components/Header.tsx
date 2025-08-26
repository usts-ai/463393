import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiBell, FiSettings, FiMenu, FiX, FiSearch, FiChevronDown } from 'react-icons/fi';

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const [notificationCount, setNotificationCount] = useState(3);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const toggleNotifications = () => {
    setIsNotificationsOpen(!isNotificationsOpen);
    if (isNotificationsOpen === false) {
      setNotificationCount(0);
    }
  };

  const notifications = [
    {
      id: 1,
      title: "Mise à jour terminée",
      message: "L'intégration Firebase a été complétée avec succès.",
      time: "il y a 10 min",
      isRead: false
    },
    {
      id: 2,
      title: "Réunion à venir",
      message: "Réunion d'équipe prévue pour aujourd'hui à 14h00.",
      time: "il y a 30 min",
      isRead: false
    },
    {
      id: 3,
      title: "Nouvelle version déployée",
      message: "La version 1.2.0 est maintenant en production.",
      time: "il y a 1 heure",
      isRead: false
    }
  ];

  return (
    <>
      <header 
        className={`sticky top-0 z-50 w-full transition-all duration-300 ${
          isScrolled ? 'bg-white shadow-md' : 'bg-transparent'
        }`}
      >
        <div className="container mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3 }}
              className="flex items-center"
            >
              <div className="bg-gradient-to-r from-blue-600 to-indigo-700 w-8 h-8 rounded-lg flex items-center justify-center text-white font-bold mr-2">
                FS
              </div>
              <h1 className="text-xl font-bold text-slate-800">Famille Skarniak</h1>
            </motion.div>
          </div>

          {/* Menu pour desktop */}
          <nav className="hidden md:flex items-center space-x-6">
            <motion.a 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="#" 
              className="font-medium text-slate-800 hover:text-blue-600 transition-colors"
            >
              Tableau de bord
            </motion.a>
            <div className="relative group">
              <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center font-medium text-slate-800 hover:text-blue-600 transition-colors"
              >
                Projets <FiChevronDown className="ml-1" />
              </motion.button>
              <div className="absolute left-0 mt-2 w-48 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform origin-top-left">
                <div className="py-1 bg-white rounded-lg shadow-xl border border-slate-100">
                  <a href="#" className="block px-4 py-2 text-sm text-slate-700 hover:bg-slate-50">Application principale</a>
                  <a href="#" className="block px-4 py-2 text-sm text-slate-700 hover:bg-slate-50">App complémentaire</a>
                  <a href="#" className="block px-4 py-2 text-sm text-slate-700 hover:bg-slate-50">Analyse des besoins</a>
                </div>
              </div>
            </div>
            <motion.a 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="#" 
              className="font-medium text-slate-800 hover:text-blue-600 transition-colors"
            >
              Rapports
            </motion.a>
            <motion.a 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="#" 
              className="font-medium text-slate-800 hover:text-blue-600 transition-colors"
            >
              Équipe
            </motion.a>
          </nav>

          <div className="flex items-center space-x-4">
            <div className="relative hidden md:block">
              <input 
                type="text" 
                placeholder="Rechercher..." 
                className="w-40 lg:w-64 pl-10 pr-4 py-2 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
              <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" />
            </div>
            
            {/* Notifications */}
            <div className="relative">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={toggleNotifications}
                className="relative p-2 rounded-full hover:bg-slate-100 transition-colors"
                aria-label="Notifications"
              >
                <FiBell className="w-5 h-5 text-slate-600" />
                {notificationCount > 0 && (
                  <span className="absolute top-1 right-1 w-4 h-4 bg-red-500 rounded-full text-xs text-white flex items-center justify-center">
                    {notificationCount}
                  </span>
                )}
              </motion.button>

              <AnimatePresence>
                {isNotificationsOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="absolute right-0 mt-2 w-80 bg-white rounded-lg shadow-xl border border-slate-100 z-50"
                    onClick={e => e.stopPropagation()}
                  >
                    <div className="px-4 py-3 border-b border-slate-100 flex justify-between items-center">
                      <h3 className="font-semibold text-slate-800">Notifications</h3>
                      <span className="text-xs text-blue-600 cursor-pointer hover:text-blue-800">Marquer tout comme lu</span>
                    </div>
                    <div className="max-h-96 overflow-y-auto">
                      {notifications.map(notification => (
                        <div key={notification.id} className="px-4 py-3 border-b border-slate-100 hover:bg-slate-50 transition-colors cursor-pointer">
                          <div className="flex justify-between mb-1">
                            <h4 className="font-medium text-slate-800">{notification.title}</h4>
                            <span className="text-xs text-slate-500">{notification.time}</span>
                          </div>
                          <p className="text-sm text-slate-600">{notification.message}</p>
                        </div>
                      ))}
                    </div>
                    <div className="px-4 py-2 text-center">
                      <button className="text-sm font-medium text-blue-600 hover:text-blue-800">
                        Voir toutes les notifications
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
            
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="p-2 rounded-full hover:bg-slate-100 transition-colors hidden md:block"
              aria-label="Paramètres"
            >
              <FiSettings className="w-5 h-5 text-slate-600" />
            </motion.button>

            <div className="hidden md:block h-8 w-px bg-slate-200 mx-1"></div>

            <div className="hidden md:flex items-center space-x-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-r from-blue-400 to-blue-600 flex items-center justify-center text-white font-medium">
                F
              </div>
              <span className="font-medium text-slate-700">Florent</span>
            </div>

            {/* Bouton de menu mobile */}
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={toggleMobileMenu}
              className="p-2 rounded-lg md:hidden bg-blue-500 text-white"
            >
              {isMobileMenuOpen ? <FiX className="w-5 h-5" /> : <FiMenu className="w-5 h-5" />}
            </motion.button>
          </div>
        </div>
      </header>

      {/* Menu mobile */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-b border-slate-200 shadow-lg"
          >
            <div className="p-4">
              <div className="flex items-center justify-between mb-4">
                <div className="relative w-full">
                  <input 
                    type="text" 
                    placeholder="Rechercher..." 
                    className="w-full pl-10 pr-4 py-2 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                  <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" />
                </div>
              </div>
              
              <nav className="space-y-4">
                <a href="#" className="block font-medium text-slate-800 hover:text-blue-600 transition-colors py-2">
                  Tableau de bord
                </a>
                <a href="#" className="block font-medium text-slate-800 hover:text-blue-600 transition-colors py-2">
                  Projets
                </a>
                <a href="#" className="block font-medium text-slate-800 hover:text-blue-600 transition-colors py-2">
                  Rapports
                </a>
                <a href="#" className="block font-medium text-slate-800 hover:text-blue-600 transition-colors py-2">
                  Équipe
                </a>
                <a href="#" className="block font-medium text-slate-800 hover:text-blue-600 transition-colors py-2">
                  Paramètres
                </a>
              </nav>
              
              <div className="mt-6 pt-6 border-t border-slate-100 flex items-center">
                <div className="w-10 h-10 rounded-full bg-gradient-to-r from-blue-400 to-blue-600 flex items-center justify-center text-white font-medium">
                  F
                </div>
                <div className="ml-3">
                  <p className="font-medium text-slate-700">Florent</p>
                  <p className="text-sm text-slate-500">florent@skarniak.com</p>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Header;
