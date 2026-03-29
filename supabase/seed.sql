-- =============================================
-- DEPENDIENTE VIRTUAL — Datos Iniciales (Seed)
-- =============================================
-- Ejecuta DESPUÉS de schema.sql
-- Supabase Dashboard → SQL Editor → New Query → Run
-- =============================================

-- PRODUCTOS
-- =============================================
INSERT INTO products (name, slug, description, price, image_url, category, care_level, light, pet_safe, in_stock, featured) VALUES

-- Plantas de Interior
('Monstera Deliciosa', 'monstera-deliciosa',
 'Planta tropical de hojas grandes y perforadas, originaria de América Central. Ideal para interiores luminosos. Sus hojas desarrollan las características perforaciones al madurar.',
 29.99, 'https://images.unsplash.com/photo-1614594975525-e45190c55d0b?w=600&q=80',
 'plantas_interior', 'Medio', 'Luz Indirecta', false, true, true),

('Espatifilo', 'espatifilo',
 'Elegante planta de interior con flores blancas en forma de espata. Excelente purificadora de aire, ideal para espacios con poca luz natural.',
 18.50, 'https://images.unsplash.com/photo-1593691509543-c55fb32d8de5?w=600&q=80',
 'plantas_interior', 'Medio', 'Sombra', false, true, true),

('Pothos Dorado', 'pothos-dorado',
 'Planta colgante de fácil cuidado con hojas variegadas en verde y dorado. Crece rápido, purifica el aire y queda espectacular en estanterías.',
 9.99, 'https://images.unsplash.com/photo-1572688484438-313a56e6dc34?w=600&q=80',
 'plantas_interior', 'Bajo', 'Luz Indirecta', false, true, false),

('Sansevieria', 'sansevieria',
 'Conocida como lengua de suegra, es casi indestructible. Tolera poca luz, poco riego y purifica el aire incluso de noche.',
 14.99, 'https://images.unsplash.com/photo-1593691509543-c55fb32d8de5?w=600&q=80',
 'plantas_interior', 'Bajo', 'Sombra', false, true, false),

('Ficus Lyrata', 'ficus-lyrata',
 'El árbol de moda para interiores. Hojas grandes en forma de violín que aportan un toque escultórico a cualquier estancia.',
 45.00, 'https://images.unsplash.com/photo-1614594975525-e45190c55d0b?w=600&q=80',
 'plantas_interior', 'Alto', 'Luz Indirecta', false, true, false),

-- Plantas de Exterior
('Lavanda', 'lavanda',
 'Arbusto aromático mediterráneo con espigas de flores violetas. Resistente a la sequía, atrae polinizadores y repele plagas.',
 12.99, 'https://images.unsplash.com/photo-1611909023032-2d6b3134ecba?w=600&q=80',
 'plantas_exterior', 'Bajo', 'Sol Directo', true, true, true),

('Romero', 'romero',
 'Planta aromática mediterránea imprescindible en la cocina. Resistente, aromática y con bonitas flores azuladas en primavera.',
 4.99, 'https://images.unsplash.com/photo-1515586838455-8f8f940d6853?w=600&q=80',
 'plantas_exterior', 'Bajo', 'Sol Directo', true, true, false),

('Hortensia', 'hortensia',
 'Arbusto de flores espectaculares que cambian de color según el pH del suelo. Perfecta para zonas de semisombra en el jardín.',
 22.00, 'https://images.unsplash.com/photo-1611909023032-2d6b3134ecba?w=600&q=80',
 'plantas_exterior', 'Medio', 'Luz Indirecta', false, true, false),

('Jazmín Estrellado', 'jazmin-estrellado',
 'Trepadora de hoja perenne con flores blancas intensamente perfumadas. Ideal para cubrir pérgolas, vallas y muros.',
 15.99, 'https://images.unsplash.com/photo-1611909023032-2d6b3134ecba?w=600&q=80',
 'plantas_exterior', 'Bajo', 'Sol Directo', true, true, false),

-- Frutales
('Limonero Enano', 'limonero-enano',
 'Árbol frutal compacto que produce limones aromáticos durante todo el año. Perfecto para terrazas y balcones soleados.',
 35.00, 'https://images.unsplash.com/photo-1598512752271-33f913a5af13?w=600&q=80',
 'frutales', 'Medio', 'Sol Directo', true, true, true),

('Naranjo Enano', 'naranjo-enano',
 'Variedad compacta de naranjo ideal para maceta. Produce frutos pequeños y decorativos con un aroma espectacular en flor.',
 38.00, 'https://images.unsplash.com/photo-1598512752271-33f913a5af13?w=600&q=80',
 'frutales', 'Medio', 'Sol Directo', true, true, false),

('Fresal', 'fresal',
 'Planta de fresas perfecta para macetas, jardineras o huertos urbanos. Produce frutos dulces de primavera a otoño.',
 3.99, 'https://images.unsplash.com/photo-1598512752271-33f913a5af13?w=600&q=80',
 'frutales', 'Bajo', 'Sol Directo', true, true, false),

