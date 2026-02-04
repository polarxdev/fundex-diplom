use diesel::{prelude::*, PgConnection, r2d2::{ConnectionManager, Pool}};
use uuid::Uuid;

use crate::{models::company_models::CompanyModel, schema::company::{self, email, id, password}};

pub struct CompanyRepository {
    pool: Pool<ConnectionManager<PgConnection>>,
}

impl CompanyRepository {
    pub fn new(pool: Pool<ConnectionManager<PgConnection>>) -> Self {
        Self { pool }
    }

    pub async fn company_register(&self, company_email: String, company_hashed_password: String) -> Result<CompanyModel, String> {
        let mut connection = self.pool.get()
            .map_err(|err| format!("Get DB pool error: {}", err))?;

        let new_company: CompanyModel = CompanyModel {
            id: Uuid::new_v4().to_string(),
            email: company_email,
            password: company_hashed_password
        };

        diesel::insert_into(company::table)
            .values(&new_company)
            .get_result::<CompanyModel>(&mut connection)
            .map_err(|err| format!("Failed to register company: {}", err))
    }

    pub async fn company_login(&self, company_email: String, company_password: String) -> Result<String, String> {
        let mut connection = self.pool.get()
            .map_err(|err| format!("Get DB pool error: {}", err))?;

        let company_id = company::table
            .filter(email.eq(company_email))
            .filter(password.eq(company_password))
            .select(id)
            .first::<String>(&mut connection)
            .map_err(|err| format!("Login company error: {}", err))?;

        Ok(company_id)
    }
}