FROM node:24-alpine3.22 AS build
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

FROM node:24-alpine3.22
WORKDIR /app
ENV NODE_ENV=production
COPY --from=build /app/package.json ./package.json
COPY --from=build /app/dist ./dist
RUN npm install --omit=dev
EXPOSE 3000 8877
CMD ["npm", "run", "start:prod"]
