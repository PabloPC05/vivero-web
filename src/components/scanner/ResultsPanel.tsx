'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import {
  Sun,
  CloudSun,
  Moon,
  Droplets,
  AlertTriangle,
  ShieldCheck,
  Thermometer,
  ScanLine,
  RotateCcw,
} from 'lucide-react';
import type { PlantData, LightRequirement } from '@/types';
import CareCard from '@/components/ui/CareCard';
import ProductCarousel from '@/components/ui/ProductCarousel';

interface ResultsPanelProps {
  plant: PlantData;
  onScanAgain: () => void;
}

function getLightIcon(light: LightRequirement) {
  switch (light) {
    case 'Sol Directo':
      return <Sun size={20} />;
    case 'Luz Indirecta':
      return <CloudSun size={20} />;
    case 'Sombra':
      return <Moon size={20} />;
  }
}

export default function ResultsPanel({ plant, onScanAgain }: ResultsPanelProps) {
  return (
    <div className="pb-8">
      {/* Hero image */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="relative w-full h-64 overflow-hidden rounded-b-3xl"
      >
        <Image
          src={plant.image_url}
          alt={plant.common_name}
          fill
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-green-900/70 to-transparent" />
        <div className="absolute bottom-4 left-4 right-4 text-white">
          <p className="text-sm italic opacity-80">{plant.scientific_name}</p>
          <h2 className="text-2xl font-bold">{plant.common_name}</h2>
        </div>
      </motion.div>

      <div className="px-4 mt-6 space-y-6">
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-gray-600 leading-relaxed"
        >
          {plant.description}
        </motion.p>

        {/* Care grid */}
        <motion.section
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <h3 className="text-lg font-bold text-gray-800 mb-3">Cuidados</h3>
          <div className="grid grid-cols-2 gap-3">
            <CareCard
              icon={getLightIcon(plant.care.light)}
              label="Luz"
              value={plant.care.light}
            />
            <CareCard
              icon={<Droplets size={20} />}
              label="Riego"
              value={`Cada ${plant.care.water_frequency_days} días`}
            />
            <CareCard
              icon={
                plant.care.toxicity ? <AlertTriangle size={20} /> : <ShieldCheck size={20} />
              }
              label="Toxicidad"
              value={plant.care.toxicity ? 'Tóxica — Precaución' : 'No tóxica'}
              variant={plant.care.toxicity ? 'warning' : 'default'}
            />
            <CareCard
              icon={<Thermometer size={20} />}
              label="Temperatura"
              value={plant.care.temperature_range}
            />
          </div>
        </motion.section>

        {/* Recommendations */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <ProductCarousel recommendations={plant.recommendations} />
        </motion.div>

        {/* Actions */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="pt-2"
        >
          <button
            onClick={onScanAgain}
            className="flex items-center justify-center gap-2 w-full py-3 bg-green-600 hover:bg-green-700 text-white font-semibold rounded-full shadow-md transition-colors"
          >
            <RotateCcw size={18} />
            Escanear otra planta
          </button>
        </motion.div>
      </div>
    </div>
  );
}
