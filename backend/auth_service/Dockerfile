FROM rust:latest AS builder
WORKDIR /app
RUN apt-get update && apt-get install -y libpq-dev

COPY . .

RUN cargo build --release --package auth_service
RUN cargo install diesel_cli --no-default-features --features postgres

FROM debian:trixie
RUN apt-get update && apt-get install -y --no-install-recommends \
    ca-certificates libssl3 libpq5 libsasl2-2 curl \
    && rm -rf /var/lib/apt/lists/*

WORKDIR /app

COPY --from=builder /app/target/release/auth_service /usr/local/bin/auth_service
COPY --from=builder /usr/local/cargo/bin/diesel /usr/local/bin/diesel

COPY --from=builder /app/auth_service/migrations ./migrations
COPY --from=builder /app/auth_service/diesel.toml ./diesel.toml

EXPOSE 8080
CMD ["auth_service"]