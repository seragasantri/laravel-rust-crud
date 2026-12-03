import TodoForm from '@/components/TodoForm';
import AppLayout from '@/layouts/AppLayout';
import type { Todo } from '@/types';

export default function Edit({ todo }: { todo: Todo }) {
    return (
        <AppLayout title="Edit todo">
            <TodoForm todo={todo} />
        </AppLayout>
    );
}
