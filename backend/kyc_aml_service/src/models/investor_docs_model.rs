use chrono::NaiveDateTime;
use diesel::{Selectable, prelude::{Insertable, Queryable}};
use serde::{Deserialize, Serialize};

use crate::schema::investor_request;

#[derive(Insertable, Serialize, Deserialize, Selectable, Queryable)]
#[diesel(table_name = investor_request)]
pub struct InvestorDocsModel {
    pub id: String,
    pub investor_id: String,
    pub file_url: String,
    pub status: String,
    pub created_at: NaiveDateTime
}

#[derive(Debug, Deserialize)]
pub struct InvestorVerifyRequestModel {
    pub investor_id: String,
}

#[derive(Debug, Deserialize, Serialize, Queryable, Selectable)]
#[diesel(table_name = investor_request)]
pub struct InvestorReqStatus {
    pub investor_id: String,
    pub status: String
}