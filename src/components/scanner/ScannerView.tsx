'use client';

import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { X, AlertCircle } from 'lucide-react';
import { useCamera } from '@/hooks/useCamera';
import ScanOverlay from './ScanOverlay';
import { getRandomPlant } from '@/data/plants';
import type { PlantData } from '@/types';

interface ScannerViewProps {
  onScanComplete: (plant: PlantData) => void;
  onCancel: () => void;
}

export default function ScannerView({ onScanComplete, onCancel }: ScannerViewProps) {
  const { videoRef, isStreaming, error, startCamera, stopCamera } = useCamera();
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    startCamera();
    return () => {
      stopCamera();
    };
  }, [startCamera, stopCamera]);

  useEffect(() => {
    if (!isStreaming) return;

    timerRef.current = setTimeout(() => {
      const plant = getRandomPlant();
      stopCamera();
      onScanComplete(plant);
    }, 3000);

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [isStreaming, stopCamera, onScanComplete]);

  const handleCancel = () => {
    stopCamera();
    onCancel();
  };

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center px-6 py-20 text-center">
        <AlertCircle size={48} className="text-red-400 mb-4" />
        <p className="text-lg text-gray-700 mb-6 max-w-sm">{error}</p>
        <button
          onClick={handleCancel}
          className="px-6 py-3 bg-green-600 text-white font-semibold rounded-full hover:bg-green-700 transition-colors"
        >
          Volver
        </button>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-50 bg-black">
      <video
        ref={videoRef}
        autoPlay
        playsInline
        muted
        className="absolute inset-0 w-full h-full object-cover"
      />
      <ScanOverlay isScanning={isStreaming} />
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        whileTap={{ scale: 0.9 }}
        onClick={handleCancel}
        className="absolute top-5 right-4 z-10 p-2 rounded-full bg-black/40 text-white backdrop-blur-sm"
        aria-label="Cancelar"
      >
        <X size={24} />
      </motion.button>
    </div>
  );
}
