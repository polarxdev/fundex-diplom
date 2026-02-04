use actix_multipart::Multipart;
use actix_web::{dev::Payload, FromRequest, HttpRequest, Error};
use futures_util::{StreamExt, TryStreamExt};
use std::pin::Pin;
use futures_util::future::Future;

pub struct InvestorUploadData {
    pub investor_id: String,
    pub file_bytes: Vec<u8>,
}

impl FromRequest for InvestorUploadData {
    type Error = Error;
    type Future = Pin<Box<dyn Future<Output = Result<Self, Self::Error>>>>;

    fn from_request(req: &HttpRequest, payload: &mut Payload) -> Self::Future {
        let mut multipart = Multipart::new(req.headers(), payload.take());

        Box::pin(async move {
            let mut investor_id = String::new();
            let mut file_bytes = Vec::new();

            while let Ok(Some(mut field)) = multipart.try_next().await {
                let cd = field.content_disposition();
                let name = cd.and_then(|c| c.get_name()).unwrap_or("");

                match name {
                    "investor_id" => {
                        while let Some(chunk) = field.next().await {
                            let data = chunk?;
                            investor_id.push_str(std::str::from_utf8(&data).unwrap_or(""));
                        }
                    },
                    "file" => {
                        while let Some(chunk) = field.next().await {
                            let data = chunk?;
                            file_bytes.extend_from_slice(&data);
                        }
                    },
                    _ => {}
                }
            }

            if investor_id.is_empty() || file_bytes.is_empty() {
                return Err(actix_web::error::ErrorBadRequest("Missing data"));
            }

            Ok(InvestorUploadData { investor_id, file_bytes })
        })
    }
}