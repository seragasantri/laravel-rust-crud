import { Head, Link, usePage } from '@inertiajs/react';
import type { ReactNode } from 'react';

export default function GuestLayout({
    title,
    description,
    children,
}: {
    title: string;
    description?: string;
    children: ReactNode;
}) {
    const { props } = usePage();

    return (
        <>
            <Head title={title} />

            <div className="flex min-h-screen flex-col items-center justify-center gap-8 bg-zinc-50 px-6 py-12 text-zinc-900">
                <Link href="/" className="text-lg font-semibold">
                    {props.name}
                </Link>

                <div className="grid w-full max-w-sm gap-6 rounded-xl border border-zinc-200 bg-white p-8 shadow-sm">
                    <div className="grid gap-1">
                        <h1 className="text-xl font-semibold">{title}</h1>
                        {description && <p className="text-sm text-zinc-500">{description}</p>}
                    </div>

                    {props.status && (
                        <div role="status" className="rounded-md bg-green-50 px-4 py-3 text-sm text-green-800">
                            {props.status}
                        </div>
                    )}

                    {children}
                </div>
            </div>
        </>
    );
}
