use actix_web::web;

use crate::{handlers};

pub fn config(config: &mut web::ServiceConfig) {
    config.service(web::scope("/api/v1")
        .service(web::scope("/req")
            .service(handlers::investor_handlers::req_verify_investor)
            .service(handlers::company_handlers::req_verify_company)
            .service(handlers::investor_handlers::get_req_status)
            .service(handlers::company_handlers::get_req_status)
            .service(handlers::investor_handlers::update_status)
            .service(handlers::company_handlers::update_status)
        )
    );
}