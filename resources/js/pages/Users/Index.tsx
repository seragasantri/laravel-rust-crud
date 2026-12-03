import { Form, Link } from '@inertiajs/react';

import Pagination from '@/components/Pagination';
import { Badge, Button, ButtonLink, Input } from '@/components/ui';
import AppLayout from '@/layouts/AppLayout';
import type { Paginator, User } from '@/types';

interface Props {
    users: Paginator<User>;
    filters: { search: string | null };
}

export default function Index({ users, filters }: Props) {
    return (
        <AppLayout title="Users" actions={<ButtonLink href="/users/create">New user</ButtonLink>}>
            <Form action="/users" method="get" className="flex flex-wrap gap-2">
                <Input
                    name="search"
                    defaultValue={filters.search ?? ''}
                    placeholder="Search by name or email…"
                    aria-label="Search"
                    className="max-w-xs"
                />
                <Button type="submit" variant="secondary">
                    Search
                </Button>
            </Form>

            <div className="overflow-x-auto rounded-xl border border-zinc-200 bg-white">
                <table className="w-full text-left text-sm">
                    <thead className="border-b border-zinc-200 bg-zinc-50 text-zinc-500">
                        <tr>
                            <th className="px-4 py-3 font-medium">Name</th>
                            <th className="px-4 py-3 font-medium">Email</th>
                            <th className="px-4 py-3 font-medium">Role</th>
                            <th className="px-4 py-3 font-medium">Todos</th>
                            <th className="px-4 py-3" />
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-zinc-100">
                        {users.data.map((user) => (
                            <tr key={user.id}>
                                <td className="px-4 py-3 font-medium">
                                    <Link href={`/users/${user.id}`} className="hover:underline">
                                        {user.name}
                                    </Link>
                                </td>
                                <td className="px-4 py-3 text-zinc-600">{user.email}</td>
                                <td className="px-4 py-3">
                                    {user.is_admin ? <Badge tone="green">Admin</Badge> : <Badge>User</Badge>}
                                </td>
                                <td className="px-4 py-3 text-zinc-600">{user.todos_count ?? 0}</td>
                                <td className="px-4 py-3 text-right">
                                    <Link href={`/users/${user.id}/edit`} className="text-zinc-600 hover:text-zinc-900">
                                        Edit
                                    </Link>
                                </td>
                            </tr>
                        ))}
                        {users.data.length === 0 && (
                            <tr>
                                <td colSpan={5} className="px-4 py-10 text-center text-zinc-500">
                                    No users found.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4">
                <p className="text-sm text-zinc-500">
                    {users.total} {users.total === 1 ? 'user' : 'users'}
                </p>
                <Pagination links={users.links} />
            </div>
        </AppLayout>
    );
}
