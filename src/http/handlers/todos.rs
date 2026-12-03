use laravel::inertia::{self, Page, props};
use laravel::model::{create, update};
use laravel::prelude::*;
use serde::{Deserialize, Serialize};

use crate::models::{Todo, TodoPolicy, User};

#[derive(Clone, Copy, Deserialize, Serialize, Enum)]
#[serde(rename_all = "snake_case")]
pub enum TodoStatus {
    Pending,
    Completed,
}

#[laravel::query]
#[derive(Serialize)]
pub struct TodoFilters {
    #[validate(max_length(100))]
    search: Option<String>,
    status: Option<TodoStatus>,
}

#[laravel::input(fills = Todo)]
#[validate(authenticated)]
pub struct NewTodo {
    #[validate(required, max_length(255))]
    pub title: String,
    #[validate(max_length(5000))]
    pub description: Option<String>,
}

#[laravel::input(fills = Todo)]
#[validate(authorize(TodoPolicy::update, route("todo")))]
pub struct EditTodo {
    #[validate(required, max_length(255))]
    pub title: String,
    #[validate(max_length(5000))]
    pub description: Option<String>,
    #[serde(default)]
    pub completed: bool,
}

pub async fn index(
    Authenticated(user): Authenticated<User>,
    Query(filters): Query<TodoFilters>,
) -> laravel::Result<Page> {
    let mut todos = user.todos();

    if let Some(search) = &filters.search {
        todos = todos.filter(Todo::title.contains(search));
    }

    if let Some(status) = filters.status {
        todos = todos.filter(Todo::completed.eq(matches!(status, TodoStatus::Completed)));
    }

    let todos = todos
        .order_by(Todo::completed)
        .order_by(Todo::created_at.desc())
        .order_by(Todo::id.desc())
        .paginate(10)
        .await?
        .with_query_string();

    Ok(inertia::render("Todos/Index", props! { todos, filters }))
}

pub async fn create() -> Page {
    inertia::render("Todos/Create", ())
}

pub async fn store(
    Authenticated(user): Authenticated<User>,
    Valid(input): Valid<NewTodo>,
) -> laravel::Result<Redirect> {
    create!(Todo { user: &user, ..input }).await?;

    inertia::flash("toast", "Todo created.")?;

    Ok(redirect!(index))
}

pub async fn show(Authenticated(user): Authenticated<User>, todo: Todo) -> laravel::Result<Page> {
    user.authorize(TodoPolicy::view, &todo).await?;

    Ok(inertia::render("Todos/Show", props! { todo }))
}

pub async fn edit(Authenticated(user): Authenticated<User>, todo: Todo) -> laravel::Result<Page> {
    user.authorize(TodoPolicy::update, &todo).await?;

    Ok(inertia::render("Todos/Edit", props! { todo }))
}

pub async fn update(mut todo: Todo, Valid(input): Valid<EditTodo>) -> laravel::Result<Redirect> {
    update!(todo { ..input }).await?;

    inertia::flash("toast", "Todo updated.")?;

    Ok(redirect!(show, &todo))
}

pub async fn destroy(Authenticated(user): Authenticated<User>, todo: Todo) -> laravel::Result<Redirect> {
    user.authorize(TodoPolicy::delete, &todo).await?;

    todo.delete().await?;

    inertia::flash("toast", "Todo deleted.")?;

    Ok(redirect!(index))
}
