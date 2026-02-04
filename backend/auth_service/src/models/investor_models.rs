use serde::{Deserialize, Serialize};
use diesel::{Insertable, Queryable};

use crate::schema::investor;

#[derive(Clone, Insertable, Queryable, Serialize)]
#[diesel(table_name = investor)]
pub struct InvestorModel {
   pub id: String,
   pub email: String,
   pub password: String
}

#[derive(Deserialize, Serialize, Debug)]
pub struct InvestorAuthModel {
   pub email: String,
   pub password: String,
}