import { createClient } from './server';
import { createStaticClient } from './static';
import { mockProducts } from '@/data/products';
import type { Product, StoreInfo } from '@/types';

const isSupabaseConfigured =
  !!process.env.NEXT_PUBLIC_SUPABASE_URL &&
  !!process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_DEFAULT_KEY &&
  !process.env.NEXT_PUBLIC_SUPABASE_URL.includes('your-project');

// ---- PRODUCTS ----

export async function getProducts(filters?: {
  categoria?: string;
  luz?: string;
  mascotas?: string;
}): Promise<Product[]> {
  if (!isSupabaseConfigured) {
    return filterMockProducts(filters);
  }

  const supabase = createStaticClient();
  let query = supabase.from('products').select('*').order('created_at', { ascending: false });

  if (filters?.categoria) {
    query = query.eq('category', filters.categoria);
  }
  if (filters?.luz) {
    query = query.eq('light', filters.luz);
  }
  if (filters?.mascotas === 'true') {
    query = query.eq('pet_safe', true);
  }

  const { data, error } = await query;

  if (error) {
    console.error('Supabase error fetching products:', error);
    return filterMockProducts(filters);
  }

  return data as Product[];
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  if (!isSupabaseConfigured) {
    return mockProducts.find((p) => p.slug === slug) ?? null;
  }

  const supabase = createStaticClient();
  const { data, error } = await supabase
    .from('products')
    .select('*')
    .eq('slug', slug)
    .single();

  if (error) {
    console.error('Supabase error fetching product:', error);
    return mockProducts.find((p) => p.slug === slug) ?? null;
  }

  return data as Product;
}

export async function getFeaturedProducts(): Promise<Product[]> {
  if (!isSupabaseConfigured) {
    return mockProducts.filter((_, i) => i < 4);
  }

  const supabase = createStaticClient();
  const { data, error } = await supabase
    .from('products')
    .select('*')
    .eq('featured', true)
    .order('created_at', { ascending: false })
    .limit(6);

  if (error) {
    console.error('Supabase error fetching featured:', error);
    return mockProducts.filter((_, i) => i < 4);
  }

  return data as Product[];
}

// Uses static client (no cookies) — safe for generateStaticParams at build time
export async function getAllProductSlugs(): Promise<string[]> {
  if (!isSupabaseConfigured) {
    return mockProducts.map((p) => p.slug);
  }

  const supabase = createStaticClient();
  const { data, error } = await supabase.from('products').select('slug');

  if (error) {
    console.error('Supabase error fetching slugs:', error);
    return mockProducts.map((p) => p.slug);
  }

  return data.map((p: { slug: string }) => p.slug);
}

// ---- STORE INFO ----

export async function getStoreInfo(): Promise<StoreInfo | null> {
  if (!isSupabaseConfigured) {
    return null;
  }

  const supabase = await createClient();
  const { data, error } = await supabase
    .from('store_info')
    .select('*')
    .limit(1)
    .single();

  if (error) {
    console.error('Supabase error fetching store info:', error);
    return null;
  }

  return data as StoreInfo;
}

// ---- HELPERS ----

function filterMockProducts(filters?: {
  categoria?: string;
  luz?: string;
  mascotas?: string;
}): Product[] {
  let products = mockProducts;
  if (filters?.categoria) {
    products = products.filter((p) => p.category === filters.categoria);
  }
  if (filters?.luz) {
    products = products.filter((p) => p.light === filters.luz);
  }
  if (filters?.mascotas === 'true') {
    products = products.filter((p) => p.pet_safe);
  }
  return products;
}
