use diesel::{PgConnection, r2d2::{ConnectionManager, Pool}};

use crate::{services::{company_service::CompanyService, investor_service::InvestorService}, utils::nats_client::NatsContext};

pub struct AppState {
    pub pool: Pool<ConnectionManager<PgConnection>>,
    pub company_service: CompanyService,
    pub investor_service: InvestorService,
    pub nats: NatsContext
}