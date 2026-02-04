use chrono::Utc;
use diesel::{prelude::*, PgConnection, r2d2::{ConnectionManager, Pool}};
use reqwest::{Client, header::{AUTHORIZATION, HeaderMap, HeaderValue}};
use uuid::Uuid;

use crate::{models::company_docs_model::{CompanyDocsModel, CompanyReqStatus}, schema::company_request::{self, company_id, dsl::*, id, status}, utils};

pub struct CompanyRepository {
    pool: Pool<ConnectionManager<PgConnection>>
}

impl CompanyRepository {
    pub fn new(pool: Pool<ConnectionManager<PgConnection>>) -> Self {
        Self { pool }
    }

    pub async fn req_verify_company(&self, com_id: String, url: String) -> Result<CompanyDocsModel, String> {
        let mut connection = self.pool.get()
            .map_err(|err| format!("Create verify request error: {}", err))?;

        let req = CompanyDocsModel {
            id: Uuid::new_v4().to_string(),
            company_id: com_id,
            file_url: url,
            status: "in progress".to_string(),
            created_at: Utc::now().naive_local()
        };

        let inserted_req = diesel::insert_into(company_request::table)
            .values(req)
            .get_result::<CompanyDocsModel>(&mut connection)
            .map_err(|err| format!("Create Request error: {}", err))?;

        Ok(inserted_req)
    }

    pub async fn get_req_status(&self, com_id: String) -> Result<CompanyReqStatus, String> {
        let mut connection = self.pool.get()
            .map_err(|err| format!("Get Investor Status error: {}", err))?;

        let req_status = company_request
            .filter(company_id.eq(com_id))
            .select((id, status))
            .get_result::<CompanyReqStatus>(&mut connection)
            .expect("Failed to load status");

        Ok(req_status)
    }

    pub async fn approve_request(&self, com_id: String) -> Result<CompanyReqStatus, String> {
        let mut connection = self.pool.get()
            .map_err(|err| format!("Get DB pool error: {}", err))?;

        diesel::update(company_request.filter(company_id.eq(com_id)))
            .set(status.eq("approved".to_string()))
            .returning((id, status))
            .get_result::<CompanyReqStatus>(&mut connection)
            .map_err(|err| format!("Failed to approve request: {}", err))       
    }

    pub async fn deny_request(&self, com_id: String) -> Result<CompanyReqStatus, String> {
        let mut connection = self.pool.get()
            .map_err(|err| format!("Get DB pool error: {}", err))?;

        diesel::update(company_request.filter(company_id.eq(com_id)))
            .set(status.eq("denied".to_string()))
            .returning((id, status))
            .get_result::<CompanyReqStatus>(&mut connection)
            .map_err(|err| format!("Failed to deny request: {}", err))       
    }

    pub async fn upload_image(&self, file_bytes: Vec<u8>) -> Result<String, String> {
        let client = Client::new();

        let unique_file_name = format!("{}", uuid::Uuid::new_v4());
        let supabase_url = utils::constants::SUPABASE_URL.clone();
        let url = format!("{}/storage/v1/object/company_docs/{}",
                supabase_url,
                unique_file_name
            );

        let mut headers = HeaderMap::new();
        let api_key = utils::constants::SUPABASE_API_KEY.clone();

        headers.insert(AUTHORIZATION, HeaderValue::from_str(&format!("Bearer {}", api_key)).unwrap());
        headers.insert("apikey", HeaderValue::from_str(&api_key).unwrap());
        headers.insert("Content-Type", HeaderValue::from_static("image/jpeg"));

        let response = client.post(url)
            .headers(headers)
            .body(file_bytes)
            .send()
            .await
            .map_err(|err| err.to_string())?;

        if response.status().is_success() {
            let public_url = format!("{}/storage/v1/object/public/company_docs/{}", 
                supabase_url, 
                unique_file_name
            );

            Ok(public_url)
        } else {
            Err(format!("Upload failed {:?}", response.text().await))
        }
    }
}