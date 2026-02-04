use async_nats::jetstream;
use std::time::Duration;

pub struct NatsContext {
    pub client: async_nats::Client,
    pub js: jetstream::Context,
}

pub async fn init_nats(url: &str) -> Result<NatsContext, async_nats::Error> {
    println!("url: {url}");
    let client = async_nats::ConnectOptions::new()
        .retry_on_initial_connect()
        .request_timeout(Some(std::time::Duration::from_secs(5)))
        .max_reconnects(10)
        .reconnect_delay_callback(|attempts| {
            println!("Try to reconnect №{}", attempts);
            std::time::Duration::from_secs(2)
        })
        .connect(url)
        .await?;

    tokio::time::sleep(std::time::Duration::from_secs(1)).await;

    let js = jetstream::new(client.clone());

    setup_streams(&js).await?;

    Ok(NatsContext { client, js })
}

async fn setup_streams(js: &jetstream::Context) -> Result<(), async_nats::Error> {
    js.get_or_create_stream(jetstream::stream::Config {
        name: "AUTH_STREAM".to_string(),
        subjects: vec!["auth.>".to_string()],
        max_age: Duration::from_secs(60 * 60 * 24 * 7),
        ..Default::default()
    }).await?;

    Ok(())
}