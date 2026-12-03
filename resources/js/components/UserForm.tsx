import { Form } from '@inertiajs/react';

import { Button, ButtonLink, Checkbox, Field, Input } from '@/components/ui';
import type { User } from '@/types';

export default function UserForm({ user }: { user?: User }) {
    return (
        <Form
            action={user ? `/users/${user.id}` : '/users'}
            method={user ? 'put' : 'post'}
            resetOnError={['password', 'password_confirmation']}
            className="grid max-w-xl gap-5 rounded-xl border border-zinc-200 bg-white p-6"
        >
            {({ errors, processing }) => (
                <>
                    <Field label="Name" htmlFor="name" error={errors.name}>
                        <Input id="name" name="name" defaultValue={user?.name} maxLength={255} required autoFocus />
                    </Field>

                    <Field label="Email" htmlFor="email" error={errors.email}>
                        <Input id="email" type="email" name="email" defaultValue={user?.email} required />
                    </Field>

                    <Field
                        label="Password"
                        htmlFor="password"
                        error={errors.password}
                        hint={user ? 'Leave blank to keep the current password.' : undefined}
                    >
                        <Input
                            id="password"
                            type="password"
                            name="password"
                            autoComplete="new-password"
                            required={!user}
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
                            required={!user}
                        />
                    </Field>

                    <Checkbox name="is_admin" label="Administrator" defaultChecked={user?.is_admin} />

                    <div className="flex items-center gap-3">
                        <Button type="submit" disabled={processing}>
                            {user ? 'Save changes' : 'Create user'}
                        </Button>
                        <ButtonLink href={user ? `/users/${user.id}` : '/users'} variant="secondary">
                            Cancel
                        </ButtonLink>
                    </div>
                </>
            )}
        </Form>
    );
}
