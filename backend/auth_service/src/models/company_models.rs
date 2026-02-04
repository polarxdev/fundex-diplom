use diesel::{Insertable, Queryable};
use serde::{Deserialize, Serialize};

use crate::schema::company;

#[derive(Insertable, Queryable, Serialize)]
#[diesel(table_name = company)]
pub struct CompanyModel {
    pub id: String,
    pub email: String,
    pub password: String
}

#[derive(Deserialize, Serialize, Clone)]
pub struct CompanyAuthModel {
   pub email: String,
   pub password: String,
}