'use client';

import { useEffect, useState } from 'react';
import { toast } from 'sonner';
import { Search, ShieldBan, ShieldCheck } from 'lucide-react';

import { usersService, type AdminUser } from '@/services/users.service';

export default function UsersTable() {
    const [users, setUsers] = useState<AdminUser[]>([]);
    const [search, setSearch] = useState('');
    const [role, setRole] = useState('');
    const [status, setStatus] = useState('');
    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [loading, setLoading] = useState(true);
    const [updatingId, setUpdatingId] = useState<string | null>(null);

    const fetchUsers = async () => {
        setLoading(true);

        try {
            const response = await usersService.getUsers({
                search,
                role,
                status,
                page,
                limit: 10,
            });

            setUsers(response.data);
            setTotalPages(response.pagination.totalPages);
        } catch {
            toast.error('Failed to load users');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        const timer = setTimeout(() => {
            void fetchUsers();
        }, 300);

        return () => clearTimeout(timer);
    }, [search, role, status, page]);

    const toggleBlock = async (user: AdminUser) => {
        const nextStatus = !user.isBlocked;

        if (
            !window.confirm(
                `Are you sure you want to ${nextStatus ? 'block' : 'unblock'} ${user.name}?`,
            )
        )
            return;

        setUpdatingId(user.id);

        try {
            await usersService.updateBlockStatus(user.id, nextStatus);
            toast.success(
                `User ${nextStatus ? 'blocked' : 'unblocked'} successfully`,
            );
            await fetchUsers();
        } catch {
            toast.error('Failed to update user status');
        } finally {
            setUpdatingId(null);
        }
    };

    return (
        <div className="space-y-5">
            <div className="flex flex-col gap-3 sm:flex-row">
                <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                    <input
                        value={search}
                        onChange={(e) => {
                            setSearch(e.target.value);
                            setPage(1);
                        }}
                        placeholder="Search by name or email..."
                        className="h-10 w-full rounded-lg border bg-background pl-9 pr-3 text-sm outline-none focus:ring-2 focus:ring-primary"
                    />
                </div>

                <select
                    value={role}
                    onChange={(e) => {
                        setRole(e.target.value);
                        setPage(1);
                    }}
                    className="h-10 rounded-lg border bg-background px-3 text-sm"
                >
                    <option value="">All roles</option>
                    <option value="buyer">Buyer</option>
                    <option value="seller">Seller</option>
                    <option value="admin">Admin</option>
                </select>

                <select
                    value={status}
                    onChange={(e) => {
                        setStatus(e.target.value);
                        setPage(1);
                    }}
                    className="h-10 rounded-lg border bg-background px-3 text-sm"
                >
                    <option value="">All statuses</option>
                    <option value="active">Active</option>
                    <option value="blocked">Blocked</option>
                </select>
            </div>

            <div className="overflow-x-auto rounded-xl border">
                <table className="w-full min-w-[700px] text-sm">
                    <thead className="bg-muted/50 text-left">
                        <tr>
                            <th className="px-4 py-3">User</th>
                            <th className="px-4 py-3">Role</th>
                            <th className="px-4 py-3">Status</th>
                            <th className="px-4 py-3">Joined</th>
                            <th className="px-4 py-3 text-right">Action</th>
                        </tr>
                    </thead>

                    <tbody className="divide-y">
                        {loading ? (
                            <tr>
                                <td
                                    colSpan={5}
                                    className="py-10 text-center text-muted-foreground"
                                >
                                    Loading users...
                                </td>
                            </tr>
                        ) : users.length === 0 ? (
                            <tr>
                                <td
                                    colSpan={5}
                                    className="py-10 text-center text-muted-foreground"
                                >
                                    No users found.
                                </td>
                            </tr>
                        ) : (
                            users.map((user) => (
                                <tr key={user.id}>
                                    <td className="px-4 py-3">
                                        <p className="font-medium">
                                            {user.name}
                                        </p>
                                        <p className="text-xs text-muted-foreground">
                                            {user.email}
                                        </p>
                                    </td>
                                    <td className="px-4 py-3 capitalize">
                                        {user.role}
                                    </td>
                                    <td className="px-4 py-3">
                                        <span
                                            className={`rounded-full px-2.5 py-1 text-xs font-medium ${
                                                user.isBlocked
                                                    ? 'bg-red-500/10 text-red-600'
                                                    : 'bg-green-500/10 text-green-600'
                                            }`}
                                        >
                                            {user.isBlocked
                                                ? 'Blocked'
                                                : 'Active'}
                                        </span>
                                    </td>
                                    <td className="px-4 py-3 text-muted-foreground">
                                        {user.createdAt
                                            ? new Date(
                                                  user.createdAt,
                                              ).toLocaleDateString()
                                            : '—'}
                                    </td>
                                    <td className="px-4 py-3 text-right">
                                        {user.role !== 'admin' && (
                                            <button
                                                disabled={
                                                    updatingId === user.id
                                                }
                                                onClick={() =>
                                                    void toggleBlock(user)
                                                }
                                                className="inline-flex items-center gap-2 rounded-lg border px-3 py-2 text-xs font-medium transition hover:bg-muted disabled:opacity-50"
                                            >
                                                {user.isBlocked ? (
                                                    <>
                                                        <ShieldCheck
                                                            size={14}
                                                        />{' '}
                                                        Unblock
                                                    </>
                                                ) : (
                                                    <>
                                                        <ShieldBan size={14} />{' '}
                                                        Block
                                                    </>
                                                )}
                                            </button>
                                        )}
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>

            <div className="flex items-center justify-between text-sm">
                <p className="text-muted-foreground">
                    Page {page} of {totalPages}
                </p>
                <div className="flex gap-2">
                    <button
                        disabled={page <= 1 || loading}
                        onClick={() => setPage((p) => p - 1)}
                        className="rounded-lg border px-3 py-2 disabled:opacity-40"
                    >
                        Previous
                    </button>
                    <button
                        disabled={page >= totalPages || loading}
                        onClick={() => setPage((p) => p + 1)}
                        className="rounded-lg border px-3 py-2 disabled:opacity-40"
                    >
                        Next
                    </button>
                </div>
            </div>
        </div>
    );
}
