import { Link } from '@inertiajs/react';

import type { PaginationLink } from '@/types';

export default function Pagination({ links }: { links: PaginationLink[] }) {
    if (links.length <= 3) {
        return null;
    }

    return (
        <nav aria-label="Pagination" className="flex flex-wrap items-center gap-1">
            {links.map((link) => {
                const label = link.label.replace('&laquo;', '«').replace('&raquo;', '»');
                const key = `${link.label}:${link.page ?? 'gap'}`;

                return link.url ? (
                    <Link
                        key={key}
                        href={link.url}
                        preserveScroll
                        aria-current={link.active ? 'page' : undefined}
                        className={`rounded-md px-3 py-1.5 text-sm ${
                            link.active ? 'bg-zinc-900 text-white' : 'text-zinc-600 hover:bg-zinc-100'
                        }`}
                    >
                        {label}
                    </Link>
                ) : (
                    <span key={key} className="px-3 py-1.5 text-sm text-zinc-400">
                        {label}
                    </span>
                );
            })}
        </nav>
    );
}
