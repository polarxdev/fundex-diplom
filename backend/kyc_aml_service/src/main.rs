use actix_cors::Cors;
use actix_web::{App, HttpServer, http::header, web::Data};
use kyc_aml_service::{config::config, db, errors::KycError, services::{company_service::CompanyService, investor_service::InvestorService}, utils::{self, app_state::AppState, nats_client::init_nats}};
use tracing_actix_web::TracingLogger;

#[actix_web::main]
async fn main() -> Result<(), KycError> {
    dotenv::dotenv().ok();

    let address = (utils::constants::ADDRESS).clone();
    let port = (utils::constants::PORT).clone();
    let db_url = (utils::constants::DATABASE_URL).clone();

    let pool = db::init_pool(db_url);

    let nats_url = (utils::constants::NATS_URL).clone();
    let nats_ctx = loop {
        match init_nats(&nats_url).await {
            Ok(ctx) => {
                println!("NATS and JetStream started succesfully!");
                break ctx;
            },
            Err(e) => {
                println!("NATS connected, but JetStream don't ready: {}. Retry after 2 sec...", e);
                tokio::time::sleep(std::time::Duration::from_secs(2)).await;
            }
        }
    };
    
    let company_service = CompanyService::new(pool.clone());
    let investor_service = InvestorService::new(pool.clone());

    let app_state = Data::new(AppState {
        pool: pool,
        company_service: company_service,
        investor_service: investor_service,
        nats: nats_ctx
    });

    HttpServer::new(move || {

        let cors = Cors::default()
            .allowed_origin("http://localhost:3001")
            .allowed_methods(vec!["GET", "POST", "PUT", "DELETE"])
            .allowed_headers(vec![header::AUTHORIZATION, header::ACCEPT, header::CONTENT_TYPE])
            .supports_credentials()
            .max_age(3600);

        App::new()
            .app_data(app_state.clone())
            .wrap(TracingLogger::default())
            .wrap(cors)
            .configure(config)
    })
    .bind((address, port))
    .map_err(|err| KycError {message: err.to_string()})?
    .run()
    .await
    .map_err(|err| KycError {message: err.to_string()})
}