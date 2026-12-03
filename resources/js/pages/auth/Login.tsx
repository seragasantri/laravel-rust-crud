import { Form, Link } from '@inertiajs/react';

import { Button, Checkbox, Field, Input } from '@/components/ui';
import GuestLayout from '@/layouts/GuestLayout';

export default function Login() {
    return (
        <GuestLayout title="Log in" description="Enter your email and password to continue.">
            <Form action="/login" method="post" resetOnError={['password']} className="grid gap-4">
                {({ errors, processing }) => (
                    <>
                        <Field label="Email" htmlFor="email" error={errors.email}>
                            <Input id="email" type="email" name="email" autoComplete="username" required autoFocus />
                        </Field>

                        <Field label="Password" htmlFor="password" error={errors.password}>
                            <Input
                                id="password"
                                type="password"
                                name="password"
                                autoComplete="current-password"
                                required
                            />
                        </Field>

                        <div className="flex items-center justify-between">
                            <Checkbox name="remember" label="Remember me" />
                            <Link
                                href="/forgot-password"
                                className="text-sm text-zinc-600 underline underline-offset-4"
                            >
                                Forgot password?
                            </Link>
                        </div>

                        <Button type="submit" disabled={processing}>
                            Log in
                        </Button>

                        <p className="text-center text-sm text-zinc-500">
                            No account yet?{' '}
                            <Link href="/register" className="text-zinc-900 underline underline-offset-4">
                                Register
                            </Link>
                        </p>
                    </>
                )}
            </Form>
        </GuestLayout>
    );
}
