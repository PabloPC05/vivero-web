'use client';

import { useState, useCallback, useRef } from 'react';
import { Camera, Upload, ScanLine, Loader2, Settings2, Check } from 'lucide-react';
import type { PlantData } from '@/types';
import ScannerView from '@/components/scanner/ScannerView';
import ResultsPanel from '@/components/scanner/ResultsPanel';
import MotionWrapper from '@/components/ui/MotionWrapper';
import { IdentifierFactory, IdentifierModel } from '@/lib/scanner/factory';

type ScannerState = 'idle' | 'scanning' | 'processing' | 'results';

export default function IdentificadorPage() {
  const [state, setState] = useState<ScannerState>('idle');
  const [plant, setPlant] = useState<PlantData | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [activeModel, setActiveModel] = useState<IdentifierModel>('mock');
  const [showSettings, setShowSettings] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleIdentification = useCallback(async (image: File | Blob) => {
    setState('processing');
    setError(null);
    
    try {
      const identifier = IdentifierFactory.create(activeModel);
      const result = await identifier.identify(image);
      setPlant(result.plant);
      setState('results');
    } catch (err: any) {
      console.error('Identification error:', err);
      setError(err.message || 'Error al identificar la planta. Revisa tus API Keys.');
      setState('idle');
    }
  }, [activeModel]);

  const handleScanComplete = useCallback((imageBlob: Blob) => {
    handleIdentification(imageBlob);
  }, [handleIdentification]);

  const handleCancel = useCallback(() => {
    setState('idle');
  }, []);

  const handleScanAgain = useCallback(() => {
    setPlant(null);
    setState('scanning');
  }, []);

  const handleFileUpload = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      handleIdentification(file);
    }
  }, [handleIdentification]);

  const models: { id: IdentifierModel; label: string; desc: string }[] = [
    { id: 'mock', label: 'Simulador (Demo)', desc: 'Sin coste, ideal para pruebas rápidas.' },
    { id: 'plantid', label: 'Plant.id (Real)', desc: 'Especializado en botánica, muy preciso.' },
    { id: 'gemini', label: 'Google Gemini (Real)', desc: 'IA multimodal de Google, gran contexto.' },
  ];

  return (
    <div className="pt-24 pb-20 min-h-[80vh] flex flex-col items-center justify-center relative">
      
      {/* Botón de Ajustes (Solo para la demo con el cliente) */}
      <div className="fixed top-24 right-4 z-40">
        <button 
          onClick={() => setShowSettings(!showSettings)}
          className="p-3 bg-white/80 backdrop-blur-md rounded-2xl shadow-lg border border-border text-foreground hover:bg-primary/10 transition-colors"
        >
          <Settings2 size={24} />
        </button>

        {showSettings && (
          <MotionWrapper
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="absolute top-14 right-0 w-72 bg-white rounded-3xl shadow-2xl border border-border p-6"
          >
            <h3 className="font-display font-bold text-lg mb-4">Motor de IA</h3>
            <div className="space-y-3">
              {models.map((m) => (
                <button
                  key={m.id}
                  onClick={() => {
                    setActiveModel(m.id);
                    setShowSettings(false);
                  }}
                  className={`w-full text-left p-3 rounded-2xl border-2 transition-all ${
                    activeModel === m.id 
                      ? 'border-primary bg-primary/5' 
                      : 'border-transparent bg-muted hover:bg-muted/80'
                  }`}
                >
                  <div className="flex justify-between items-center mb-1">
                    <span className="font-bold text-sm">{m.label}</span>
                    {activeModel === m.id && <Check size={16} className="text-primary" />}
                  </div>
                  <p className="text-[10px] text-muted-foreground leading-tight">{m.desc}</p>
                </button>
              ))}
            </div>
          </MotionWrapper>
        )}
      </div>

      {/* Resto de la página (igual que antes pero usando el activeModel seleccionado) */}
      {state === 'scanning' && (
        <div className="fixed inset-0 z-50 bg-black">
           <ScannerView onScanComplete={(data: any) => {
             if (data && typeof data === 'object' && 'name' in data) {
               setPlant(data);
               setState('results');
             } else {
               handleScanComplete(data);
             }
           }} onCancel={handleCancel} />
        </div>
      )}

      {state === 'processing' && (
        <MotionWrapper
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="flex flex-col items-center justify-center text-center p-8"
        >
          <div className="relative mb-8">
            <Loader2 size={80} className="text-primary animate-spin" />
            <ScanLine size={40} className="absolute inset-0 m-auto text-primary/50 animate-pulse" />
          </div>
          <h2 className="font-display text-3xl font-bold mb-4">Analizando con {activeModel === 'mock' ? 'IA' : activeModel}</h2>
          <p className="text-muted-foreground max-w-sm font-sans">
            Procesando imagen... esto puede tardar unos segundos dependiendo del modelo.
          </p>
        </MotionWrapper>
      )}

      {error && (
        <div className="max-w-md mx-auto bg-destructive/10 text-destructive px-6 py-4 rounded-2xl mb-8 border border-destructive/20 text-center">
          <p className="font-bold mb-1">Error</p>
          <p className="text-sm">{error}</p>
        </div>
      )}

      {state === 'results' && plant && (
        <MotionWrapper 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="w-full max-w-4xl px-4"
        >
          <ResultsPanel plant={plant} onScanAgain={handleScanAgain} />
        </MotionWrapper>
      )}

      {state === 'idle' && (
        <MotionWrapper
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-2xl mx-auto px-4 text-center"
        >
          <div className="w-24 h-24 rounded-3xl bg-primary/10 flex items-center justify-center mx-auto mb-8 shadow-inner">
            <ScanLine size={48} className="text-primary" />
          </div>

          <h1 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-6">
            Identificador Profesional
          </h1>
          <p className="text-muted-foreground text-lg mb-12 max-w-md mx-auto leading-relaxed font-sans">
            Sube una foto para comparar la precisión entre <strong>Plant.id</strong> y <strong>Google Gemini</strong>.
          </p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <button
              onClick={() => setState('scanning')}
              className="group flex items-center justify-center gap-3 px-10 py-5 bg-primary text-white text-lg font-bold rounded-full shadow-xl shadow-primary/20 hover:scale-105 active:scale-95 transition-all"
            >
              <Camera size={24} />
              Escanear con Cámara
            </button>

            <button
              onClick={() => fileInputRef.current?.click()}
              className="flex items-center justify-center gap-3 px-10 py-5 border-2 border-primary text-primary text-lg font-bold rounded-full hover:bg-primary/5 active:scale-95 transition-all"
            >
              <Upload size={24} />
              Subir Imagen
            </button>

            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handleFileUpload}
            />
          </div>

          <div className="mt-16 p-4 rounded-2xl bg-muted/50 border border-border inline-flex items-center gap-3 text-muted-foreground text-xs uppercase tracking-widest font-bold">
            <span className="w-2 h-2 rounded-full bg-secondary animate-pulse" />
            Motor activo: {activeModel}
          </div>
        </MotionWrapper>
      )}
    </div>
  );
}
