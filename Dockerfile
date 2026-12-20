# Sitio estático de Llave (export de Next.js) servido con un servidor Node mínimo.
FROM node:24-alpine AS build
WORKDIR /app
RUN npm install -g pnpm@12.29.0
COPY package.json pnpm-lock.yaml ./
RUN pnpm install --frozen-lockfile
COPY . .
RUN pnpm build

FROM node:24-alpine
WORKDIR /app
COPY --from=build /app/out ./out
COPY --from=build /app/scripts/serve-static.mjs ./scripts/serve-static.mjs
ENV PORT=3000
EXPOSE 3000
CMD ["node", "scripts/serve-static.mjs"]
