use std::env;
use lazy_static::lazy_static;

lazy_static!{
    pub static ref ADDRESS: String = set_address();
    pub static ref PORT: u16 = set_port();
    pub static ref DATABASE_URL: String = set_database_url();
    pub static ref SECRET: String = set_secret();
    pub static ref INTERNAL: String = set_internal();
    pub static ref AUTH_SERVICE_URL: String = set_auth_url();
    pub static ref NATS_URL: String = set_nats_url();
    pub static ref SUPABASE_URL: String = set_supabase_url();
    pub static ref SUPABASE_API_KEY: String = set_supabase_api_key();
}

fn set_address() -> String {
    dotenv::dotenv().ok();
    env::var("ADDRESS").expect("ADDRESS must be set in .env file")
}

fn set_port() -> u16 {
    dotenv::dotenv().ok();
    env::var("KYC_SERVICE_PORT").unwrap_or("8080".to_owned())
    .parse::<u16>()
    .expect("Can't parse the port!")
}

fn set_database_url() -> String {
    dotenv::dotenv().ok();
    env::var("DATABASE_URL").expect("DATABASE_URL must be set in .env file")
}

fn set_secret() -> String {
    dotenv::dotenv().ok();
    env::var("JWT_SECRET").expect("JWT_SECRET must be set in .env file")
}

fn set_internal() -> String {
    dotenv::dotenv().ok();
    env::var("INTERNAL_SECRET").expect("INTERNAL_SECRET must be set in .env file")
}

fn set_auth_url() -> String {
    dotenv::dotenv().ok();
    env::var("AUTH_SERVICE_URL").expect("AUTH_SERVICE_URL must be set in .env file")
}

fn set_nats_url() -> String {
    dotenv::dotenv().ok();
    env::var("NATS_PUBLISHER_URL").expect("NATS_PUBLISHER_URL must be set in .env file")
}

fn set_supabase_url() -> String {
    dotenv::dotenv().ok();
    env::var("SUPABASE_URL").expect("SUPABASE_URL must be set in .env file")
}

fn set_supabase_api_key() -> String {
    dotenv::dotenv().ok();
    env::var("SUPABASE_API_KEY").expect("SUPABASE_API_KEY must be set in .env file")
}