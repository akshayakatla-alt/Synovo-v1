FROM node:22-alpine AS build
WORKDIR /app
RUN apk add --no-cache python3 make g++
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM node:22-alpine
WORKDIR /app
ENV NODE_ENV=production
COPY package*.json ./
RUN apk add --no-cache python3 make g++ \
    && npm ci --omit=dev \
    && apk del python3 make g++
COPY --from=build /app/dist ./dist
COPY server ./server
RUN mkdir -p /app/server/data/resumes /app/server/data/backups
EXPOSE 5000
CMD ["node", "server/src/index.js"]
