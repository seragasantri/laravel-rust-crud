use app::models::{Todo, User};
use laravel::testing::prelude::*;

#[laravel::test]
async fn regular_users_cannot_manage_users(app: Application) -> laravel::Result<()> {
    let user = User::factory().create().await?;
    let other = User::factory().create().await?;

    app.get("/users").acting_as(&user).await.assert_forbidden();
    app.get(format!("/users/{}/edit", other.id))
        .acting_as(&user)
        .await
        .assert_forbidden();
    app.delete(format!("/users/{}", other.id))
        .acting_as(&user)
        .await
        .assert_forbidden();

    app.post("/users")
        .acting_as(&user)
        .form([
            ("name", "Abigail"),
            ("email", "abigail@example.com"),
            ("password", "secret-password"),
            ("password_confirmation", "secret-password"),
        ])
        .await
        .assert_forbidden();

    app.assert_model_exists(&other).await;
    app.assert_database_missing("users", json!({ "email": "abigail@example.com" }))
        .await;

    Ok(())
}

#[laravel::test]
async fn admins_can_list_users_with_their_todo_counts(app: Application) -> laravel::Result<()> {
    let admin = User::factory().admin().create().await?;
    let user = User::factory().create().await?;
    Todo::factory().count(2).for_(Todo::user, &user).create().await?;

    app.get(format!("/users?search={}", user.email))
        .acting_as(&admin)
        .await
        .assert_inertia()
        .component("Users/Index")
        .has_count("users.data", 1)
        .first("users.data", |row| {
            row.equals("email", &user.email)
                .equals("todos_count", 2)
                .missing("password")
                .missing("remember_token")
                .etc()
        });

    Ok(())
}

#[laravel::test]
async fn admins_can_create_users(app: Application) -> laravel::Result<()> {
    let admin = User::factory().admin().create().await?;

    app.post("/users")
        .acting_as(&admin)
        .form([
            ("name", "Abigail"),
            ("email", "Abigail@Example.com"),
            ("password", "secret-password"),
            ("password_confirmation", "secret-password"),
            ("is_admin", "on"),
        ])
        .await
        .assert_redirect();

    app.assert_database_has("users", json!({ "email": "abigail@example.com", "is_admin": true }))
        .await;

    app.post("/login")
        .form([("email", "abigail@example.com"), ("password", "secret-password")])
        .await
        .assert_authenticated();

    Ok(())
}

#[laravel::test]
async fn admins_can_update_users_without_changing_their_password(app: Application) -> laravel::Result<()> {
    let admin = User::factory().admin().create().await?;
    let user = User::factory().create().await?;

    app.put(format!("/users/{}", user.id))
        .acting_as(&admin)
        .form([
            ("name", "Renamed"),
            ("email", user.email.as_str()),
            ("password", ""),
            ("password_confirmation", ""),
        ])
        .await
        .assert_redirect_to(format!("/users/{}", user.id));

    app.assert_database_has("users", json!({ "id": user.id, "name": "Renamed" }))
        .await;

    app.post("/login")
        .form([("email", user.email.as_str()), ("password", "password")])
        .await
        .assert_authenticated_as(&user);

    Ok(())
}

#[laravel::test]
async fn admins_can_change_a_users_password(app: Application) -> laravel::Result<()> {
    let admin = User::factory().admin().create().await?;
    let user = User::factory().create().await?;

    app.put(format!("/users/{}", user.id))
        .acting_as(&admin)
        .form([
            ("name", user.name.as_str()),
            ("email", user.email.as_str()),
            ("password", "brand-new-password"),
            ("password_confirmation", "brand-new-password"),
        ])
        .await
        .assert_redirect();

    app.post("/login")
        .form([("email", user.email.as_str()), ("password", "brand-new-password")])
        .await
        .assert_authenticated_as(&user);

    Ok(())
}

#[laravel::test]
async fn emails_stay_unique_when_updating_a_user(app: Application) -> laravel::Result<()> {
    let admin = User::factory().admin().create().await?;
    let user = User::factory().create().await?;
    let other = User::factory().create().await?;

    app.put(format!("/users/{}", user.id))
        .acting_as(&admin)
        .from(&format!("/users/{}/edit", user.id))
        .form([("name", user.name.as_str()), ("email", other.email.as_str())])
        .await
        .assert_redirect_back_with_errors(&["email"]);

    Ok(())
}

#[laravel::test]
async fn admins_keep_their_own_admin_flag(app: Application) -> laravel::Result<()> {
    let admin = User::factory().admin().create().await?;

    app.put(format!("/users/{}", admin.id))
        .acting_as(&admin)
        .form([("name", admin.name.as_str()), ("email", admin.email.as_str())])
        .await
        .assert_redirect();

    assert!(User::find_or_fail(admin.id).await?.is_admin);

    Ok(())
}

#[laravel::test]
async fn admins_can_delete_other_users_but_not_themselves(app: Application) -> laravel::Result<()> {
    let admin = User::factory().admin().create().await?;
    let user = User::factory().create().await?;
    Todo::factory().for_(Todo::user, &user).create().await?;

    app.delete(format!("/users/{}", user.id))
        .acting_as(&admin)
        .await
        .assert_redirect_to("/users");

    app.assert_model_missing(&user).await;
    app.assert_database_empty("todos").await;

    app.delete(format!("/users/{}", admin.id))
        .acting_as(&admin)
        .await
        .assert_forbidden();

    app.assert_model_exists(&admin).await;

    Ok(())
}
