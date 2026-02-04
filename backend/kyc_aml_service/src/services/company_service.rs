use diesel::{PgConnection, r2d2::{ConnectionManager, Pool}};

use crate::{models::company_docs_model::{CompanyDocsModel, CompanyReqStatus, CompanyVerifyRequestModel}, repositories::company_repository::CompanyRepository};

pub struct CompanyService {
    repo: CompanyRepository
}

impl CompanyService {
    pub fn new(pool: Pool<ConnectionManager<PgConnection>>) -> Self {
        Self { repo: CompanyRepository::new(pool) }
    }

    pub async fn req_verify_company(&self, req_model: CompanyVerifyRequestModel, file_bytes: Vec<u8>) -> Result<CompanyDocsModel, String> {
        let public_url = self.repo.upload_image(file_bytes)
            .await.map_err(|err| err.to_string())?;

        self.repo.req_verify_company(req_model.company_id, public_url)
            .await.map_err(|err| err.to_string())
    }

    pub async fn get_req_status(&self, inv_id: String) -> Result<CompanyReqStatus, String> {
        self.repo.get_req_status(inv_id)
            .await.map_err(|err| err.to_string())
    }

    pub async fn approve_request(&self, com_id: String) -> Result<CompanyReqStatus, String> {
        self.repo.approve_request(com_id)
            .await.map_err(|err| err.to_string())
    }

    pub async fn deny_request(&self, com_id: String) -> Result<CompanyReqStatus, String> {
        self.repo.deny_request(com_id)
            .await.map_err(|err| err.to_string())
    }
}