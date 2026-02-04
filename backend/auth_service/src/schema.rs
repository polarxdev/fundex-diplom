// @generated automatically by Diesel CLI.

diesel::table! {
    company (id) {
        id -> Varchar,
        email -> Varchar,
        password -> Varchar,
    }
}

diesel::table! {
    investor (id) {
        id -> Varchar,
        email -> Varchar,
        password -> Varchar,
    }
}

diesel::allow_tables_to_appear_in_same_query!(
    company,investor,);
