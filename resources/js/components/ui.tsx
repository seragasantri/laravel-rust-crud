import { Link } from '@inertiajs/react';
import type { ComponentProps, ReactNode } from 'react';

type Variant = 'primary' | 'secondary' | 'danger';

const button =
    'inline-flex items-center justify-center gap-2 rounded-md px-4 py-2 text-sm font-medium transition disabled:cursor-not-allowed disabled:opacity-50';

const variants: Record<Variant, string> = {
    primary: 'bg-zinc-900 text-white hover:bg-zinc-700',
    secondary: 'border border-zinc-300 bg-white text-zinc-700 hover:bg-zinc-50',
    danger: 'bg-red-600 text-white hover:bg-red-500',
};

const control =
    'block w-full rounded-md border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900 shadow-xs placeholder:text-zinc-400 focus:border-zinc-500 focus:ring-2 focus:ring-zinc-200 focus:outline-none read-only:bg-zinc-100';

export function Button({
    variant = 'primary',
    className = '',
    ...props
}: ComponentProps<'button'> & { variant?: Variant }) {
    return <button className={`${button} ${variants[variant]} ${className}`} {...props} />;
}

export function ButtonLink({
    variant = 'primary',
    className = '',
    ...props
}: ComponentProps<typeof Link> & { variant?: Variant }) {
    return <Link className={`${button} ${variants[variant]} ${className}`} {...props} />;
}

export function Input({ className = '', ...props }: ComponentProps<'input'>) {
    return <input className={`${control} ${className}`} {...props} />;
}

export function Textarea({ className = '', ...props }: ComponentProps<'textarea'>) {
    return <textarea className={`${control} ${className}`} {...props} />;
}

export function Select({ className = '', ...props }: ComponentProps<'select'>) {
    return <select className={`${control} ${className}`} {...props} />;
}

export function Checkbox({ label, ...props }: Omit<ComponentProps<'input'>, 'type'> & { label: string }) {
    return (
        <label className="flex items-center gap-2 text-sm text-zinc-700">
            <input type="checkbox" className="size-4 rounded border-zinc-300 accent-zinc-900" {...props} />
            {label}
        </label>
    );
}

export function Field({
    label,
    htmlFor,
    error,
    hint,
    children,
}: {
    label: string;
    htmlFor: string;
    error?: string;
    hint?: string;
    children: ReactNode;
}) {
    return (
        <div className="grid gap-1.5">
            <label htmlFor={htmlFor} className="text-sm font-medium text-zinc-700">
                {label}
            </label>
            {children}
            {hint && !error && <p className="text-xs text-zinc-500">{hint}</p>}
            {error && <p className="text-sm text-red-600">{error}</p>}
        </div>
    );
}

export function Badge({ tone = 'zinc', children }: { tone?: 'zinc' | 'green' | 'amber'; children: ReactNode }) {
    const tones = {
        zinc: 'bg-zinc-100 text-zinc-700',
        green: 'bg-green-100 text-green-800',
        amber: 'bg-amber-100 text-amber-800',
    };

    return (
        <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ${tones[tone]}`}>
            {children}
        </span>
    );
}
