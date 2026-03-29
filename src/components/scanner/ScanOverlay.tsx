'use client';

import { motion } from 'framer-motion';

interface ScanOverlayProps {
  isScanning: boolean;
}

export default function ScanOverlay({ isScanning }: ScanOverlayProps) {
  if (!isScanning) return null;

  const viewfinderSize = 260;

  return (
    <div className="absolute inset-0 flex items-center justify-center">
      {/* Dark overlay with transparent center */}
      <div
        className="absolute inset-0 bg-black/50"
        style={{
          maskImage: `radial-gradient(circle, transparent ${viewfinderSize / 2.5}px, black ${viewfinderSize / 2}px)`,
          WebkitMaskImage: `radial-gradient(circle, transparent ${viewfinderSize / 2.5}px, black ${viewfinderSize / 2}px)`,
        }}
      />

      {/* Viewfinder frame */}
      <div
        className="relative"
        style={{ width: viewfinderSize, height: viewfinderSize }}
      >
        {/* Corner brackets */}
        <div className="absolute top-0 left-0 w-8 h-8 border-t-3 border-l-3 border-green-400 rounded-tl-lg" />
        <div className="absolute top-0 right-0 w-8 h-8 border-t-3 border-r-3 border-green-400 rounded-tr-lg" />
        <div className="absolute bottom-0 left-0 w-8 h-8 border-b-3 border-l-3 border-green-400 rounded-bl-lg" />
        <div className="absolute bottom-0 right-0 w-8 h-8 border-b-3 border-r-3 border-green-400 rounded-br-lg" />

        {/* Scan line */}
        <motion.div
          className="absolute left-2 right-2 h-0.5 bg-green-400 shadow-[0_0_12px_rgba(74,222,128,0.8)]"
          animate={{ y: [0, viewfinderSize - 4, 0] }}
          transition={{
            duration: 2.5,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      </div>

      {/* Status text */}
      <motion.p
        className="absolute bottom-32 text-white text-lg font-medium tracking-wide"
        animate={{ opacity: [0.5, 1, 0.5] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        Analizando planta...
      </motion.p>
    </div>
  );
}
