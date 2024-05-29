FROM ds_frontend:latest

# Установка зависимостей для awscli
RUN apk update && apk add --no-cache curl python3 py3-pip && \
    pip install --upgrade pip --break-system-packages && \
    pip install --upgrade awscli --break-system-packages

# Переменные нужно также прокинуть в .gitlab-ci.yml при сборке образа
ARG AWS_ACCESS_KEY_ID
ARG AWS_DEFAULT_REGION
ARG AWS_SECRET_ACCESS_KEY

# Копирование файлов в бакет и удаление загруженных ранее
RUN aws --endpoint-url=https://storage.yandexcloud.net s3 rm --recursive s3://kindergarden
RUN aws --endpoint-url=https://storage.yandexcloud.net s3 cp --recursive dist/ s3://kindergarden/