use diesel::{pg::PgConnection, r2d2::{self, ConnectionManager}};

pub type DBPool = r2d2::Pool<ConnectionManager<PgConnection>>;

pub fn init_pool(db_url: String) -> DBPool {
    let manager = ConnectionManager::<PgConnection>::new(db_url);

    r2d2::Pool::builder()
        .max_size(10)
        .build(manager)
        .expect("Pool creation error")
}