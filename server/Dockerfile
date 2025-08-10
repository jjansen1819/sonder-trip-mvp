# Simple Dockerfile for the matching API
FROM node:18-alpine

WORKDIR /app

# Install dependencies (keep dev deps since we run ts-node)
COPY package.json ./
RUN npm install

# Copy only the server code
COPY server ./server

ENV PORT=4000
EXPOSE 4000

CMD ["npx", "ts-node", "--transpile-only", "server/index.ts"]
