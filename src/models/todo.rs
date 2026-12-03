use laravel::auth::{Access, policy};
use laravel::model::{BelongsTo, Faker, IntoCreate, create, factory, model};
use laravel::time::Timestamp;

use crate::models::User;

#[model]
pub struct Todo {
    pub id: i64,
    pub user_id: i64,
    pub title: String,
    pub description: Option<String>,
    #[default]
    pub completed: bool,
    pub created_at: Timestamp,
    pub updated_at: Timestamp,

    #[belongs_to]
    pub user: BelongsTo<User>,
}

pub struct TodoPolicy;

#[policy]
impl TodoPolicy {
    pub fn view(user: &User, todo: &Todo) -> Access {
        Self::owns(user, todo)
    }

    pub fn update(user: &User, todo: &Todo) -> Access {
        Self::owns(user, todo)
    }

    pub fn delete(user: &User, todo: &Todo) -> Access {
        Self::owns(user, todo)
    }
}

impl TodoPolicy {
    fn owns(user: &User, todo: &Todo) -> Access {
        if user.id == todo.user_id {
            Access::allow()
        } else {
            Access::deny_as_not_found()
        }
    }
}

#[factory(Todo)]
pub struct TodoFactory;

impl TodoFactory {
    fn definition(fake: &mut Faker) -> impl IntoCreate<Todo> {
        create!(Todo {
            user: User::factory(),
            title: fake.sentence(),
            description: fake.paragraph(),
        })
    }

    pub fn completed(self) -> Self {
        self.state(|todo, _| todo.completed(true))
    }
}
