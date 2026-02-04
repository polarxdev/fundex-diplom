use actix_web::{get, patch, post, web::{Data, Path}};

use crate::{models::investor_docs_model::InvestorVerifyRequestModel, utils::{api_response::ApiResponse, app_state::AppState, investor_upload_data::InvestorUploadData}};

#[post("/investor")]
pub async fn req_verify_investor(
    app_state: Data<AppState>,
    data: InvestorUploadData
) -> Result<ApiResponse, ApiResponse> {
    let service_req = InvestorVerifyRequestModel {
        investor_id: data.investor_id,
    };

    let res = app_state.investor_service
        .req_verify_investor(service_req, data.file_bytes)
        .await
        .map_err(|err| ApiResponse::new(400, err.to_string()))?;

    Ok(ApiResponse::json(200, &res))
}

#[get("/investor/{id}")]
pub async fn get_req_status(
    app_state: Data<AppState>,
    path: Path<String>
) -> Result<ApiResponse, ApiResponse> {
    let status = app_state.investor_service.get_req_status(path.into_inner())
        .await.map_err(|err| ApiResponse::new(400, err.to_string()))?;

    Ok(ApiResponse::json(200, &status))
}

#[patch("/investor/{status}/{id}")]
pub async fn update_status(
    app_state: Data<AppState>,
    path: Path<(String, String)>
) -> Result<ApiResponse, ApiResponse> {
    let (status, id) = path.into_inner();

    match status.as_str() {
        "approved" => {
            let updated_req = app_state.investor_service.approve_request(id)
                .await.map_err(|err| ApiResponse::new(400, err.to_string()))?;

            Ok(ApiResponse::json(200, &updated_req))
        },
        "denied" => {
            let updated_req = app_state.investor_service.deny_request(id)
                .await.map_err(|err| ApiResponse::new(400, err.to_string()))?;

            Ok(ApiResponse::json(200, &updated_req))
        },
        _ => Ok(ApiResponse::new(400, format!("Unknown Status")))
    }
}