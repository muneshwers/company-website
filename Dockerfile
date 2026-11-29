# ---- Build stage ----
# Node 24 ships npm 11, matching the npm that writes package-lock.json locally.
# (npm 10 rejects this lockfile in `npm ci` over an optional peer dependency.)
FROM node:24-slim AS build
WORKDIR /app

# git is needed for the GitHub-hosted svelte-carousel dependency
RUN apt-get update && apt-get install -y --no-install-recommends git ca-certificates \
    && rm -rf /var/lib/apt/lists/*

COPY package.json package-lock.json .npmrc ./
RUN npm ci

COPY . .
RUN npm run build && npm prune --omit=dev

# ---- Runtime stage ----
FROM node:24-slim
WORKDIR /app
ENV NODE_ENV=production

COPY --from=build /app/build ./build
COPY --from=build /app/node_modules ./node_modules
COPY --from=build /app/package.json ./package.json

# Cloud Run sets PORT (default 8080); adapter-node reads it automatically.
EXPOSE 8080
USER node
CMD ["node", "build"]
