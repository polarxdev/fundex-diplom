use actix_web::{post, web};

use crate::{models::company_models::CompanyAuthModel, utils::{api_response::ApiResponse, app_state::AppState}};

#[post("/register")]
pub async fn company_register(
    app_state: web::Data<AppState>,
    register_json: web::Json<CompanyAuthModel>
) -> Result<ApiResponse, ApiResponse> {
    let new_company = app_state.company_service.register_company(register_json.into_inner())
        .await.map_err(|err| ApiResponse::new(400, err.to_string()))?;

    Ok(ApiResponse::json(200, &new_company))
}

#[post("/login")]
pub async fn company_login(
    app_state: web::Data<AppState>,
    login_json: web::Json<CompanyAuthModel>
) -> Result<ApiResponse, ApiResponse> {
    let token = app_state.company_service.login_company(login_json.into_inner())
        .await.map_err(|err| ApiResponse::new(400, err.to_string()))?;

    Ok(ApiResponse::new(200, format!("{{ 'token':'{}' }}", token)))
}