import type { PlantData } from '../types';

export const plants: PlantData[] = [
  {
    id: 'monstera-deliciosa',
    scientific_name: 'Monstera deliciosa',
    common_name: 'Costilla de Adán',
    description:
      'Planta tropical de hojas grandes y perforadas, originaria de los bosques lluviosos de América Central. Es una de las plantas de interior más populares por su aspecto exótico y su fácil cuidado. Sus hojas desarrollan las características perforaciones al madurar.',
    image_url:
      'https://images.unsplash.com/photo-1614594975525-e45190c55d0b?w=800&q=80',
    care: {
      light: 'Luz Indirecta',
      water_frequency_days: 7,
      toxicity: true,
      temperature_range: '18-30°C',
    },
    recommendations: [
      {
        id: 'rec-m1',
        name: 'Maceta Cerámica Blanca 25cm',
        price: 24.99,
        image_url:
          'https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=400&q=80',
        type: 'maceta',
        reason: 'Tamaño ideal para su sistema radicular',
      },
      {
        id: 'rec-m2',
        name: 'Sustrato Universal Premium',
        price: 8.95,
        image_url:
          'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=400&q=80',
        type: 'sustrato',
        reason: 'Mezcla con buen drenaje para tropicales',
      },
      {
        id: 'rec-m3',
        name: 'Tutor de Musgo 60cm',
        price: 12.5,
        image_url:
          'https://images.unsplash.com/photo-1459411552884-841db9b3cc2a?w=400&q=80',
        type: 'complemento',
        reason: 'Soporte para su crecimiento trepador',
      },
      {
        id: 'rec-m4',
        name: 'Fertilizante Líquido Plantas Verdes',
        price: 6.75,
        image_url:
          'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=400&q=80',
        type: 'complemento',
        reason: 'Nutrición mensual para hojas grandes y sanas',
      },
    ],
  },
  {
    id: 'lavandula-angustifolia',
    scientific_name: 'Lavandula angustifolia',
    common_name: 'Lavanda',
    description:
      'Arbusto aromático mediterráneo conocido por sus espigas de flores violetas y su fragancia relajante. Muy resistente a la sequía y al calor, es perfecta para jardines soleados y borduras. Atrae polinizadores y repele plagas de forma natural.',
    image_url:
      'https://images.unsplash.com/photo-1611909023032-2d6b3134ecba?w=800&q=80',
    care: {
      light: 'Sol Directo',
      water_frequency_days: 14,
      toxicity: false,
      temperature_range: '10-35°C',
    },
    recommendations: [
      {
        id: 'rec-l1',
        name: 'Maceta Barro Terracota 30cm',
        price: 15.99,
        image_url:
          'https://images.unsplash.com/photo-1459411552884-841db9b3cc2a?w=400&q=80',
        type: 'maceta',
        reason: 'Material poroso ideal para drenaje mediterráneo',
      },
      {
        id: 'rec-l2',
        name: 'Sustrato Drenante Mediterráneo',
        price: 9.5,
        image_url:
          'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=400&q=80',
        type: 'sustrato',
        reason: 'Mezcla arenosa que evita encharcamiento',
      },
      {
        id: 'rec-l3',
        name: 'Romero (Rosmarinus officinalis)',
        price: 4.99,
        image_url:
          'https://images.unsplash.com/photo-1515586838455-8f8f940d6853?w=400&q=80',
        type: 'flor_relleno',
        reason: 'Compañera perfecta en jardín aromático',
      },
    ],
  },
  {
    id: 'spathiphyllum-wallisii',
    scientific_name: 'Spathiphyllum wallisii',
    common_name: 'Espatifilo',
    description:
      'Planta de interior elegante con hojas verde oscuro brillantes y flores blancas en forma de espata. Originaria de las selvas tropicales de Colombia y Venezuela, es excelente purificadora de aire. Perfecta para espacios con poca luz natural.',
    image_url:
      'https://images.unsplash.com/photo-1593691509543-c55fb32d8de5?w=800&q=80',
    care: {
      light: 'Sombra',
      water_frequency_days: 5,
      toxicity: true,
      temperature_range: '16-27°C',
    },
    recommendations: [
      {
        id: 'rec-s1',
        name: 'Maceta Decorativa Interior Blanca',
        price: 19.99,
        image_url:
          'https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=400&q=80',
        type: 'maceta',
        reason: 'Combina elegancia con la simplicidad de la planta',
      },
      {
        id: 'rec-s2',
        name: 'Sustrato Plantas de Interior',
        price: 7.95,
        image_url:
          'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=400&q=80',
        type: 'sustrato',
        reason: 'Retención de humedad óptima para espatifilos',
      },
      {
        id: 'rec-s3',
        name: 'Plato Recolector Cerámica 20cm',
        price: 5.5,
        image_url:
          'https://images.unsplash.com/photo-1459411552884-841db9b3cc2a?w=400&q=80',
        type: 'complemento',
        reason: 'Protege superficies del exceso de riego',
      },
      {
        id: 'rec-s4',
        name: 'Pulverizador de Cobre 500ml',
        price: 11.99,
        image_url:
          'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=400&q=80',
        type: 'complemento',
        reason: 'Humedad extra que adora esta planta tropical',
      },
    ],
  },
];

export function getRandomPlant(): PlantData {
  return plants[Math.floor(Math.random() * plants.length)];
}
