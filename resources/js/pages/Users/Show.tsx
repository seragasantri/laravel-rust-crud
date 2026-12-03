import { Link } from '@inertiajs/react';

import { Badge, ButtonLink } from '@/components/ui';
import AppLayout from '@/layouts/AppLayout';
import type { Todo, User } from '@/types';

interface Props {
    user: User;
    todos: Todo[];
    canDelete: boolean;
}

export default function Show({ user, todos, canDelete }: Props) {
    return (
        <AppLayout
            title={user.name}
            actions={
                <>
                    <ButtonLink href={`/users/${user.id}/edit`} variant="secondary">
                        Edit
                    </ButtonLink>
                    {canDelete && (
                        <Link
                            href={`/users/${user.id}`}
                            method="delete"
                            as="button"
                            onBefore={() => confirm(`Delete ${user.name}? Their todos will be deleted too.`)}
                            className="rounded-md bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-500"
                        >
                            Delete
                        </Link>
                    )}
                </>
            }
        >
            <dl className="grid gap-3 rounded-xl border border-zinc-200 bg-white p-6 text-sm sm:grid-cols-[10rem_1fr]">
                <dt className="text-zinc-500">Email</dt>
                <dd>{user.email}</dd>
                <dt className="text-zinc-500">Role</dt>
                <dd>{user.is_admin ? <Badge tone="green">Admin</Badge> : <Badge>User</Badge>}</dd>
                <dt className="text-zinc-500">Joined</dt>
                <dd>{new Date(user.created_at).toLocaleString()}</dd>
            </dl>

            <section className="grid gap-3 rounded-xl border border-zinc-200 bg-white p-6">
                <h2 className="font-medium">Latest todos</h2>
                {todos.length === 0 ? (
                    <p className="text-sm text-zinc-500">This user has no todos.</p>
                ) : (
                    <ul className="divide-y divide-zinc-100">
                        {todos.map((todo) => (
                            <li key={todo.id} className="flex items-center justify-between gap-4 py-2 text-sm">
                                <span className="truncate">{todo.title}</span>
                                <Badge tone={todo.completed ? 'green' : 'amber'}>
                                    {todo.completed ? 'Completed' : 'Pending'}
                                </Badge>
                            </li>
                        ))}
                    </ul>
                )}
            </section>

            <Link href="/users" className="text-sm text-zinc-600 underline underline-offset-4">
                ← Back to users
            </Link>
        </AppLayout>
    );
}
