// app/users/page.tsx
'use client';

import { Suspense } from 'react';
import UserList from '@/components/UserList';

export default function UsersPage() {
  return (
    <Suspense fallback={<div className="p-4 text-gray-600">Loading professionals...</div>}>
      <UserList />
    </Suspense>
  );
}
