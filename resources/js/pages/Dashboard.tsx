import { Link } from '@inertiajs/react';

import { Badge, ButtonLink } from '@/components/ui';
import AppLayout from '@/layouts/AppLayout';
import type { Todo } from '@/types';

interface Props {
    total: number;
    completed: number;
    recent: Todo[];
}

export default function Dashboard({ total, completed, recent }: Props) {
    const stats = [
        { label: 'Total todos', value: total },
        { label: 'Pending', value: total - completed },
        { label: 'Completed', value: completed },
    ];

    return (
        <AppLayout title="Dashboard" actions={<ButtonLink href="/todos/create">New todo</ButtonLink>}>
            <div className="grid gap-4 sm:grid-cols-3">
                {stats.map((stat) => (
                    <div key={stat.label} className="grid gap-1 rounded-xl border border-zinc-200 bg-white p-5">
                        <span className="text-sm text-zinc-500">{stat.label}</span>
                        <span className="text-3xl font-semibold">{stat.value}</span>
                    </div>
                ))}
            </div>

            <section className="grid gap-3 rounded-xl border border-zinc-200 bg-white p-5">
                <div className="flex items-center justify-between">
                    <h2 className="font-medium">Recent todos</h2>
                    <Link href="/todos" className="text-sm text-zinc-600 underline underline-offset-4">
                        View all
                    </Link>
                </div>

                {recent.length === 0 ? (
                    <p className="text-sm text-zinc-500">You don't have any todos yet.</p>
                ) : (
                    <ul className="divide-y divide-zinc-100">
                        {recent.map((todo) => (
                            <li key={todo.id} className="flex items-center justify-between gap-4 py-2">
                                <Link href={`/todos/${todo.id}`} className="truncate text-sm hover:underline">
                                    {todo.title}
                                </Link>
                                <Badge tone={todo.completed ? 'green' : 'amber'}>
                                    {todo.completed ? 'Completed' : 'Pending'}
                                </Badge>
                            </li>
                        ))}
                    </ul>
                )}
            </section>
        </AppLayout>
    );
}
