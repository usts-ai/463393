import React from 'react';
import { motion } from 'framer-motion';

interface ProjectCardProps {
  title: string;
  description: string;
  progress: number;
  team: string[];
  dueDate: string;
  priority: string;
}

const ProjectCard: React.FC<ProjectCardProps> = ({
  title,
  description,
  progress,
  team,
  dueDate,
  priority
}) => {
  const getStatusColor = () => {
    if (priority === 'Haute') return 'bg-red-500';
    if (priority === 'Moyenne') return 'bg-yellow-500';
    if (priority === 'Basse') return 'bg-green-500';
    if (priority === 'Terminé') return 'bg-blue-500';
    return 'bg-gray-500';
  };

  const getProgressColor = () => {
    if (progress < 25) return 'from-red-500 to-red-400';
    if (progress < 50) return 'from-yellow-500 to-yellow-400';
    if (progress < 75) return 'from-blue-500 to-blue-400';
    return 'from-green-500 to-green-400';
  };

  const progressBarVariants = {
    initial: { width: 0 },
    animate: { width: `${progress}%` }
  };
  
  const progressTransition = { duration: 0.8, ease: "easeInOut" };

  return (
    <motion.div 
      whileHover={{ y: -4 }}
      transition={{ duration: 0.3 }}
      className="bg-white border border-slate-100 rounded-xl shadow-sm p-4 hover:shadow-md transition-all"
    >
      <div className="flex items-start justify-between mb-2">
        <h3 className="font-semibold text-lg text-slate-800">{title}</h3>
        <span className={`text-xs font-medium px-2 py-1 rounded-full text-white ${getStatusColor()}`}>
          {priority}
        </span>
      </div>
      
      <p className="text-slate-600 text-sm mb-4">{description}</p>
      
      <div className="mb-4">
        <div className="flex justify-between text-xs mb-1">
          <span className="text-slate-600 font-medium">Progression</span>
          <span className="font-medium text-slate-800">{progress}%</span>
        </div>
        <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
          <motion.div
            variants={progressBarVariants}
            initial="initial"
            animate="animate"
            transition={progressTransition}
            className={`h-full rounded-full bg-gradient-to-r ${getProgressColor()}`}
          />
        </div>
      </div>
      
      <div className="flex justify-between items-center">
        <div className="flex -space-x-2">
          {team.map((member, index) => (
            <div 
              key={index}
              className="w-8 h-8 rounded-full bg-gradient-to-r from-blue-500 to-indigo-600 border-2 border-white flex items-center justify-center text-white text-sm font-medium"
            >
              {member}
            </div>
          ))}
          {team.length > 3 && (
            <div className="w-8 h-8 rounded-full bg-slate-100 border-2 border-white flex items-center justify-center text-slate-600 text-sm font-medium">
              +{team.length - 3}
            </div>
          )}
        </div>
        
        <div className="text-xs font-medium text-slate-500">
          Échéance: <span className="text-slate-700">{dueDate}</span>
        </div>
      </div>
    </motion.div>
  );
};

export default ProjectCard;
