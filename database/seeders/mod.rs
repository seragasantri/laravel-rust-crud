use laravel::db::seeder;
use laravel::model::create;

use crate::models::{Todo, User};

#[seeder(default, without_events)]
pub async fn database() -> laravel::Result<()> {
    let admin = create!(User::factory().admin() {
        name: "Test User",
        email: "test@example.com",
    })
    .await?;

    Todo::factory().count(3).for_(Todo::user, &admin).create().await?;
    Todo::factory()
        .completed()
        .count(2)
        .for_(Todo::user, &admin)
        .create()
        .await?;

    User::factory().count(5).create().await?;

    Ok(())
}
