import { IPlantIdentifier } from './types';
import { MockIdentifier } from './services/mock';
import { GeminiIdentifier } from './services/gemini';
import { PlantIdIdentifier } from './services/plantid';

export type IdentifierModel = 'mock' | 'gemini' | 'plantid';

export class IdentifierFactory {
  static create(model: IdentifierModel = 'mock'): IPlantIdentifier {
    switch (model) {
      case 'gemini': {
        const key = process.env.NEXT_PUBLIC_GEMINI_API_KEY;
        if (!key) throw new Error('Falta NEXT_PUBLIC_GEMINI_API_KEY');
        return new GeminiIdentifier(key);
      }
      
      case 'plantid': {
        const key = process.env.NEXT_PUBLIC_PLANTID_API_KEY;
        if (!key) throw new Error('Falta NEXT_PUBLIC_PLANTID_API_KEY');
        return new PlantIdIdentifier(key);
      }
      
      case 'mock':
      default:
        return new MockIdentifier();
    }
  }
}
