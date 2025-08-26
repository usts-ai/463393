import React from 'react';
import { motion } from 'framer-motion';
import { 
  FiFileText, 
  FiMessageSquare, 
  FiUserPlus, 
  FiGitCommit,
  FiServer
} from 'react-icons/fi';

const ActivityFeed: React.FC = () => {
  const activities = [
    {
      id: 1,
      type: 'document',
      title: 'Spécifications techniques',
      action: 'a mis à jour',
      user: 'Antoine',
      time: 'il y a 20 min',
      icon: <FiFileText />,
      color: 'bg-blue-100 text-blue-600'
    },
    {
      id: 2,
      type: 'comment',
      title: 'Intégration Firebase',
      action: 'a commenté sur',
      user: 'Marc',
      time: 'il y a 1h',
      icon: <FiMessageSquare />,
      color: 'bg-green-100 text-green-600'
    },
    {
      id: 3,
      type: 'user',
      title: 'Équipe de développement',
      action: 'a rejoint',
      user: 'Sophie',
      time: 'il y a 2h',
      icon: <FiUserPlus />,
      color: 'bg-purple-100 text-purple-600'
    },
    {
      id: 4,
      type: 'commit',
      title: 'Frontend React',
      action: 'a validé des changements sur',
      user: 'Florent',
      time: 'il y a 3h',
      icon: <FiGitCommit />,
      color: 'bg-indigo-100 text-indigo-600'
    },
    {
      id: 5,
      type: 'deployment',
      title: 'v1.2.3',
      action: 'a déployé',
      user: 'Système',
      time: 'il y a 5h',
      icon: <FiServer />,
      color: 'bg-teal-100 text-teal-600'
    }
  ];

  return (
    <div className="space-y-4">
      {activities.map((activity, index) => (
        <motion.div
          key={activity.id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: index * 0.1 }}
          className="flex"
        >
          <div className="mr-3">
            <div className={`w-8 h-8 rounded-full ${activity.color} flex items-center justify-center`}>
              {activity.icon}
            </div>
          </div>
          <div>
            <p className="text-sm">
              <span className="font-medium text-slate-800">{activity.user}</span>{' '}
              <span className="text-slate-600">{activity.action}</span>{' '}
              <span className="font-medium text-slate-800">{activity.title}</span>
            </p>
            <p className="text-xs text-slate-500 mt-1">{activity.time}</p>
          </div>
        </motion.div>
      ))}

      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className="w-full text-center text-sm font-medium text-blue-600 hover:text-blue-800 mt-4"
      >
        Afficher toutes les activités
      </motion.button>
    </div>
  );
};

export default ActivityFeed;
