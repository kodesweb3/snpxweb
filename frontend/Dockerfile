# SniperX static site — production build served by `serve`.
# Railway: set this directory (frontend) as the service Root Directory.

FROM node:20-bookworm-slim AS build
WORKDIR /app

# Install dependencies (NODE_ENV is unset here so devDependencies — craco,
# tailwind, postcss — are installed and the production build can run).
COPY package.json yarn.lock ./
RUN yarn install --frozen-lockfile

# Build the optimized production bundle.
COPY . .
RUN yarn build

# --- Runtime image -------------------------------------------------------
FROM node:20-bookworm-slim AS run
WORKDIR /app
ENV NODE_ENV=production

# `serve` hosts the static build and respects the PORT env var Railway sets.
RUN yarn global add serve@14
COPY --from=build /app/build ./build

EXPOSE 3000
CMD ["sh", "-c", "serve -s build -l ${PORT:-3000}"]
