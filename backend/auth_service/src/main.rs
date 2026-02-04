use actix_cors::Cors;
use actix_web::http::header;
use actix_web::web::Data;
use actix_web::{App, HttpServer};
use auth_service::services::company_service::CompanyService;
use auth_service::services::investor_service::InvestorService;
use auth_service::utils::nats_client::init_nats;
use tracing_actix_web::TracingLogger;

use auth_service::{db, utils};
use auth_service::utils::app_state::AppState;
use auth_service::errors::AuthError;
use auth_service::config::config;

#[actix_web::main]
async fn main() -> Result<(), AuthError>{

    dotenv::dotenv().ok();

    let address = (utils::constants::ADDRESS).clone();
    let port = (utils::constants::PORT).clone();
    let db_url = (utils::constants::DATABASE_URL).clone();

    let pool = db::init_pool(db_url);

    let nats_url = (utils::constants::NATS_URL).clone();
    let nats_ctx = init_nats(&nats_url).await.expect("Failed to start NATS");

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
    .map_err(|err| AuthError {message: err.to_string()})?
    .run()
    .await
    .map_err(|err| AuthError { message: err.to_string() })
}