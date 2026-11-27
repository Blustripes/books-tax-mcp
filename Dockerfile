FROM node:22-slim
WORKDIR /app
COPY package*.json ./
RUN npm install --omit=dev
COPY tsconfig.json ./
COPY src ./src
RUN npm install --no-save typescript @types/node @types/express && npx tsc && npm prune --omit=dev
ENV PORT=8080
CMD ["node", "dist/http.js"]
