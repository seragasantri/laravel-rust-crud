use laravel::model::update;
use laravel::prelude::*;

use crate::models::{Todo, TodoPolicy, User};

pub async fn store(Authenticated(user): Authenticated<User>, mut todo: Todo) -> laravel::Result<Redirect> {
    user.authorize(TodoPolicy::update, &todo).await?;

    update!(todo { completed: true }).await?;

    Ok(Redirect::back())
}

pub async fn destroy(Authenticated(user): Authenticated<User>, mut todo: Todo) -> laravel::Result<Redirect> {
    user.authorize(TodoPolicy::update, &todo).await?;

    update!(todo { completed: false }).await?;

    Ok(Redirect::back())
}
