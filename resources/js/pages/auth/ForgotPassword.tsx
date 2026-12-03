import { Form, Link } from '@inertiajs/react';

import { Button, Field, Input } from '@/components/ui';
import GuestLayout from '@/layouts/GuestLayout';

export default function ForgotPassword() {
    return (
        <GuestLayout title="Forgot password" description="Enter your email and we'll send you a password reset link.">
            <Form action="/forgot-password" method="post" className="grid gap-4">
                {({ errors, processing }) => (
                    <>
                        <Field label="Email" htmlFor="email" error={errors.email}>
                            <Input id="email" type="email" name="email" autoComplete="username" required autoFocus />
                        </Field>

                        <Button type="submit" disabled={processing}>
                            Email reset link
                        </Button>

                        <p className="text-center text-sm text-zinc-500">
                            Remembered it?{' '}
                            <Link href="/login" className="text-zinc-900 underline underline-offset-4">
                                Back to log in
                            </Link>
                        </p>
                    </>
                )}
            </Form>
        </GuestLayout>
    );
}
