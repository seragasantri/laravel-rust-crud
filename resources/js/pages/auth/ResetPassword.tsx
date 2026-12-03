import { Form } from '@inertiajs/react';

import { Button, Field, Input } from '@/components/ui';
import GuestLayout from '@/layouts/GuestLayout';

interface Props {
    token: string;
    email: string;
}

export default function ResetPassword({ token, email }: Props) {
    return (
        <GuestLayout title="Reset password" description="Choose a new password for your account.">
            <Form
                action="/reset-password"
                method="post"
                resetOnError={['password', 'password_confirmation']}
                className="grid gap-4"
            >
                {({ errors, processing }) => (
                    <>
                        <input type="hidden" name="token" value={token} />

                        <Field label="Email" htmlFor="email" error={errors.email}>
                            <Input
                                id="email"
                                type="email"
                                name="email"
                                defaultValue={email}
                                autoComplete="username"
                                readOnly
                            />
                        </Field>

                        <Field label="New password" htmlFor="password" error={errors.password}>
                            <Input
                                id="password"
                                type="password"
                                name="password"
                                autoComplete="new-password"
                                required
                                autoFocus
                            />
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
                            Reset password
                        </Button>
                    </>
                )}
            </Form>
        </GuestLayout>
    );
}