-- Sustratos
('Sustrato Universal Premium', 'sustrato-universal-premium',
 'Mezcla equilibrada de turba, perlita y compost. Ideal para la mayoría de plantas de interior y exterior. Bolsa de 20L.',
 8.95, 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=600&q=80',
 'sustratos', NULL, NULL, true, true, false),

('Sustrato para Cactus y Suculentas', 'sustrato-cactus-suculentas',
 'Mezcla muy drenante con arena, perlita y sustrato mineral. Evita el encharcamiento. Bolsa de 10L.',
 6.50, 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=600&q=80',
 'sustratos', NULL, NULL, true, true, false),

('Sustrato Ácido para Hortensias', 'sustrato-acido-hortensias',
 'Sustrato con pH bajo ideal para hortensias, azaleas, camelias y rododendros. Bolsa de 20L.',
 9.95, 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=600&q=80',
 'sustratos', NULL, NULL, true, true, false),

-- Macetas
('Maceta Cerámica Blanca 25cm', 'maceta-ceramica-blanca-25cm',
 'Maceta de cerámica esmaltada con orificio de drenaje. Diseño minimalista que combina con cualquier decoración.',
 24.99, 'https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=600&q=80',
 'macetas', NULL, NULL, true, true, true),

('Maceta Terracota 30cm', 'maceta-terracota-30cm',
 'Maceta clásica de barro cocido. Material poroso que favorece la transpiración de las raíces. Ideal para mediterráneas.',
 15.99, 'https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=600&q=80',
 'macetas', NULL, NULL, true, true, false),

('Maceta Colgante Macramé', 'maceta-colgante-macrame',
 'Soporte de macramé hecho a mano con maceta de cerámica incluida. Perfecto para pothos, helechos y plantas colgantes.',
 19.99, 'https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=600&q=80',
 'macetas', NULL, NULL, true, true, false),

-- Herramientas
('Kit Herramientas Jardín 5 piezas', 'kit-herramientas-jardin',
 'Set completo: pala de mano, rastrillo, tijera de podar, transplantador y guantes. Mangos ergonómicos de madera.',
 32.00, 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=600&q=80',
 'herramientas', NULL, NULL, true, true, true),

('Regadera Metálica 2L', 'regadera-metalica-2l',
 'Regadera de acero galvanizado con difusor desmontable. Diseño retro y funcional para interior y exterior.',
 18.50, 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=600&q=80',
 'herramientas', NULL, NULL, true, true, false),

('Pulverizador de Cobre 500ml', 'pulverizador-cobre-500ml',
 'Pulverizador fino para nebulizar plantas tropicales. Cuerpo de cobre con bomba de presión. Elegante y funcional.',
 11.99, 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=600&q=80',
 'herramientas', NULL, NULL, true, true, false);

-- INFORMACIÓN DE LA TIENDA
-- =============================================
INSERT INTO store_info (name, description, address, city, postal_code, latitude, longitude, phone, email, whatsapp, instagram, facebook, business_hours, summer_hours) VALUES
('Vivero Dependiente Virtual',
 'Tu vivero de confianza en Madrid. Más de 20 años cultivando y cuidando las mejores plantas para tu hogar y jardín.',
 'Calle del Vivero, 1',
 'Madrid',
 '28001',
 40.416775,
 -3.703790,
 '+34 912 345 678',
 'info@vivero.es',
 '+34 612 345 678',
 '@vivero_virtual',
 'ViveroVirtual',
 '{"lunes":"9:00-19:00","martes":"9:00-19:00","miercoles":"9:00-19:00","jueves":"9:00-19:00","viernes":"9:00-19:00","sabado":"9:00-14:00","domingo":"Cerrado"}',
 '{"lunes":"8:00-20:00","martes":"8:00-20:00","miercoles":"8:00-20:00","jueves":"8:00-20:00","viernes":"8:00-20:00","sabado":"9:00-15:00","domingo":"Cerrado"}'
);

-- POSTS DEL BLOG (ejemplo para Fase 2)
-- =============================================
INSERT INTO blog_posts (title, slug, excerpt, content, published, published_at) VALUES
('Cómo salvar tu orquídea en invierno', 'como-salvar-orquidea-invierno',
 'Guía completa para que tus orquídeas sobrevivan al frío y vuelvan a florecer en primavera.',
 'Las orquídeas son plantas tropicales que sufren especialmente durante el invierno. En esta guía te explicamos cómo protegerlas del frío, cuánto regarlas y qué errores evitar...',
 false, NULL),

('5 plantas de interior que purifican el aire', '5-plantas-purificadoras-aire',
 'Descubre qué plantas limpian el aire de tu casa según los estudios de la NASA.',
 'La NASA realizó un estudio sobre las plantas que mejor filtran toxinas del aire interior. Estas son las 5 más efectivas y fáciles de cuidar...',
 false, NULL);
