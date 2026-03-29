-- =============================================
-- DEPENDIENTE VIRTUAL — Schema de Supabase
-- =============================================
-- Copia y pega este script ENTERO en:
-- Supabase Dashboard → SQL Editor → New Query → Run
-- =============================================

-- 1. TABLA DE PRODUCTOS
-- =============================================
CREATE TABLE IF NOT EXISTS products (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name        TEXT NOT NULL,
  slug        TEXT UNIQUE NOT NULL,
  description TEXT,
  price       NUMERIC(10,2) NOT NULL DEFAULT 0,
  image_url   TEXT,
  category    TEXT NOT NULL CHECK (category IN (
    'plantas_interior','plantas_exterior','frutales',
    'sustratos','macetas','herramientas'
  )),
  care_level  TEXT CHECK (care_level IN ('Bajo','Medio','Alto')),
  light       TEXT CHECK (light IN ('Sombra','Luz Indirecta','Sol Directo')),
  pet_safe    BOOLEAN NOT NULL DEFAULT false,
  in_stock    BOOLEAN NOT NULL DEFAULT true,
  featured    BOOLEAN NOT NULL DEFAULT false,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at  TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Índices para filtros rápidos
CREATE INDEX IF NOT EXISTS idx_products_category ON products(category);
CREATE INDEX IF NOT EXISTS idx_products_slug ON products(slug);
CREATE INDEX IF NOT EXISTS idx_products_featured ON products(featured) WHERE featured = true;

-- Trigger para actualizar updated_at automáticamente
CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE OR REPLACE TRIGGER products_updated_at
  BEFORE UPDATE ON products
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at();

-- 2. TABLA DE INFORMACIÓN DE LA TIENDA
-- =============================================
CREATE TABLE IF NOT EXISTS store_info (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name            TEXT NOT NULL,
  description     TEXT,
  address         TEXT,
  city            TEXT,
  postal_code     TEXT,
  latitude        NUMERIC(9,6),
  longitude       NUMERIC(9,6),
  phone           TEXT,
  email           TEXT,
  whatsapp        TEXT,
  instagram       TEXT,
  facebook        TEXT,
  business_hours  JSONB NOT NULL DEFAULT '{}'::jsonb,
  summer_hours    JSONB DEFAULT '{}'::jsonb,
  created_at      TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at      TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE OR REPLACE TRIGGER store_info_updated_at
  BEFORE UPDATE ON store_info
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at();

-- 3. TABLA DE POSTS DEL BLOG (preparada para Fase 2)
-- =============================================
CREATE TABLE IF NOT EXISTS blog_posts (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title           TEXT NOT NULL,
  slug            TEXT UNIQUE NOT NULL,
  excerpt         TEXT,
  content         TEXT,
  cover_image_url TEXT,
  published       BOOLEAN NOT NULL DEFAULT false,
  published_at    TIMESTAMPTZ,
  created_at      TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at      TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_blog_posts_slug ON blog_posts(slug);
CREATE INDEX IF NOT EXISTS idx_blog_posts_published ON blog_posts(published, published_at DESC);

CREATE OR REPLACE TRIGGER blog_posts_updated_at
  BEFORE UPDATE ON blog_posts
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at();

-- 4. POLÍTICAS RLS (Row Level Security)
-- =============================================
-- Activamos RLS para seguridad, pero permitimos lectura pública
-- (el anon key solo podrá LEER, no escribir/borrar)

ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE store_info ENABLE ROW LEVEL SECURITY;
ALTER TABLE blog_posts ENABLE ROW LEVEL SECURITY;

-- Lectura pública para todos
CREATE POLICY "Products are viewable by everyone"
  ON products FOR SELECT
  USING (true);

CREATE POLICY "Store info is viewable by everyone"
  ON store_info FOR SELECT
  USING (true);

CREATE POLICY "Published blog posts are viewable by everyone"
  ON blog_posts FOR SELECT
  USING (published = true);

-- Escritura solo para usuarios autenticados (el admin del vivero)
CREATE POLICY "Authenticated users can manage products"
  ON products FOR ALL
  USING (auth.role() = 'authenticated')
  WITH CHECK (auth.role() = 'authenticated');

CREATE POLICY "Authenticated users can manage store info"
  ON store_info FOR ALL
  USING (auth.role() = 'authenticated')
  WITH CHECK (auth.role() = 'authenticated');

CREATE POLICY "Authenticated users can manage blog posts"
  ON blog_posts FOR ALL
  USING (auth.role() = 'authenticated')
  WITH CHECK (auth.role() = 'authenticated');
