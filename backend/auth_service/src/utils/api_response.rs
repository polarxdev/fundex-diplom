use actix_web::{body::BoxBody, http::StatusCode, HttpResponse, Responder, ResponseError};
use serde::Serialize;
use std::fmt::Display;

#[derive(Debug, Serialize)]
pub struct ApiResponse {
    pub status_code: u16,
    pub body: String,
    #[serde(skip_serializing)]
    response_code: StatusCode,
}

impl ApiResponse {
    pub fn new(status_code: u16, body: String) -> Self {
        ApiResponse {
            status_code,
            body,
            response_code: StatusCode::from_u16(status_code).unwrap(),
        }
    }

    pub fn json<T: Serialize>(status_code: u16, body: &T) -> Self {
        let body_str = serde_json::to_string(body).unwrap();
        ApiResponse::new(status_code, body_str)
    }
}

impl Responder for ApiResponse {
    type Body = BoxBody;

    fn respond_to(self, _req: &actix_web::HttpRequest) -> HttpResponse<Self::Body> {
        HttpResponse::build(self.response_code)
            .content_type("application/json")
            .body(self.body)
    }
}

impl Display for ApiResponse {
    fn fmt(&self, f: &mut std::fmt::Formatter<'_>) -> std::fmt::Result {
        write!(f, "Error: {} \n Status Code: {}", self.body, self.status_code)
    }
}

impl ResponseError for ApiResponse {
    fn status_code(&self) -> StatusCode {
        self.response_code
    }

    fn error_response(&self) -> HttpResponse<BoxBody> {
        HttpResponse::build(self.response_code)
            .content_type("application/json")
            .body(self.body.clone())
    }
}