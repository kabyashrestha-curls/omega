"use client";

import { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { useRouter } from 'next/navigation';

interface AdminUser {
    id: number;
    user_id: number;
    role_id: number;
    is_super_admin: boolean;
    status: string;
    permissions: any;
    role_name: string;
    user_name: string;
    user_email: string;
}

interface AdminContextType {
    adminUser: AdminUser | null;
    isLoading: boolean;
    hasPermission: (permission: string) => boolean;
    logout: () => void;
    refreshAdminUser: () => Promise<void>;
}

const AdminContext = createContext<AdminContextType | undefined>(undefined);

export function AdminProvider({ children }: { children: ReactNode }) {
    const [adminUser, setAdminUser] = useState<AdminUser | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const router = useRouter();

    const fetchAdminUser = async () => {
        try {
            const token = localStorage.getItem('token');
            if (!token) {
                setIsLoading(false);
                return;
            }

            const response = await fetch('/api/admin/profile', {
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });

            if (response.ok) {
                const data = await response.json();
                setAdminUser(data.adminUser);
            } else {
                localStorage.removeItem('token');
                setAdminUser(null);
            }
        } catch (error) {
            console.error('Error fetching admin user:', error);
            localStorage.removeItem('token');
            setAdminUser(null);
        } finally {
            setIsLoading(false);
        }
    };

    const hasPermission = (permission: string): boolean => {
        if (!adminUser) return false;
        if (adminUser.is_super_admin) return true;

        const [entity, action] = permission.split('.');
        const permissions = adminUser.permissions || {};

        return permissions[entity] && permissions[entity][action];
    };

    const logout = () => {
        localStorage.removeItem('token');
        setAdminUser(null);
        router.push('/login');
    };

    const refreshAdminUser = async () => {
        await fetchAdminUser();
    };

    useEffect(() => {
        fetchAdminUser();
    }, []);

    return (
        <AdminContext.Provider value={{
            adminUser,
            isLoading,
            hasPermission,
            logout,
            refreshAdminUser
        }}>
            {children}
        </AdminContext.Provider>
    );
}

export function useAdmin() {
    const context = useContext(AdminContext);
    if (context === undefined) {
        throw new Error('useAdmin must be used within an AdminProvider');
    }
    return context;
}
