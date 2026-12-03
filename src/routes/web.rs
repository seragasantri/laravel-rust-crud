use laravel::auth::{Authenticate, RedirectIfAuthenticated};
use laravel::http::middleware::Throttle;
use laravel::prelude::*;
use laravel::routing::resource;

use crate::http::handlers::auth::{new_passwords, password_reset_links, registrations, sessions};
use crate::http::handlers::{completed_todos, dashboard, todos, users, welcome};

pub fn routes(route: &mut Router) {
    route.get("/", welcome::show);
    route.get("/hallo", async || "Hello World");

    route.middleware(RedirectIfAuthenticated).group(|route| {
        route.get("/login", sessions::create);
        route.post("/login", sessions::store);

        route.get("/register", registrations::create);
        route.post("/register", registrations::store);

        route.get("/forgot-password", password_reset_links::create);
        route
            .post("/forgot-password", password_reset_links::store)
            .middleware(Throttle::per_minute(6).bucket("passwords"));

        route.get("/reset-password/{token}", new_passwords::create);
        route
            .post("/reset-password", new_passwords::store)
            .middleware(Throttle::per_minute(6).bucket("passwords"));
    });

    route.middleware(Authenticate).group(|route| {
        route.post("/logout", sessions::destroy);

        route.get("/dashboard", dashboard::show);

        resource!(todos);
        route.post("/todos/{todo}/completion", completed_todos::store);
        route.delete("/todos/{todo}/completion", completed_todos::destroy);

        resource!(users);
    });

    route.fallback(async || laravel::abort(404));
}
