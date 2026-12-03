import { Form } from '@inertiajs/react';

import { Button, ButtonLink, Checkbox, Field, Input, Textarea } from '@/components/ui';
import type { Todo } from '@/types';

export default function TodoForm({ todo }: { todo?: Todo }) {
    return (
        <Form
            action={todo ? `/todos/${todo.id}` : '/todos'}
            method={todo ? 'put' : 'post'}
            className="grid max-w-xl gap-5 rounded-xl border border-zinc-200 bg-white p-6"
        >
            {({ errors, processing }) => (
                <>
                    <Field label="Title" htmlFor="title" error={errors.title}>
                        <Input id="title" name="title" defaultValue={todo?.title} maxLength={255} required autoFocus />
                    </Field>

                    <Field label="Description" htmlFor="description" error={errors.description}>
                        <Textarea id="description" name="description" defaultValue={todo?.description ?? ''} rows={5} />
                    </Field>

                    {todo && <Checkbox name="completed" label="Completed" defaultChecked={todo.completed} />}

                    <div className="flex items-center gap-3">
                        <Button type="submit" disabled={processing}>
                            {todo ? 'Save changes' : 'Create todo'}
                        </Button>
                        <ButtonLink href={todo ? `/todos/${todo.id}` : '/todos'} variant="secondary">
                            Cancel
                        </ButtonLink>
                    </div>
                </>
            )}
        </Form>
    );
}
