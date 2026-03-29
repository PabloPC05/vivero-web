import { GoogleGenerativeAI } from "@google/generative-ai";
import { IPlantIdentifier, IdentificationResult } from '../types';

export class GeminiIdentifier implements IPlantIdentifier {
  private genAI: GoogleGenerativeAI;

  constructor(apiKey: string) {
    this.genAI = GoogleGenerativeAI(apiKey);
  }

  async identify(image: File | Blob): Promise<IdentificationResult> {
    const model = this.genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
    
    const base64Data = await this.fileToGenerativePart(image);

    const prompt = `Identify this plant. Provide the answer in JSON format with the following fields: 
    "name" (common name), 
    "scientific_name", 
    "description" (brief), 
    "care_instructions" (short summary). 
    Use Spanish for the description and instructions.`;

    const result = await model.generateContent([prompt, base64Data]);
    const response = await result.response;
    const text = response.text();
    
    // Limpiar el texto si Gemini devuelve markdown (```json ... ```)
    const jsonStr = text.replace(/```json/g, '').replace(/```/g, '').trim();
    const parsed = JSON.parse(jsonStr);

    return {
      plant: {
        id: crypto.randomUUID(),
        slug: parsed.name.toLowerCase().replace(/\s+/g, '-'),
        name: parsed.name,
        description: parsed.description,
        category: 'plantas_interior',
        price: 0,
        image_url: '', // Gemini no devuelve URLs de imagen fácilmente
        in_stock: true,
        featured: false
      },
      confidence: 0.9, // Gemini no suele dar un score numérico directo así
      rawResponse: parsed
    };
  }

  private async fileToGenerativePart(file: File | Blob) {
    const base64Promise = new Promise<string>((resolve) => {
      const reader = new FileReader();
      reader.onloadend = () => resolve((reader.result as string).split(',')[1]);
      reader.readAsDataURL(file);
    });

    return {
      inlineData: {
        data: await base64Promise,
        mimeType: file.type || "image/jpeg",
      },
    };
  }
}
