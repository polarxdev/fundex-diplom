use diesel::{PgConnection, r2d2::{ConnectionManager, Pool}};
use sha256::digest;

use crate::{models::company_models::{CompanyAuthModel, CompanyModel}, repositories::company_repository::CompanyRepository, utils::jwt::encode_jwt};

pub struct CompanyService {
    repo: CompanyRepository,
}

impl CompanyService {
    pub fn new(pool: Pool<ConnectionManager<PgConnection>>) -> Self {
        Self { repo: CompanyRepository::new(pool) }
    }

    pub async fn register_company(&self, registration_data: CompanyAuthModel) -> Result<CompanyModel, String> {
        let hashed_password = digest(registration_data.password);

        let new_company = self.repo.company_register(
            registration_data.email,
            hashed_password
        ).await?;

        Ok(new_company)
    }

    pub async fn login_company(&self, login_data: CompanyAuthModel) -> Result<String, String> {
        let hashed_password = digest(login_data.password);

        let company_id = self.repo.company_login(
            login_data.email.clone(),
            hashed_password
        ).await?;

        let token = encode_jwt(login_data.email, company_id, "company".to_string())
            .map_err(|err| format!("Encode token error: {}", err))?;

        Ok(token)
    }
}