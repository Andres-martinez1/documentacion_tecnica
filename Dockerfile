FROM node:20-alpine

RUN npm install -g pnpm

WORKDIR /app

# Copiar solo lo necesario para cachear dependencias
COPY pnpm-lock.yaml package.json pnpm-workspace.yaml ./
COPY apps/docs/package.json apps/docs/
COPY packages/starlight-ion-theme/package.json packages/starlight-ion-theme/

# Instalar dependencias del monorepo
RUN pnpm install --frozen-lockfile

# Copiar el resto del código
COPY . .

# Exponer puerto
EXPOSE 4321

# Ejecutar el dev server del workspace "docs"
CMD ["pnpm", "--filter", "docs", "dev", "--host", "0.0.0.0"]
