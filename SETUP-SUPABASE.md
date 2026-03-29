# Configurar Supabase para Dependiente Virtual

## Paso 1: Crear proyecto en Supabase (5 min)

1. Ve a **https://supabase.com** y crea una cuenta (gratis)
2. Click en **"New Project"**
3. Rellena:
   - **Name:** `dependiente-virtual`
   - **Database Password:** elige una contraseña segura (guárdala)
   - **Region:** `West EU (Ireland)` (la más cercana a España)
4. Click en **"Create new project"** y espera ~2 minutos

## Paso 2: Copiar las keys (1 min)

1. En el dashboard de tu proyecto, ve a **Settings → API** (menú lateral)
2. Copia estos dos valores:
   - **Project URL** → algo como `https://abcdefgh.supabase.co`
   - **anon public key** → un string largo que empieza por `eyJ...`
3. Abre el archivo `.env.local` en la raíz del proyecto y pega:

```
NEXT_PUBLIC_SUPABASE_URL=https://abcdefgh.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJ...tu-key-aqui
```

## Paso 3: Crear las tablas (2 min)

1. En el dashboard, ve a **SQL Editor** (icono de terminal en el menú lateral)
2. Click en **"New Query"**
3. Abre el archivo `supabase/schema.sql` de este proyecto
4. Copia TODO el contenido y pégalo en el editor SQL
5. Click en **"Run"** (o Ctrl+Enter)
6. Deberías ver: `Success. No rows returned` — esto es correcto

## Paso 4: Insertar datos iniciales (1 min)

1. Sigue en **SQL Editor** → **"New Query"**
2. Abre el archivo `supabase/seed.sql`
3. Copia TODO el contenido y pégalo
4. Click en **"Run"**
5. Deberías ver: `Success. No rows returned`

## Paso 5: Verificar (1 min)

1. Ve a **Table Editor** (icono de tabla en el menú lateral)
2. Deberías ver 3 tablas: `products`, `store_info`, `blog_posts`
3. Haz click en `products` → deberías ver ~21 productos
4. Haz click en `store_info` → deberías ver 1 fila con los datos del vivero

## Paso 6: Arrancar la web

```bash
npm run dev
```

Abre http://localhost:3000 — la web ahora carga los datos desde Supabase.

---

## Gestionar contenido (para el dueño del vivero)

### Añadir un producto nuevo
1. Dashboard Supabase → **Table Editor** → `products`
2. Click **"Insert row"**
3. Rellena los campos (name, slug, price, category, etc.)
4. Click **"Save"**
5. El producto aparece automáticamente en la web

### Editar un producto
1. Click en la fila del producto en Table Editor
2. Edita los campos que quieras
3. Click **"Save"**

### Cambiar horarios
1. Table Editor → `store_info` → click en la fila
2. Edita el campo `business_hours` (formato JSON)
3. Click **"Save"**

### Marcar producto como destacado
1. Table Editor → `products` → encuentra el producto
2. Cambia `featured` a `true`
3. Aparecerá en la sección "Productos destacados" de la home

---

## Notas
- El **anon key** es segura para el frontend (solo permite LEER datos públicos)
- Para escribir/editar desde la web necesitarías autenticación (Fase futura)
- Por ahora, la gestión de contenido se hace directamente desde el dashboard de Supabase
- Los datos mock siguen funcionando como fallback si Supabase no está configurado
