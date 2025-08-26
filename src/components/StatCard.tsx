import React from 'react';
import { motion } from 'framer-motion';
import { FiUsers, FiClock, FiActivity, FiTarget, FiTrendingUp, FiTrendingDown } from 'react-icons/fi';

interface StatCardProps {
  title: string;
  value: string;
  change: string;
  isPositive: boolean;
  icon: string;
  color: string;
}

const StatCard: React.FC<StatCardProps> = ({ title, value, change, isPositive, icon, color }) => {
  const getIcon = () => {
    switch (icon) {
      case 'users':
        return <FiUsers className="w-6 h-6" />;
      case 'clock':
        return <FiClock className="w-6 h-6" />;
      case 'bounce':
        return <FiActivity className="w-6 h-6" />;
      case 'target':
        return <FiTarget className="w-6 h-6" />;
      default:
        return <FiUsers className="w-6 h-6" />;
    }
  };

  const getBackgroundColor = () => {
    switch (color) {
      case 'blue':
        return 'from-blue-400/20 to-blue-500/10';
      case 'purple':
        return 'from-purple-400/20 to-purple-500/10';
      case 'teal':
        return 'from-teal-400/20 to-teal-500/10';
      case 'indigo':
        return 'from-indigo-400/20 to-indigo-500/10';
      default:
        return 'from-blue-400/20 to-blue-500/10';
    }
  };

  const getIconColor = () => {
    switch (color) {
      case 'blue':
        return 'from-blue-400 to-blue-600 text-blue-500';
      case 'purple':
        return 'from-purple-400 to-purple-600 text-purple-500';
      case 'teal':
        return 'from-teal-400 to-teal-600 text-teal-500';
      case 'indigo':
        return 'from-indigo-400 to-indigo-600 text-indigo-500';
      default:
        return 'from-blue-400 to-blue-600 text-blue-500';
    }
  };

  return (
    <motion.div
      whileHover={{ y: -5, boxShadow: '0 10px 20px rgba(0, 0, 0, 0.1)' }}
      className={`bg-white bg-gradient-to-br ${getBackgroundColor()} p-5 rounded-xl shadow-md border border-slate-100`}
    >
      <div className="flex justify-between items-start">
        <div>
          <p className="text-slate-500 font-medium mb-1">{title}</p>
          <h3 className="text-2xl font-bold text-slate-800">{value}</h3>
        </div>
        <div className={`rounded-full p-3 bg-gradient-to-br ${getIconColor()} text-white`}>
          {getIcon()}
        </div>
      </div>
      
      <div className="flex items-center mt-4">
        {isPositive ? (
          <FiTrendingUp className="text-green-500 mr-1" />
        ) : (
          <FiTrendingDown className="text-red-500 mr-1" />
        )}
        <span className={isPositive ? 'text-green-500 font-medium' : 'text-red-500 font-medium'}>
          {change}
        </span>
        <span className="text-slate-500 text-sm ml-1">depuis le mois dernier</span>
      </div>
    </motion.div>
  );
};

export default StatCard;
