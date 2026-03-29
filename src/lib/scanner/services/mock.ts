import { IPlantIdentifier, IdentificationResult } from './types';
import { getRandomPlant } from '@/data/plants';

/**
 * Mock implementation for testing and demo purposes.
 * Returns a random plant from the local data after a short delay.
 */
export class MockIdentifier implements IPlantIdentifier {
  async identify(_image: File | Blob): Promise<IdentificationResult> {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    const plant = getRandomPlant();
    
    return {
      plant: {
        ...plant,
        name: `${plant.name} (Simulado)`
      },
      confidence: 0.95
    };
  }
}
