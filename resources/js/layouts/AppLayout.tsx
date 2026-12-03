import { Head, Link, usePage } from '@inertiajs/react';
import type { ReactNode } from 'react';

export default function AppLayout({
    title,
    actions,
    children,
}: {
    title: string;
    actions?: ReactNode;
    children: ReactNode;
}) {
    const { props, flash, url } = usePage();
    const user = props.auth.user;

    const navigation = [
        { href: '/dashboard', label: 'Dashboard' },
        { href: '/todos', label: 'Todos' },
        ...(user?.is_admin ? [{ href: '/users', label: 'Users' }] : []),
    ];

    return (
        <>
            <Head title={title} />

            <div className="min-h-screen bg-zinc-50 text-zinc-900">
                <header className="border-b border-zinc-200 bg-white">
                    <div className="mx-auto flex max-w-5xl items-center justify-between gap-6 px-6 py-4">
                        <div className="flex items-center gap-8">
                            <Link href="/dashboard" className="font-semibold">
                                {props.name}
                            </Link>

                            <nav className="flex gap-5 text-sm">
                                {navigation.map((item) => (
                                    <Link
                                        key={item.href}
                                        href={item.href}
                                        className={
                                            url.startsWith(item.href)
                                                ? 'font-medium text-zinc-900'
                                                : 'text-zinc-500 hover:text-zinc-900'
                                        }
                                    >
                                        {item.label}
                                    </Link>
                                ))}
                            </nav>
                        </div>

                        {user && (
                            <div className="flex items-center gap-4 text-sm">
                                <span className="text-zinc-500">{user.name}</span>
                                <Link
                                    href="/logout"
                                    method="post"
                                    as="button"
                                    className="rounded-md border border-zinc-300 px-3 py-1.5 text-zinc-700 hover:bg-zinc-50"
                                >
                                    Log out
                                </Link>
                            </div>
                        )}
                    </div>
                </header>

                <main className="mx-auto grid max-w-5xl gap-6 px-6 py-8">
                    {typeof flash.toast === 'string' && (
                        <div
                            role="status"
                            className="rounded-md border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-800"
                        >
                            {flash.toast}
                        </div>
                    )}

                    <div className="flex flex-wrap items-center justify-between gap-4">
                        <h1 className="text-2xl font-semibold">{title}</h1>
                        {actions && <div className="flex items-center gap-2">{actions}</div>}
                    </div>

                    {children}
                </main>
            </div>
        </>
    );
}
