'use client';

import { motion } from 'framer-motion';
import type { ReactNode } from 'react';

interface CareCardProps {
  icon: ReactNode;
  label: string;
  value: string;
  variant?: 'default' | 'warning';
}

export default function CareCard({
  icon,
  label,
  value,
  variant = 'default',
}: CareCardProps) {
  const isWarning = variant === 'warning';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className={`flex items-center gap-3 p-3 rounded-xl shadow-sm ${
        isWarning ? 'bg-red-50 border border-red-200' : 'bg-white border border-gray-100'
      }`}
    >
      <div
        className={`flex items-center justify-center w-10 h-10 rounded-lg ${
          isWarning ? 'bg-red-100 text-red-600' : 'bg-green-100 text-green-700'
        }`}
      >
        {icon}
      </div>
      <div className="min-w-0">
        <p className="text-xs text-gray-500 uppercase tracking-wider">{label}</p>
        <p
          className={`text-sm font-semibold ${
            isWarning ? 'text-red-700' : 'text-gray-800'
          }`}
        >
          {value}
        </p>
      </div>
    </motion.div>
  );
}
