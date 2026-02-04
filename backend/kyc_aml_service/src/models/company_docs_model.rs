use chrono::NaiveDateTime;
use diesel::{Selectable, prelude::{Insertable, Queryable}};
use serde::{Deserialize, Serialize};

use crate::schema::company_request;

#[derive(Insertable, Serialize, Deserialize, Selectable, Queryable)]
#[diesel(table_name = company_request)]
pub struct CompanyDocsModel {
    pub id: String,
    pub company_id: String,
    pub file_url: String,
    pub status: String,
    pub created_at: NaiveDateTime
}

#[derive(Debug, Deserialize)]
pub struct CompanyVerifyRequestModel {
    pub company_id: String,
}

#[derive(Debug, Deserialize, Serialize, Queryable)]
#[diesel(table_name = company_request)]
pub struct CompanyReqStatus {
    pub company_id: String,
    pub status: String
}