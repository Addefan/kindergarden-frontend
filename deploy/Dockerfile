FROM registry.gitlab.com/unienv/images/node:20-alpine as node

WORKDIR /app

COPY package.json .
COPY yarn.lock .

RUN yarn install

COPY . .

ENV NODE_ENV production
ARG API_URL
ENV API_URL $API_URL
ARG BACKEND_OAUTH_URL
ENV BACKEND_OAUTH_URL $BACKEND_OAUTH_URL
RUN yarn build
