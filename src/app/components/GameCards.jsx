import React from 'react';
import { motion } from 'framer-motion';

export default function GameCard({ title, description, icon: Icon, gradient, onClick, disabled }) {
  return (
    <motion.div
      whileHover={{ scale: disabled ? 1 : 1.02 }}
      whileTap={{ scale: disabled ? 1 : 0.98 }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={`w-full cursor-pointer ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`}
      onClick={disabled ? undefined : onClick}
    >
      <div className={`w-full h-32 rounded-xl shadow-lg overflow-hidden ${gradient} relative`}>
        <div className="h-full flex flex-col justify-center items-center text-center p-4 relative z-10">
          <Icon className="w-8 h-8 text-white mb-2" />
          <h3 className="text-lg font-bold text-white mb-1">{title}</h3>
          <p className="text-white/80 text-sm">{description}</p>
        </div>
        <div className="absolute inset-0 bg-black/10" />
      </div>
    </motion.div>
  );
}