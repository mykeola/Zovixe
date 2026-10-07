'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { User, UserRole } from '@/types';
import { apiClient } from '@/lib/api-client';
import { useAuth } from '@/context/AuthContext';
import {
  UserPlus,
  Shield,
  PenTool,
  Headphones,
  Trash2,
  Edit2,
  CheckCircle,
  XCircle,
  RefreshCw,
  KeyRound,
  Sparkles,
} from 'lucide-react';

export function TeamUsersView() {
  const { user: currentUser } = useAuth();
  const [users, setUsers] = useState<User[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [editingUser, setEditingUser] = useState<User | null>(null);

  // Form
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<UserRole>('content_writer');
  const [isActive, setIsActive] = useState<boolean>(true);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const fetchUsers = useCallback(async () => {
    setIsLoading(true);
    try {
      const res = await apiClient.getAdminUsers();
      if (res.success && res.data) {
        setUsers(res.data);
      }
    } catch (err) {
      console.error('Failed to load team users:', err);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    let active = true;
    fetchUsers();
    return () => {
      active = false;
    };
  }, [fetchUsers]);

  const openModal = (userToEdit?: User) => {
    setErrorMessage(null);
    if (userToEdit) {
      setEditingUser(userToEdit);
      setName(userToEdit.name);
      setEmail(userToEdit.email);
      setPassword('');
      setRole(userToEdit.role);
      setIsActive(userToEdit.is_active);
    } else {
      setEditingUser(null);
      setName('');
      setEmail('');
      setPassword('');
      setRole('content_writer');
      setIsActive(true);
    }
    setIsModalOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    setIsSubmitting(true);

    try {
      if (editingUser) {
        const payload: any = { name, email, role, is_active: isActive };
        if (password.trim()) payload.password = password;

        const res = await apiClient.updateAdminUser(editingUser.id, payload);
        if (res.success && res.data) {
          setUsers((prev) => prev.map((u) => (u.id === editingUser.id ? res.data! : u)));
          setIsModalOpen(false);
        } else {
          setErrorMessage(res.message || 'Failed to update user.');
        }
      } else {
        if (!password.trim()) {
          setErrorMessage('Password is required when creating a new user.');
          setIsSubmitting(false);
          return;
        }

        const res = await apiClient.createAdminUser({ name, email, password, role });
        if (res.success && res.data) {
          setUsers((prev) => [res.data!, ...prev]);
          setIsModalOpen(false);
        } else {
          setErrorMessage(res.message || 'Failed to create user account.');
        }
      }
    } catch (err) {
      setErrorMessage('Network error occurred.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async (userToDelete: User) => {
    if (userToDelete.id === currentUser?.id) {
      alert('You cannot delete your own active administrator account.');
      return;
    }

    if (!window.confirm(`Delete user account "${userToDelete.name}" (${userToDelete.email})?`)) {
      return;
    }

    try {
      const res = await apiClient.deleteAdminUser(userToDelete.id);
      if (res.success) {
        setUsers((prev) => prev.filter((u) => u.id !== userToDelete.id));
      } else {
        alert(res.message || 'Failed to delete user.');
      }
    } catch (err) {
      alert('Network error deleting user.');
    }
  };

  const renderRoleIcon = (userRole: UserRole) => {
    switch (userRole) {
      case 'admin':
        return <Shield className="w-3.5 h-3.5 text-[#F5C518]" />;
      case 'content_writer':
        return <PenTool className="w-3.5 h-3.5 text-white" />;
      case 'personal_assistant':
        return <Headphones className="w-3.5 h-3.5 text-neutral-300" />;
    }
  };

  return (
    <div className="space-y-6 font-sans">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight flex items-center gap-2">
            Team & Role Provisioning
            <span className="text-xs font-mono px-3 py-1 rounded-full bg-[#1F1F1F] text-[#F5C518] border border-[#2E2E2E]">
              Admin Only
            </span>
          </h1>
          <p className="text-sm text-neutral-400 mt-1">
            Create and manage team members with bounded capabilities (Content Writers, Personal Assistants, Admins).
          </p>
        </div>

        <button
          type="button"
          onClick={() => openModal()}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#F5C518] hover:bg-[#E5B70E] text-black font-bold text-xs shadow-md shadow-[#F5C518]/20 transition-all hover:-translate-y-0.5 cursor-pointer"
        >
          <UserPlus className="w-4 h-4" />
          Add Team Member
        </button>
      </div>

      {/* Role explanation cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <div className="p-6 rounded-3xl border border-[#222222] bg-[#141414] space-y-2">
          <div className="flex items-center gap-2 font-bold text-white text-xs mb-1">
            <div className="w-6 h-6 rounded-lg bg-[#0A0A0A] border border-[#2A2A2A] flex items-center justify-center text-white">
              <PenTool className="w-3.5 h-3.5" />
            </div>
            <span>Content Writer</span>
          </div>
          <p className="text-xs text-neutral-400 leading-relaxed">
            Solely authorized to draft, edit, and publish technical blog posts. Blocked from leads and user rosters.
          </p>
        </div>

        <div className="p-6 rounded-3xl border border-[#222222] bg-[#141414] space-y-2">
          <div className="flex items-center gap-2 font-bold text-white text-xs mb-1">
            <div className="w-6 h-6 rounded-lg bg-[#0A0A0A] border border-[#2A2A2A] flex items-center justify-center text-neutral-300">
              <Headphones className="w-3.5 h-3.5" />
            </div>
            <span>Personal Assistant</span>
          </div>
          <p className="text-xs text-neutral-400 leading-relaxed">
            Manages inbound leads, stages, and multi-channel outreach notes. Blocked from editorial publishing.
          </p>
        </div>

        <div className="p-6 rounded-3xl border border-[#222222] bg-[#141414] space-y-2">
          <div className="flex items-center gap-2 font-bold text-white text-xs mb-1">
            <div className="w-6 h-6 rounded-lg bg-[#0A0A0A] border border-[#2A2A2A] flex items-center justify-center text-[#F5C518]">
              <Shield className="w-3.5 h-3.5" />
            </div>
            <span>Super Administrator</span>
          </div>
          <p className="text-xs text-neutral-400 leading-relaxed">
            Unrestricted access: user provisioning, system security, blog publishing, and CRM pipeline.
          </p>
        </div>
      </div>

      {/* Users table */}
      <div className="border border-[#222222] rounded-3xl bg-[#141414] overflow-hidden">
        {isLoading ? (
          <div className="p-16 text-center text-neutral-400">
            <div className="w-8 h-8 border-2 border-neutral-700 border-t-[#F5C518] rounded-full animate-spin mx-auto mb-3" />
            <p className="text-xs font-mono uppercase tracking-wider">Loading team roster...</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[640px]">
              <thead>
                <tr className="border-b border-[#222222] bg-[#0E0E0E] text-[11px] font-bold text-neutral-400 uppercase tracking-wider">
                  <th className="py-3.5 px-5">Staff Member</th>
                  <th className="py-3.5 px-4">Role Permission</th>
                  <th className="py-3.5 px-4">Status</th>
                  <th className="py-3.5 px-4">Enrolled</th>
                  <th className="py-3.5 px-5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#1F1F1F] text-xs text-neutral-300">
                {users.map((u) => (
                  <tr key={u.id} className="hover:bg-[#1A1A1A] transition-colors group">
                    <td className="py-4 px-5">
                      <div>
                        <p className="font-bold text-white flex items-center gap-2">
                          {u.name}
                          {u.id === currentUser?.id && (
                            <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-[#1F1F1F] text-[#F5C518] border border-[#2E2E2E]">
                              Active Session
                            </span>
                          )}
                        </p>
                        <p className="text-[11px] text-neutral-500 mt-0.5 font-mono">{u.email}</p>
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <span className="inline-flex items-center gap-1.5 text-[11px] px-3 py-1 rounded-full bg-[#0A0A0A] border border-[#2A2A2A] text-white font-medium">
                        {renderRoleIcon(u.role)}
                        {u.role_label}
                      </span>
                    </td>
                    <td className="py-4 px-4">
                      {u.is_active ? (
                        <span className="inline-flex items-center gap-1.5 text-[11px] text-emerald-400 font-semibold">
                          <CheckCircle className="w-3.5 h-3.5" /> Active
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 text-[11px] text-red-400 font-semibold">
                          <XCircle className="w-3.5 h-3.5" /> Deactivated
                        </span>
                      )}
                    </td>
                    <td className="py-4 px-4 text-neutral-400 font-mono text-[11px]">
                      {u.created_at ? new Date(u.created_at).toLocaleDateString() : '—'}
                    </td>
                    <td className="py-4 px-5 text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          type="button"
                          onClick={() => openModal(u)}
                          title="Edit User"
                          className="p-2 rounded-xl text-neutral-400 hover:text-[#F5C518] hover:bg-[#252525] transition-colors"
                        >
                          <Edit2 className="w-4 h-4" />
                        </button>
                        {u.id !== currentUser?.id && (
                          <button
                            type="button"
                            onClick={() => handleDelete(u)}
                            title="Delete User"
                            className="p-2 rounded-xl text-neutral-400 hover:text-red-400 hover:bg-[#252525] transition-colors"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* User Create / Edit Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="w-full max-w-md bg-[#141414] border border-[#222222] rounded-3xl shadow-2xl overflow-hidden">
            <div className="p-6 border-b border-[#222222] flex items-center justify-between">
              <h3 className="text-lg font-bold text-white tracking-tight">
                {editingUser ? 'Edit Staff Member' : 'Provision Team Member'}
              </h3>
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="text-neutral-400 hover:text-white"
              >
                ✕
              </button>
            </div>

            {errorMessage && (
              <div className="p-3.5 bg-red-500/15 border-b border-red-500/30 text-xs text-red-400 font-medium">
                {errorMessage}
              </div>
            )}

            <form onSubmit={handleSubmit} className="p-6 space-y-4 text-xs">
              <div>
                <label className="block text-[11px] font-bold text-neutral-300 uppercase tracking-wider mb-1.5">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Maya Lin"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-[#0A0A0A] border border-[#2A2A2A] text-white text-xs focus:outline-none focus:border-[#F5C518]"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-neutral-300 uppercase tracking-wider mb-1.5">
                  Email Address *
                </label>
                <input
                  type="email"
                  required
                  placeholder="name@zovixe.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-[#0A0A0A] border border-[#2A2A2A] text-white text-xs focus:outline-none focus:border-[#F5C518]"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-neutral-300 uppercase tracking-wider mb-1.5">
                  {editingUser ? 'New Password (Leave blank to keep current)' : 'Account Password *'}
                </label>
                <div className="relative">
                  <KeyRound className="w-4 h-4 text-neutral-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="password"
                    placeholder="Min 8 characters"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#0A0A0A] border border-[#2A2A2A] text-white text-xs focus:outline-none focus:border-[#F5C518]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-neutral-300 uppercase tracking-wider mb-1.5">
                  Role Assignment *
                </label>
                <select
                  value={role}
                  onChange={(e) => setRole(e.target.value as UserRole)}
                  className="w-full px-4 py-2.5 rounded-xl bg-[#0A0A0A] border border-[#2A2A2A] text-white text-xs focus:outline-none focus:border-[#F5C518]"
                >
                  <option value="content_writer">Content Writer (Blog publishing only)</option>
                  <option value="personal_assistant">Personal Assistant (Leads & Outreach CRM only)</option>
                  <option value="admin">Administrator (Full unrestricted access)</option>
                </select>
              </div>

              {editingUser && (
                <div className="flex items-center gap-2 pt-1">
                  <input
                    type="checkbox"
                    id="isActiveCheckbox"
                    checked={isActive}
                    onChange={(e) => setIsActive(e.target.checked)}
                    className="rounded bg-[#0A0A0A] border-[#2A2A2A] text-[#F5C518] focus:ring-[#F5C518]"
                  />
                  <label htmlFor="isActiveCheckbox" className="text-xs text-neutral-300 select-none">
                    Account is active and authorized to log in
                  </label>
                </div>
              )}

              <div className="flex items-center justify-end gap-2 pt-3 border-t border-[#1F1F1F]">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 rounded-full text-neutral-400 hover:text-white text-xs font-medium"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="px-6 py-2.5 rounded-full bg-[#F5C518] hover:bg-[#E5B70E] text-black font-bold text-xs shadow-md shadow-[#F5C518]/20 transition-all disabled:opacity-50"
                >
                  {isSubmitting ? 'Saving...' : editingUser ? 'Update Staff Member' : 'Provision Account'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
