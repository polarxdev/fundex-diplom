use actix_web::web;

use crate::handlers;

pub fn config(config: &mut web::ServiceConfig) {
    config.service(web::scope("/api/auth")
        .service(web::scope("/company")
            .service(handlers::company_handler::company_register)
            .service(handlers::company_handler::company_login)
        )
        .service(web::scope("/investor")
            .service(handlers::investor_handler::investor_register)
            .service(handlers::investor_handler::investor_login)
        )
    );
}