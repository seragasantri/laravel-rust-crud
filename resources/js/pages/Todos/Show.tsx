import { Link } from '@inertiajs/react';

import { Badge, ButtonLink } from '@/components/ui';
import AppLayout from '@/layouts/AppLayout';
import type { Todo } from '@/types';

export default function Show({ todo }: { todo: Todo }) {
    return (
        <AppLayout
            title={todo.title}
            actions={
                <>
                    <Link
                        href={`/todos/${todo.id}/completion`}
                        method={todo.completed ? 'delete' : 'post'}
                        as="button"
                        preserveScroll
                        className="rounded-md border border-zinc-300 bg-white px-4 py-2 text-sm font-medium text-zinc-700 hover:bg-zinc-50"
                    >
                        {todo.completed ? 'Mark as pending' : 'Mark as completed'}
                    </Link>
                    <ButtonLink href={`/todos/${todo.id}/edit`} variant="secondary">
                        Edit
                    </ButtonLink>
                    <Link
                        href={`/todos/${todo.id}`}
                        method="delete"
                        as="button"
                        onBefore={() => confirm('Delete this todo?')}
                        className="rounded-md bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-500"
                    >
                        Delete
                    </Link>
                </>
            }
        >
            <div className="grid gap-4 rounded-xl border border-zinc-200 bg-white p-6">
                <div>
                    <Badge tone={todo.completed ? 'green' : 'amber'}>{todo.completed ? 'Completed' : 'Pending'}</Badge>
                </div>

                <p className="whitespace-pre-line text-zinc-700">{todo.description ?? 'No description.'}</p>

                <dl className="grid grid-cols-2 gap-2 text-sm text-zinc-500 sm:max-w-md">
                    <dt>Created</dt>
                    <dd>{new Date(todo.created_at).toLocaleString()}</dd>
                    <dt>Updated</dt>
                    <dd>{new Date(todo.updated_at).toLocaleString()}</dd>
                </dl>
            </div>

            <Link href="/todos" className="text-sm text-zinc-600 underline underline-offset-4">
                ← Back to todos
            </Link>
        </AppLayout>
    );
}
