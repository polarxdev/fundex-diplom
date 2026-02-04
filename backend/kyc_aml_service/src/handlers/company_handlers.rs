use actix_web::{get, patch, post, web::{Data, Path}};

use crate::{models::company_docs_model::CompanyVerifyRequestModel, utils::{api_response::ApiResponse, app_state::AppState, company_upload_data::CompanyUploadData}};

#[post("/company")]
pub async fn req_verify_company(
    app_state: Data<AppState>,
    data: CompanyUploadData
) -> Result<ApiResponse, ApiResponse> {
    let service_req = CompanyVerifyRequestModel {
        company_id: data.company_id,
    };

    let res = app_state.company_service
        .req_verify_company(service_req, data.file_bytes)
        .await
        .map_err(|err| ApiResponse::new(400, err.to_string()))?;

    Ok(ApiResponse::json(200, &res))
}

#[get("/company/{id}")]
pub async fn get_req_status(
    app_state: Data<AppState>,
    path: Path<String>
) -> Result<ApiResponse, ApiResponse> {
    let status: crate::models::company_docs_model::CompanyReqStatus = app_state.company_service.get_req_status(path.into_inner())
        .await.map_err(|err| ApiResponse::new(400, err.to_string()))?;

    Ok(ApiResponse::json(200, &status))
}

#[patch("/company/{status}/{id}")]
pub async fn update_status(
    app_state: Data<AppState>,
    path: Path<(String, String)>
) -> Result<ApiResponse, ApiResponse> {
    let (status, id) = path.into_inner();

    match status.as_str() {
        "approved" => {
            let updated_req = app_state.company_service.approve_request(id)
                .await.map_err(|err| ApiResponse::new(400, err.to_string()))?;

            Ok(ApiResponse::json(200, &updated_req))
        },
        "denied" => {
            let updated_req = app_state.company_service.deny_request(id)
                .await.map_err(|err| ApiResponse::new(400, err.to_string()))?;

            Ok(ApiResponse::json(200, &updated_req))
        },
        _ => Ok(ApiResponse::new(400, format!("Unknown Status")))
    }
}