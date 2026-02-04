use diesel::{PgConnection, r2d2::{ConnectionManager, Pool}};

use crate::{models::investor_docs_model::{InvestorDocsModel, InvestorReqStatus, InvestorVerifyRequestModel}, repositories::investor_repository::InvestorRepository};

pub struct InvestorService {
    repo: InvestorRepository
}

impl InvestorService {
    pub fn new(pool: Pool<ConnectionManager<PgConnection>>) -> Self {
        Self { repo: InvestorRepository::new(pool) }
    }

    pub async fn req_verify_investor(&self, req_model: InvestorVerifyRequestModel, file_bytes: Vec<u8>) -> Result<InvestorDocsModel, String> {
        let public_url = self.repo.upload_image(file_bytes)
            .await.map_err(|err| err.to_string())?;

        self.repo.req_verify_investor(req_model.investor_id, public_url)
            .await.map_err(|err| err.to_string())
    }

    pub async fn get_req_status(&self, inv_id: String) -> Result<InvestorReqStatus, String> {
        self.repo.get_req_status(inv_id)
            .await.map_err(|err| err.to_string())
    }

    pub async fn approve_request(&self, inv_id: String) -> Result<InvestorReqStatus, String> {
        self.repo.approve_request(inv_id)
            .await.map_err(|err| err.to_string())
    }

    pub async fn deny_request(&self, inv_id: String) -> Result<InvestorReqStatus, String> {
        self.repo.deny_request(inv_id)
            .await.map_err(|err| err.to_string())
    }
}