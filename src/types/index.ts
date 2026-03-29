export type CareLevel = 'Bajo' | 'Medio' | 'Alto';
export type LightRequirement = 'Sombra' | 'Luz Indirecta' | 'Sol Directo';

export interface ProductRecommendation {
  id: string;
  name: string;
  price: number;
  image_url: string;
  type: 'complemento' | 'sustrato' | 'maceta' | 'flor_relleno';
  reason: string;
}

export interface PlantData {
  id: string;
  scientific_name: string;
  common_name: string;
  description: string;
  image_url: string;
  care: {
    light: LightRequirement;
    water_frequency_days: number;
    toxicity: boolean;
    temperature_range: string;
  };
  recommendations: ProductRecommendation[];
}

export type AppView = 'home' | 'scanning' | 'results';

// Catalog types
export type ProductCategory =
  | 'plantas_interior'
  | 'plantas_exterior'
  | 'frutales'
  | 'sustratos'
  | 'macetas'
  | 'herramientas';

export const CATEGORY_LABELS: Record<ProductCategory, string> = {
  plantas_interior: 'Plantas de Interior',
  plantas_exterior: 'Plantas de Exterior',
  frutales: 'Frutales',
  sustratos: 'Sustratos',
  macetas: 'Macetas',
  herramientas: 'Herramientas',
};

export interface Product {
  id: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  image_url: string;
  category: ProductCategory;
  care_level: CareLevel | null;
  light: LightRequirement | null;
  pet_safe: boolean;
  in_stock: boolean;
}

export interface StoreInfo {
  name: string;
  address: string;
  latitude: number;
  longitude: number;
  phone: string;
  email: string;
  whatsapp: string;
  business_hours: Record<string, string>;
}
