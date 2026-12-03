import UserForm from '@/components/UserForm';
import AppLayout from '@/layouts/AppLayout';
import type { User } from '@/types';

export default function Edit({ user }: { user: User }) {
    return (
        <AppLayout title={`Edit ${user.name}`}>
            <UserForm user={user} />
        </AppLayout>
    );
}
