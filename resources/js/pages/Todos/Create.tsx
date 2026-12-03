import TodoForm from '@/components/TodoForm';
import AppLayout from '@/layouts/AppLayout';

export default function Create() {
    return (
        <AppLayout title="New todo">
            <TodoForm />
        </AppLayout>
    );
}
