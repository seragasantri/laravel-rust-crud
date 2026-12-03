use laravel::inertia::{self, Page, props};
use laravel::prelude::*;

use crate::models::{Todo, User};

#[laravel::auth::page(home)]
pub async fn show(Authenticated(user): Authenticated<User>) -> laravel::Result<Page> {
    let total = user.todos().count().await?;
    let completed = user.todos().filter(Todo::completed.eq(true)).count().await?;

    let recent = user
        .todos()
        .order_by(Todo::created_at.desc())
        .order_by(Todo::id.desc())
        .limit(5)
        .get()
        .await?;

    Ok(inertia::render("Dashboard", props! { total, completed, recent }))
}
