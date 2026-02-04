// @generated automatically by Diesel CLI.

diesel::table! {
    company_request (id) {
        id -> Varchar,
        company_id -> Varchar,
        file_url -> Text,
        status -> Varchar,
        created_at -> Timestamptz,
    }
}

diesel::table! {
    investor_request (id) {
        id -> Varchar,
        investor_id -> Varchar,
        file_url -> Text,
        status -> Varchar,
        created_at -> Timestamptz,
    }
}

diesel::allow_tables_to_appear_in_same_query!(
    company_request,investor_request,);
