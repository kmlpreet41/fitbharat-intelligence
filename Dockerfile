# FitBharat — single-stage Node image (Express serves both the API and the static frontend)
FROM node:18-alpine

WORKDIR /app

# Install dependencies first (better layer caching)
COPY package*.json ./
RUN npm install --omit=dev

# Copy app source
COPY server.js ./
COPY public ./public

# Never bake secrets into the image — ANTHROPIC_API_KEY is injected at runtime
# (docker run -e / ECS task def / App Runner env vars / etc.)
ENV NODE_ENV=production
EXPOSE 8080

CMD ["node", "server.js"]