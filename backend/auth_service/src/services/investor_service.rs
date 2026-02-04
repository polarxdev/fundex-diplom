use diesel::{PgConnection, r2d2::{ConnectionManager, Pool}};
use sha256::digest;

use crate::{models::investor_models::{InvestorAuthModel, InvestorModel}, repositories::investor_repository::InvestorRepository, utils::jwt::encode_jwt};

pub struct InvestorService {
    repo: InvestorRepository
}

impl InvestorService {
    pub fn new(pool: Pool<ConnectionManager<PgConnection>>) -> Self {
        Self { repo: InvestorRepository::new(pool) }
    }

    pub async fn investor_register(&self, registration_data: InvestorAuthModel) -> Result<InvestorModel, String> {
        let hashed_password = digest(registration_data.password);

        let new_investor = self.repo.investor_register(
            registration_data.email,
            hashed_password)
            .await.map_err(|err| format!("Investor Registration Error: {}", err))?;

        Ok(new_investor)
    }

    pub async fn investor_login(&self, login_data: InvestorAuthModel) -> Result<String, String> {
        let hashed_password = digest(login_data.password);

        let investor_id = self.repo.investor_login(login_data.email.clone(), hashed_password)
            .await.map_err(|err| format!("Investor Login Error: {}", err))?;

        let token = encode_jwt(login_data.email, investor_id, "investor".to_string())
            .map_err(|err| format!("Encode token error: {}", err))?;

        Ok(token)
    }
}