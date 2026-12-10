FROM debian:trixie-slim
RUN apt-get update && DEBIAN_FRONTEND=noninteractive apt-get install -y --no-install-recommends \
    php-cli php-mysql php-mbstring php-xml php-curl php-gd php-zip php-intl \
    mariadb-server-core mariadb-client-core ca-certificates && rm -rf /var/lib/apt/lists/*
WORKDIR /srv/ht
COPY server server
COPY vue server/public/vue
COPY deployment deployment
RUN mkdir -p server/storage/logs && chown www-data server/storage/logs && chmod 755 deployment/start.sh
ENV APP_NAME="浩天娱乐城" APP_ENV=preview APP_DEBUG=0 APP_URL=/ DB_HOST=127.0.0.1 DB_PORT=3317
USER www-data
CMD ["./deployment/start.sh"]
