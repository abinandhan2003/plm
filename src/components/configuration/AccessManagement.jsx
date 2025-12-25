import { useState } from 'react';
import { useConfiguration } from '../../context/ConfigurationContext';
import { Shield, Plus, Edit, Trash2, Save, Users, Key } from 'lucide-react';
import Modal from '../common/Modal';

export default function AccessManagement() {
    const { roles, setRoles, users, setUsers } = useConfiguration();
    const [activeTab, setActiveTab] = useState('roles');
    const [showAddModal, setShowAddModal] = useState(false);
    const [showEditModal, setShowEditModal] = useState(false);
    const [editingItem, setEditingItem] = useState(null);
    const [formData, setFormData] = useState({ name: '', permissions: [] });

    const allPermissions = ['read', 'write', 'approve', 'delete', 'configure', 'verify', 'all'];

    const handleAddRole = () => {
        const newRole = {
            id: formData.name.toLowerCase().replace(/\s+/g, '_'),
            name: formData.name,
            permissions: formData.permissions
        };
        setRoles([...roles, newRole]);
        setShowAddModal(false);
        setFormData({ name: '', permissions: [] });
    };

    const handleEditRole = (role) => {
        setEditingItem(role);
        setFormData({ name: role.name, permissions: role.permissions });
        setShowEditModal(true);
    };

    const handleUpdateRole = () => {
        setRoles(roles.map(r => r.id === editingItem.id ? { ...r, name: formData.name, permissions: formData.permissions } : r));
        setShowEditModal(false);
        setEditingItem(null);
    };

    const handleDeleteRole = (roleId) => {
        if (window.confirm('Delete this role?')) {
            setRoles(roles.filter(r => r.id !== roleId));
        }
    };

    const togglePermission = (perm) => {
        if (formData.permissions.includes(perm)) {
            setFormData({ ...formData, permissions: formData.permissions.filter(p => p !== perm) });
        } else {
            setFormData({ ...formData, permissions: [...formData.permissions, perm] });
        }
    };

    return (
        <div className="space-y-6 animate-fade-in">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-3">
                        <div className="w-10 h-10 bg-emerald-100 rounded-xl flex items-center justify-center">
                            <Shield className="w-5 h-5 text-emerald-600" />
                        </div>
                        Access Management
                    </h1>
                    <p className="text-slate-500 mt-1">Manage roles and permissions</p>
                </div>
                <button onClick={() => { setFormData({ name: '', permissions: [] }); setShowAddModal(true); }} className="btn btn-primary">
                    <Plus className="w-4 h-4" /> Add Role
                </button>
            </div>

            {/* Tabs */}
            <div className="flex gap-1 bg-slate-100 p-1 rounded-lg w-fit">
                <button onClick={() => setActiveTab('roles')} className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${activeTab === 'roles' ? 'bg-white text-primary-600 shadow-sm' : 'text-slate-600 hover:text-slate-900'}`}>
                    <Key className="w-4 h-4 inline-block mr-2" />Roles
                </button>
                <button onClick={() => setActiveTab('users')} className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${activeTab === 'users' ? 'bg-white text-primary-600 shadow-sm' : 'text-slate-600 hover:text-slate-900'}`}>
                    <Users className="w-4 h-4 inline-block mr-2" />Users
                </button>
            </div>

            {activeTab === 'roles' && (
                <div className="bg-white rounded-xl border border-slate-200">
                    <div className="divide-y divide-slate-100">
                        {roles.map((role) => (
                            <div key={role.id} className="px-6 py-4 flex items-center justify-between hover:bg-slate-50">
                                <div>
                                    <h3 className="font-medium text-slate-900">{role.name}</h3>
                                    <div className="flex flex-wrap gap-1 mt-2">
                                        {role.permissions.map((perm) => (
                                            <span key={perm} className="text-xs bg-primary-100 text-primary-700 px-2 py-0.5 rounded-full capitalize">{perm}</span>
                                        ))}
                                    </div>
                                </div>
                                <div className="flex items-center gap-1">
                                    <button onClick={() => handleEditRole(role)} className="p-2 text-slate-400 hover:text-primary-600 hover:bg-primary-50 rounded-lg">
                                        <Edit className="w-4 h-4" />
                                    </button>
                                    <button onClick={() => handleDeleteRole(role.id)} className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg">
                                        <Trash2 className="w-4 h-4" />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {activeTab === 'users' && (
                <div className="bg-white rounded-xl border border-slate-200">
                    <div className="divide-y divide-slate-100">
                        {users.map((user) => (
                            <div key={user.id} className="px-6 py-4 flex items-center justify-between hover:bg-slate-50">
                                <div className="flex items-center gap-4">
                                    <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-primary-700 rounded-full flex items-center justify-center text-white font-medium">
                                        {user.name.charAt(0)}
                                    </div>
                                    <div>
                                        <h3 className="font-medium text-slate-900">{user.name}</h3>
                                        <p className="text-sm text-slate-500">{user.email}</p>
                                    </div>
                                </div>
                                <span className="badge badge-primary capitalize">{user.role}</span>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* Add/Edit Role Modal */}
            <Modal isOpen={showAddModal || showEditModal} onClose={() => { setShowAddModal(false); setShowEditModal(false); }} title={showEditModal ? 'Edit Role' : 'Add New Role'} size="md">
                <div className="p-6 space-y-4">
                    <div>
                        <label className="label">Role Name</label>
                        <input type="text" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} className="input" placeholder="e.g., Project Lead" />
                    </div>
                    <div>
                        <label className="label">Permissions</label>
                        <div className="flex flex-wrap gap-2 mt-2">
                            {allPermissions.map((perm) => (
                                <button
                                    key={perm}
                                    onClick={() => togglePermission(perm)}
                                    className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors capitalize ${formData.permissions.includes(perm) ? 'bg-primary-600 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                                        }`}
                                >
                                    {perm}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
                <div className="px-6 py-4 bg-slate-50 border-t border-slate-200 flex justify-end gap-3">
                    <button onClick={() => { setShowAddModal(false); setShowEditModal(false); }} className="btn btn-secondary">Cancel</button>
                    <button onClick={showEditModal ? handleUpdateRole : handleAddRole} className="btn btn-primary">
                        <Save className="w-4 h-4" /> {showEditModal ? 'Save Changes' : 'Add Role'}
                    </button>
                </div>
            </Modal>
        </div>
    );
}
