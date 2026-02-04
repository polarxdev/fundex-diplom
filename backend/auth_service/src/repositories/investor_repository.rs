use diesel::{prelude::*, PgConnection, r2d2::{ConnectionManager, Pool}};
use uuid::Uuid;

use crate::{models::investor_models::InvestorModel, schema::investor::{self, email, id, password}};

pub struct InvestorRepository {
    pool: Pool<ConnectionManager<PgConnection>>
}

impl InvestorRepository {
    pub fn new(pool: Pool<ConnectionManager<PgConnection>>) -> Self {
        Self { pool }
    }

    pub async fn investor_register(&self, investor_email: String, investor_hash_pass: String) -> Result<InvestorModel, String> {
        let mut connection = self.pool.get()
            .map_err(|err| format!("Get DB pool error: {}", err))?;

        let new_investor: InvestorModel = InvestorModel {
            id: Uuid::new_v4().to_string(),
            email: investor_email,
            password: investor_hash_pass
        };

        diesel::insert_into(investor::table)
            .values(&new_investor)
            .get_result::<InvestorModel>(&mut connection)
            .map_err(|err| format!("Failed to register investor: {}", err))?;

        Ok(new_investor)
    }

    pub async fn investor_login(&self, investor_email: String, investor_hash_pass: String) -> Result<String, String> {
        let mut connection = self.pool.get()
            .map_err(|err| format!("Get DB pool error: {}", err))?;

        let investor_id = investor::table
            .filter(email.eq(investor_email))
            .filter(password.eq(investor_hash_pass))
            .select(id)
            .first::<String>(&mut connection)
            .map_err(|err| format!("Login investor error: {}", err))?;

        Ok(investor_id)
    }
}