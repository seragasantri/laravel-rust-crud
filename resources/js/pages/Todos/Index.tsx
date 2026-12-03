import { Form, Link } from '@inertiajs/react';

import Pagination from '@/components/Pagination';
import { Button, ButtonLink, Input, Select } from '@/components/ui';
import AppLayout from '@/layouts/AppLayout';
import type { Paginator, Todo } from '@/types';

interface Props {
    todos: Paginator<Todo>;
    filters: {
        search: string | null;
        status: 'pending' | 'completed' | null;
    };
}

export default function Index({ todos, filters }: Props) {
    return (
        <AppLayout title="Todos" actions={<ButtonLink href="/todos/create">New todo</ButtonLink>}>
            <Form action="/todos" method="get" className="flex flex-wrap gap-2">
                <Input
                    name="search"
                    defaultValue={filters.search ?? ''}
                    placeholder="Search by title…"
                    aria-label="Search"
                    className="max-w-xs"
                />
                <Select name="status" defaultValue={filters.status ?? ''} aria-label="Status" className="max-w-40">
                    <option value="">All</option>
                    <option value="pending">Pending</option>
                    <option value="completed">Completed</option>
                </Select>
                <Button type="submit" variant="secondary">
                    Filter
                </Button>
            </Form>

            {todos.data.length === 0 ? (
                <div className="rounded-xl border border-dashed border-zinc-300 bg-white p-10 text-center text-sm text-zinc-500">
                    No todos found.
                </div>
            ) : (
                <ul className="divide-y divide-zinc-100 rounded-xl border border-zinc-200 bg-white">
                    {todos.data.map((todo) => (
                        <li key={todo.id} className="flex items-center gap-4 px-4 py-3">
                            <Link
                                href={`/todos/${todo.id}/completion`}
                                method={todo.completed ? 'delete' : 'post'}
                                as="button"
                                preserveScroll
                                aria-label={todo.completed ? 'Mark as pending' : 'Mark as completed'}
                                className={`flex size-5 shrink-0 items-center justify-center rounded border text-xs ${
                                    todo.completed
                                        ? 'border-green-600 bg-green-600 text-white'
                                        : 'border-zinc-300 hover:border-zinc-500'
                                }`}
                            >
                                {todo.completed && '✓'}
                            </Link>

                            <div className="grid min-w-0 flex-1 gap-0.5">
                                <Link
                                    href={`/todos/${todo.id}`}
                                    className={`truncate hover:underline ${
                                        todo.completed ? 'text-zinc-400 line-through' : 'font-medium'
                                    }`}
                                >
                                    {todo.title}
                                </Link>
                                {todo.description && (
                                    <p className="truncate text-sm text-zinc-500">{todo.description}</p>
                                )}
                            </div>

                            <div className="flex shrink-0 gap-3 text-sm">
                                <Link href={`/todos/${todo.id}/edit`} className="text-zinc-600 hover:text-zinc-900">
                                    Edit
                                </Link>
                                <Link
                                    href={`/todos/${todo.id}`}
                                    method="delete"
                                    as="button"
                                    preserveScroll
                                    onBefore={() => confirm('Delete this todo?')}
                                    className="text-red-600 hover:text-red-500"
                                >
                                    Delete
                                </Link>
                            </div>
                        </li>
                    ))}
                </ul>
            )}

            <div className="flex flex-wrap items-center justify-between gap-4">
                <p className="text-sm text-zinc-500">
                    {todos.total} {todos.total === 1 ? 'todo' : 'todos'}
                </p>
                <Pagination links={todos.links} />
            </div>
        </AppLayout>
    );
}
