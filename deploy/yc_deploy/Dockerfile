FROM node:16-alpine as node

RUN echo $AWS_DEFAULT_REGION  # проверяем, что переменные видны при сборке

# Установка зависимостей для awscli
RUN apk update && apk add --no-cache curl python3 py3-pip && \
    pip install --upgrade pip && \
    pip install --upgrade awscli

RUN aws --version

# Сборка проекта
WORKDIR /app

COPY package.json .
COPY yarn.lock .

RUN yarn install

COPY . .

# Переменные нужно также прокинуть в .gitlab-ci.yml при сборке образа
ARG AWS_ACCESS_KEY_ID
ARG AWS_DEFAULT_REGION
ARG AWS_SECRET_ACCESS_KEY

ENV NODE_ENV production
ARG API_URL
ARG BACKEND_OAUTH_URL
ENV API_URL $API_URL
ENV BACKEND_OAUTH_URL $BACKEND_OAUTH_URL
RUN npm run build

# Копирование файлов в бакет и удаление загруженных ранее
RUN aws --endpoint-url=https://storage.yandexcloud.net s3 rm --recursive s3://kindergarden
RUN aws --endpoint-url=https://storage.yandexcloud.net s3 cp --recursive out/ s3://kindergarden/