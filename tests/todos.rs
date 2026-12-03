use app::models::{Todo, User};
use laravel::testing::prelude::*;

#[laravel::test]
async fn guests_cannot_see_todos(app: Application) {
    app.get("/todos").await.assert_redirect_to("/login");
}

#[laravel::test]
async fn users_only_see_their_own_todos(app: Application) -> laravel::Result<()> {
    let user = User::factory().create().await?;
    Todo::factory().count(2).for_(Todo::user, &user).create().await?;
    Todo::factory().create().await?;

    app.get("/todos")
        .acting_as(&user)
        .await
        .assert_inertia()
        .component("Todos/Index")
        .has_count("todos.data", 2);

    Ok(())
}

#[laravel::test]
async fn todos_can_be_filtered_by_status(app: Application) -> laravel::Result<()> {
    let user = User::factory().create().await?;
    Todo::factory().for_(Todo::user, &user).create().await?;
    Todo::factory().completed().for_(Todo::user, &user).create().await?;

    app.get("/todos?status=completed")
        .acting_as(&user)
        .await
        .assert_inertia()
        .has_count("todos.data", 1)
        .first("todos.data", |todo| todo.equals("completed", true).etc());

    Ok(())
}

#[laravel::test]
async fn users_can_create_a_todo(app: Application) -> laravel::Result<()> {
    let user = User::factory().create().await?;

    app.post("/todos")
        .acting_as(&user)
        .form([("title", "Buy milk"), ("description", "")])
        .await
        .assert_redirect_to("/todos");

    app.assert_database_has(
        "todos",
        json!({ "user_id": user.id, "title": "Buy milk", "description": null, "completed": false }),
    )
    .await;

    Ok(())
}

#[laravel::test]
async fn a_todo_needs_a_title(app: Application) -> laravel::Result<()> {
    let user = User::factory().create().await?;

    app.post("/todos")
        .acting_as(&user)
        .from("/todos/create")
        .form([("title", "")])
        .await
        .assert_redirect_back_with_errors(&["title"]);

    app.assert_database_empty("todos").await;

    Ok(())
}

#[laravel::test]
async fn users_can_update_their_todo(app: Application) -> laravel::Result<()> {
    let user = User::factory().create().await?;
    let todo = Todo::factory().for_(Todo::user, &user).create().await?;

    app.put(format!("/todos/{}", todo.id))
        .acting_as(&user)
        .form([("title", "Updated"), ("description", "Details"), ("completed", "on")])
        .await
        .assert_redirect_to(format!("/todos/{}", todo.id));

    app.assert_database_has(
        "todos",
        json!({ "id": todo.id, "title": "Updated", "description": "Details", "completed": true }),
    )
    .await;

    Ok(())
}

#[laravel::test]
async fn users_can_delete_their_todo(app: Application) -> laravel::Result<()> {
    let user = User::factory().create().await?;
    let todo = Todo::factory().for_(Todo::user, &user).create().await?;

    app.delete(format!("/todos/{}", todo.id))
        .acting_as(&user)
        .await
        .assert_redirect_to("/todos");

    app.assert_model_missing(&todo).await;

    Ok(())
}

#[laravel::test]
async fn users_can_complete_and_reopen_a_todo(app: Application) -> laravel::Result<()> {
    let user = User::factory().create().await?;
    let todo = Todo::factory().for_(Todo::user, &user).create().await?;
    let completion = format!("/todos/{}/completion", todo.id);

    app.post(&completion)
        .acting_as(&user)
        .from("/todos")
        .await
        .assert_redirect_back();
    assert!(Todo::find_or_fail(todo.id).await?.completed);

    app.delete(&completion)
        .acting_as(&user)
        .from("/todos")
        .await
        .assert_redirect_back();
    assert!(!Todo::find_or_fail(todo.id).await?.completed);

    Ok(())
}

#[laravel::test]
async fn users_cannot_reach_someone_elses_todo(app: Application) -> laravel::Result<()> {
    let user = User::factory().create().await?;
    let todo = Todo::factory().create().await?;
    let url = format!("/todos/{}", todo.id);

    app.get(&url).acting_as(&user).await.assert_not_found();
    app.get(format!("{url}/edit")).acting_as(&user).await.assert_not_found();
    app.put(&url)
        .acting_as(&user)
        .form([("title", "Hijacked")])
        .await
        .assert_not_found();
    app.post(format!("{url}/completion"))
        .acting_as(&user)
        .await
        .assert_not_found();
    app.delete(&url).acting_as(&user).await.assert_not_found();

    app.assert_database_has(
        "todos",
        json!({ "id": todo.id, "title": todo.title, "completed": false }),
    )
    .await;

    Ok(())
}
