# Plantilla Next.js (Web101)

Plantilla de partida con **Next.js** (App Router), **shadcn/ui**, **Tailwind CSS**, **Prisma** y **SQLite** por defecto para desarrollo local y prototipos.

## Requisitos

- Node.js 20+ (recomendado la LTS actual)
- npm (incluido con Node)

## Primer uso

1. Clona el repositorio e instala dependencias:

   ```bash
   npm install
   ```

   Tras instalar, se ejecuta `prisma generate` automáticamente (`postinstall`).

2. Configura la base de datos:

   ```bash
   cp .env.example .env
   ```

   Por defecto, `DATABASE_URL` apunta a un fichero SQLite en la carpeta `prisma/` (`dev.db`, relativo al schema).

3. Aplica las migraciones (crea o actualiza el fichero SQLite):

   ```bash
   npm run db:migrate
   ```

   Para un esquema rápido sin historial de migraciones (solo prototipos):

   ```bash
   npm run db:push
   ```

4. Arranca el servidor de desarrollo:

   ```bash
   npm run dev
   ```

   Abre [http://localhost:3000](http://localhost:3000).

## Scripts

| Script | Descripción |
|--------|-------------|
| `npm run dev` | Servidor de desarrollo (Turbopack) |
| `npm run build` | Compilación de producción |
| `npm run start` | Servidor de producción |
| `npm run lint` | ESLint |
| `npm run typecheck` | Comprobación de tipos TypeScript |
| `npm run format` | Formateo con Prettier |
| `npm run db:generate` | Regenera el cliente de Prisma |
| `npm run db:migrate` | Migraciones en desarrollo (`prisma migrate dev`) |
| `npm run db:push` | Sincroniza el schema sin migraciones (`db push`) |
| `npm run db:studio` | Abre Prisma Studio para inspeccionar datos |

## API de ejemplo

| Método y ruta | Descripción |
|---------------|-------------|
| `GET /api/health` | Comprueba que la API responde (sin base de datos). |
| `GET /api/example` | Lista registros del modelo de ejemplo y el total (`count`). |

Ejemplos en el navegador o con curl:

```bash
curl -s http://localhost:3000/api/health
curl -s http://localhost:3000/api/example
```

## Prisma y datos de ejemplo

- El schema está en [`prisma/schema.prisma`](prisma/schema.prisma).
- El cliente singleton para Next.js está en [`lib/prisma.ts`](lib/prisma.ts).
- El modelo `Example` sirve solo como referencia; puedes eliminarlo o sustituirlo por tus tablas.

Para crear filas de prueba, usa Prisma Studio (`npm run db:studio`) o un script de seed propio.

## Producción y base de datos

SQLite es adecuado para **desarrollo y demos**. En producción suele usarse **PostgreSQL**, **MySQL** u otro servidor gestionado. Cambia el `provider` y `DATABASE_URL` en el schema y variables de entorno según la [documentación de Prisma](https://www.prisma.io/docs/orm/reference/prisma-schema-reference).

## Componentes UI (shadcn)

Para añadir componentes:

```bash
npx shadcn@latest add button
```

Los componentes se instalan en `components/`. Uso típico:

```tsx
import { Button } from "@/components/ui/button";
```
