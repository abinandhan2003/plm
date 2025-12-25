import { useState } from 'react';
import { useConfiguration } from '../../context/ConfigurationContext';
import { Users, Plus, Edit, Trash2, Mail, User } from 'lucide-react';
import Modal from '../common/Modal';

export default function TeamManagement() {
    const { users, setUsers, roles } = useConfiguration();
    const [showAddModal, setShowAddModal] = useState(false);
    const [showEditModal, setShowEditModal] = useState(false);
    const [editingUser, setEditingUser] = useState(null);
    const [formData, setFormData] = useState({ name: '', email: '', role: 'engineer' });

    const handleAddUser = () => {
        const newUser = {
            id: crypto.randomUUID(),
            name: formData.name,
            email: formData.email,
            role: formData.role,
            avatar: null
        };
        setUsers([...users, newUser]);
        setShowAddModal(false);
        setFormData({ name: '', email: '', role: 'engineer' });
    };

    const handleEditUser = (user) => {
        setEditingUser(user);
        setFormData({ name: user.name, email: user.email, role: user.role });
        setShowEditModal(true);
    };

    const handleUpdateUser = () => {
        setUsers(users.map(u => u.id === editingUser.id ? { ...u, ...formData } : u));
        setShowEditModal(false);
        setEditingUser(null);
    };

    const handleDeleteUser = (userId) => {
        if (window.confirm('Delete this user?')) {
            setUsers(users.filter(u => u.id !== userId));
        }
    };

    return (
        <div className="space-y-6 animate-fade-in">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-3">
                        <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center">
                            <Users className="w-5 h-5 text-blue-600" />
                        </div>
                        Team Management
                    </h1>
                    <p className="text-slate-500 mt-1">Manage users and team members</p>
                </div>
                <button onClick={() => { setFormData({ name: '', email: '', role: 'engineer' }); setShowAddModal(true); }} className="btn btn-primary">
                    <Plus className="w-4 h-4" /> Add User
                </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="bg-white rounded-xl p-5 border border-slate-200">
                    <p className="text-sm text-slate-500">Total Users</p>
                    <p className="text-2xl font-bold text-slate-900 mt-1">{users.length}</p>
                </div>
                <div className="bg-white rounded-xl p-5 border border-slate-200">
                    <p className="text-sm text-slate-500">Roles</p>
                    <p className="text-2xl font-bold text-blue-600 mt-1">{roles.length}</p>
                </div>
                <div className="bg-white rounded-xl p-5 border border-slate-200">
                    <p className="text-sm text-slate-500">Admins</p>
                    <p className="text-2xl font-bold text-violet-600 mt-1">{users.filter(u => u.role === 'admin').length}</p>
                </div>
            </div>

            <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
                <table className="table">
                    <thead>
                        <tr>
                            <th>User</th>
                            <th>Email</th>
                            <th>Role</th>
                            <th className="text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {users.map((user) => (
                            <tr key={user.id}>
                                <td>
                                    <div className="flex items-center gap-3">
                                        <div className="w-9 h-9 bg-gradient-to-br from-primary-500 to-primary-700 rounded-full flex items-center justify-center text-white font-medium text-sm">
                                            {user.name.charAt(0)}
                                        </div>
                                        <span className="font-medium text-slate-900">{user.name}</span>
                                    </div>
                                </td>
                                <td className="text-slate-500">{user.email}</td>
                                <td><span className="badge badge-primary capitalize">{user.role}</span></td>
                                <td className="text-right">
                                    <button onClick={() => handleEditUser(user)} className="p-1.5 text-slate-400 hover:text-primary-600"><Edit className="w-4 h-4" /></button>
                                    <button onClick={() => handleDeleteUser(user.id)} className="p-1.5 text-slate-400 hover:text-red-600"><Trash2 className="w-4 h-4" /></button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            <Modal isOpen={showAddModal || showEditModal} onClose={() => { setShowAddModal(false); setShowEditModal(false); }} title={showEditModal ? 'Edit User' : 'Add User'} size="md">
                <div className="p-6 space-y-4">
                    <div>
                        <label className="label">Full Name</label>
                        <div className="relative">
                            <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                            <input type="text" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} className="input pl-10" placeholder="John Doe" />
                        </div>
                    </div>
                    <div>
                        <label className="label">Email</label>
                        <div className="relative">
                            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                            <input type="email" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} className="input pl-10" placeholder="john@example.com" />
                        </div>
                    </div>
                    <div>
                        <label className="label">Role</label>
                        <select value={formData.role} onChange={(e) => setFormData({ ...formData, role: e.target.value })} className="select">
                            {roles.map(role => <option key={role.id} value={role.id}>{role.name}</option>)}
                        </select>
                    </div>
                </div>
                <div className="px-6 py-4 bg-slate-50 border-t flex justify-end gap-3">
                    <button onClick={() => { setShowAddModal(false); setShowEditModal(false); }} className="btn btn-secondary">Cancel</button>
                    <button onClick={showEditModal ? handleUpdateUser : handleAddUser} className="btn btn-primary">{showEditModal ? 'Save' : 'Add User'}</button>
                </div>
            </Modal>
        </div>
    );
}
