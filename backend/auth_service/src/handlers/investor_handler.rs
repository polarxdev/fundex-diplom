use actix_web::{post, web::{Data, Json}};

use crate::{models::investor_models::InvestorAuthModel, utils::{api_response::ApiResponse, app_state::AppState}};

#[post("/register")]
pub async fn investor_register(
    app_state: Data<AppState>,
    register_json: Json<InvestorAuthModel>
) -> Result<ApiResponse, ApiResponse> {
    let new_investor = app_state.investor_service.investor_register(register_json.into_inner())
        .await.map_err(|err| ApiResponse::new(400, err.to_string()))?;

    Ok(ApiResponse::json(200, &new_investor))
}

#[post("/login")]
pub async fn investor_login(
    app_state: Data<AppState>,
    login_json: Json<InvestorAuthModel>
) -> Result<ApiResponse, ApiResponse> {
    let token = app_state.investor_service.investor_login(login_json.into_inner())
        .await.map_err(|err| ApiResponse::new(400, err.to_string()))?;

    Ok(ApiResponse::new(200, format!("{{ 'token':'{}' }}", token)))
}