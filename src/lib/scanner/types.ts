import { PlantData } from '@/types';

export interface IdentificationResult {
  plant: PlantData;
  confidence: number;
  rawResponse?: any; // Store the original API response for debugging
}

export interface IPlantIdentifier {
  identify(image: File | Blob): Promise<IdentificationResult>;
}
