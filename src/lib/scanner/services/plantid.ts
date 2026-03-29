import { IPlantIdentifier, IdentificationResult } from '../types';

export class PlantIdIdentifier implements IPlantIdentifier {
  private apiKey: string;
  private apiUrl = 'https://plant.id/api/v3/identification';

  constructor(apiKey: string) {
    this.apiKey = apiKey;
  }

  async identify(image: File | Blob): Promise<IdentificationResult> {
    // Convert image to base64
    const base64Image = await this.fileToBase64(image);

    const response = await fetch(this.apiUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Api-Key': this.apiKey,
      },
      body: JSON.stringify({
        images: [base64Image],
        latitude: 40.416775, // Opcional: Madrid
        longitude: -3.703790,
        similar_images: true,
      }),
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(`Error de Plant.id: ${errorData.message || response.statusText}`);
    }

    const data = await response.json();
    
    // Mapear el primer resultado de Plant.id a nuestro formato PlantData
    const suggestion = data.result.classification.suggestions[0];
    
    return {
      plant: {
        id: crypto.randomUUID(),
        slug: suggestion.name.toLowerCase().replace(/\s+/g, '-'),
        name: suggestion.name,
        description: `Identificado por Plant.id con un ${Math.round(suggestion.probability * 100)}% de probabilidad.`,
        category: 'plantas_interior', // Valor por defecto
        price: 0,
        image_url: suggestion.similar_images?.[0]?.url || '',
        in_stock: true,
        featured: false
      },
      confidence: suggestion.probability,
      rawResponse: data
    };
  }

  private fileToBase64(file: File | Blob): Promise<string> {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => {
        const base64String = reader.result as string;
        // Quitar el prefijo "data:image/...;base64,"
        resolve(base64String.split(',')[1]);
      };
      reader.onerror = error => reject(error);
    });
  }
}
