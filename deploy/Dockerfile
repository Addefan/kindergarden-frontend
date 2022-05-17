FROM node:17-alpine as node

WORKDIR /app

COPY package.json .
COPY package-lock.json .

RUN npm ci

COPY . .

ENV NODE_ENV production
ARG API_URL
ENV API_URL $API_URL
RUN npm run build

FROM nginx:1.21-alpine

COPY --from=node /app/out /app/out
COPY deploy/host.conf /etc/nginx/conf.d/default.conf
