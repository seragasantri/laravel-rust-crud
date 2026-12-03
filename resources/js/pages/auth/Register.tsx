import { Form, Link } from '@inertiajs/react';

import { Button, Field, Input } from '@/components/ui';
import GuestLayout from '@/layouts/GuestLayout';

export default function Register() {
    return (
        <GuestLayout title="Create an account" description="Fill in your details to get started.">
            <Form
                action="/register"
                method="post"
                resetOnError={['password', 'password_confirmation']}
                className="grid gap-4"
            >
                {({ errors, processing }) => (
                    <>
                        <Field label="Name" htmlFor="name" error={errors.name}>
                            <Input id="name" name="name" autoComplete="name" required autoFocus />
                        </Field>

                        <Field label="Email" htmlFor="email" error={errors.email}>
                            <Input id="email" type="email" name="email" autoComplete="username" required />
                        </Field>

                        <Field label="Password" htmlFor="password" error={errors.password}>
                            <Input id="password" type="password" name="password" autoComplete="new-password" required />
                        </Field>

                        <Field
                            label="Confirm password"
                            htmlFor="password_confirmation"
                            error={errors.password_confirmation}
                        >
                            <Input
                                id="password_confirmation"
                                type="password"
                                name="password_confirmation"
                                autoComplete="new-password"
                                required
                            />
                        </Field>

                        <Button type="submit" disabled={processing}>
                            Register
                        </Button>

                        <p className="text-center text-sm text-zinc-500">
                            Already registered?{' '}
                            <Link href="/login" className="text-zinc-900 underline underline-offset-4">
                                Log in
                            </Link>
                        </p>
                    </>
                )}
            </Form>
        </GuestLayout>
    );
}
