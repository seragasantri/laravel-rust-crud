use laravel::auth::Auth;
use laravel::hash::Password;
use laravel::inertia::{self, Page, props};
use laravel::model::{create, update};
use laravel::prelude::*;
use serde::Serialize;

use crate::models::{Todo, User, UserPolicy};

#[laravel::query]
#[derive(Serialize)]
pub struct UserFilters {
    #[validate(max_length(100))]
    search: Option<String>,
}

#[laravel::input(fills = User)]
#[validate(authorize(UserPolicy::create))]
pub struct NewUser {
    #[validate(required, max_length(255))]
    pub name: String,
    #[transform(lowercase)]
    #[validate(required, email, max_length(255), unique(User::email))]
    pub email: String,
    #[validate(required, password, confirmed)]
    pub password: Password,
    #[serde(default)]
    pub is_admin: bool,
}

#[laravel::input(fills = User)]
#[validate(authorize(UserPolicy::update, route("user")))]
pub struct EditUser {
    #[validate(required, max_length(255))]
    pub name: String,
    #[transform(lowercase)]
    #[validate(required, email, max_length(255), unique(User::email, ignore = route("user")))]
    pub email: String,
    #[fill(skip)]
    #[validate(password, confirmed)]
    pub password: Option<Password>,
    #[serde(default)]
    pub is_admin: bool,
}

pub async fn index(
    Authenticated(current): Authenticated<User>,
    Query(filters): Query<UserFilters>,
) -> laravel::Result<Page> {
    current.authorize(UserPolicy::view_any, ()).await?;

    let mut users = User::query().with_count(User::todos);

    if let Some(search) = &filters.search {
        users = users.filter(User::name.contains(search) | User::email.contains(search));
    }

    let users = users
        .order_by(User::name)
        .order_by(User::id)
        .paginate(10)
        .await?
        .with_query_string();

    Ok(inertia::render("Users/Index", props! { users, filters }))
}

pub async fn create(Authenticated(current): Authenticated<User>) -> laravel::Result<Page> {
    current.authorize(UserPolicy::create, ()).await?;

    Ok(inertia::render("Users/Create", ()))
}

pub async fn store(Valid(input): Valid<NewUser>) -> laravel::Result<Redirect> {
    let user = create!(User { ..input }).await?;

    inertia::flash("toast", "User created.")?;

    Ok(redirect!(show, &user))
}

pub async fn show(Authenticated(current): Authenticated<User>, user: User) -> laravel::Result<Page> {
    current.authorize(UserPolicy::view, &user).await?;

    let todos = user
        .todos()
        .order_by(Todo::created_at.desc())
        .order_by(Todo::id.desc())
        .limit(10)
        .get()
        .await?;

    let can_delete = current.can(UserPolicy::delete, &user).await?;

    Ok(inertia::render(
        "Users/Show",
        props! { user, todos, canDelete => can_delete },
    ))
}

pub async fn edit(Authenticated(current): Authenticated<User>, user: User) -> laravel::Result<Page> {
    current.authorize(UserPolicy::update, &user).await?;

    Ok(inertia::render("Users/Edit", props! { user }))
}

pub async fn update(
    Authenticated(current): Authenticated<User>,
    auth: Auth<User>,
    mut user: User,
    Valid(input): Valid<EditUser>,
) -> laravel::Result<Redirect> {
    let editing_self = current.id == user.id;

    // Admins keep their own flag so they can't lock themselves out of user management...
    update!(user {
        is_admin: input.is_admin || editing_self,
        ..&input
    })
    .await?;

    if let Some(password) = &input.password {
        // Writing the hash directly would also end the admin's own session, unlike update_password...
        if editing_self {
            auth.update_password(password).await?;
        } else {
            update!(user { password: password }).await?;
        }
    }

    inertia::flash("toast", "User updated.")?;

    Ok(redirect!(show, &user))
}

pub async fn destroy(Authenticated(current): Authenticated<User>, user: User) -> laravel::Result<Redirect> {
    current.authorize(UserPolicy::delete, &user).await?;

    user.delete().await?;

    inertia::flash("toast", "User deleted.")?;

    Ok(redirect!(index))
}
