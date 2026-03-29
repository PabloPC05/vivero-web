'use client';

import { useState, useCallback, useRef } from 'react';
import { Camera, Upload, ScanLine } from 'lucide-react';
import type { PlantData } from '@/types';
import ScannerView from '@/components/scanner/ScannerView';
import ResultsPanel from '@/components/scanner/ResultsPanel';
import { getRandomPlant } from '@/data/plants';

type ScannerState = 'idle' | 'scanning' | 'results';

export default function IdentificadorPage() {
  const [state, setState] = useState<ScannerState>('idle');
  const [plant, setPlant] = useState<PlantData | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleScanComplete = useCallback((result: PlantData) => {
    setPlant(result);
    setState('results');
  }, []);

  const handleCancel = useCallback(() => {
    setState('idle');
  }, []);

  const handleScanAgain = useCallback(() => {
    setPlant(null);
    setState('scanning');
  }, []);

  const handleFileUpload = useCallback(() => {
    // Simulate identification from uploaded photo
    const result = getRandomPlant();
    setPlant(result);
    setState('results');
  }, []);

  if (state === 'scanning') {
    return <ScannerView onScanComplete={handleScanComplete} onCancel={handleCancel} />;
  }

  if (state === 'results' && plant) {
    return (
      <div className="max-w-2xl mx-auto">
        <ResultsPanel plant={plant} onScanAgain={handleScanAgain} />
      </div>
    );
  }

  // Idle state
  return (
    <div className="max-w-2xl mx-auto px-4 py-12 text-center">
      <div className="w-20 h-20 rounded-full bg-green-200/60 flex items-center justify-center mx-auto mb-6">
        <ScanLine size={40} className="text-green-700" />
      </div>

      <h1 className="text-3xl font-bold text-gray-800 mb-3">Identificador de Plantas</h1>
      <p className="text-gray-500 mb-10 max-w-md mx-auto">
        Usa la cámara para escanear una planta o sube una foto desde tu dispositivo para identificarla al instante.
      </p>

      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        {/* Camera button */}
        <button
          onClick={() => setState('scanning')}
          className="flex items-center justify-center gap-3 px-8 py-4 bg-green-600 hover:bg-green-700 text-white text-lg font-semibold rounded-full shadow-lg shadow-green-600/30 transition-colors"
        >
          <Camera size={22} />
          Escanear con cámara
        </button>

        {/* Upload button (FRQ-02: for desktop users) */}
        <button
          onClick={() => fileInputRef.current?.click()}
          className="flex items-center justify-center gap-3 px-8 py-4 border-2 border-green-600 text-green-700 text-lg font-semibold rounded-full hover:bg-green-50 transition-colors"
        >
          <Upload size={22} />
          Subir foto
        </button>

        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={handleFileUpload}
        />
      </div>

      <p className="mt-8 text-sm text-gray-400">
        La identificación es una simulaci��n en esta versión demo.
      </p>
    </div>
  );
}
