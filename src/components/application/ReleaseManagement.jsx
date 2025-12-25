import { useState } from 'react';
import { useConfiguration } from '../../context/ConfigurationContext';
import { Plus, Search, Rocket } from 'lucide-react';
import Modal from '../common/Modal';
import DynamicForm from '../common/DynamicForm';
import DynamicTable from '../common/DynamicTable';

export default function ReleaseManagement() {
    const { entityConfigs, entityData, createEntity, updateEntity, deleteEntity, generateId } = useConfiguration();
    const [showCreateModal, setShowCreateModal] = useState(false);
    const [showEditModal, setShowEditModal] = useState(false);
    const [selectedItem, setSelectedItem] = useState(null);
    const [formValues, setFormValues] = useState({});
    const [searchQuery, setSearchQuery] = useState('');

    const config = entityConfigs.Release;
    const releases = entityData.Release || [];
    const filteredReleases = releases.filter(r => !searchQuery || r.name?.toLowerCase().includes(searchQuery.toLowerCase()));

    const handleCreate = () => { setFormValues({ releaseId: generateId('Release'), status: 'Planning' }); setShowCreateModal(true); };
    const handleEdit = (item) => { setSelectedItem(item); setFormValues({ ...item }); setShowEditModal(true); };
    const handleDelete = (item) => { if (window.confirm(`Delete release "${item.name}"?`)) deleteEntity('Release', item.id); };
    const handleSubmitCreate = (values) => { createEntity('Release', values); setShowCreateModal(false); };
    const handleSubmitEdit = (values) => { updateEntity('Release', selectedItem.id, values); setShowEditModal(false); };

    return (
        <div className="space-y-6 animate-fade-in">
            <div className="flex items-center justify-between">
                <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-3">
                    <div className="w-10 h-10 bg-purple-100 rounded-xl flex items-center justify-center"><Rocket className="w-5 h-5 text-purple-600" /></div>
                    Product Release
                </h1>
                <button onClick={handleCreate} className="btn btn-primary"><Plus className="w-4 h-4" /> New Release</button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
                {['Planning', 'Development', 'Testing', 'Released'].map(status => (
                    <div key={status} className="bg-white rounded-xl p-5 border border-slate-200">
                        <p className="text-sm text-slate-500">{status}</p>
                        <p className="text-2xl font-bold text-slate-900 mt-1">{releases.filter(r => r.status === status).length}</p>
                    </div>
                ))}
            </div>

            <div className="bg-white rounded-xl p-4 border border-slate-200">
                <div className="relative max-w-md">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                    <input type="text" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} placeholder="Search releases..." className="input pl-10" />
                </div>
            </div>

            <DynamicTable data={filteredReleases} columns={config.attributes} onEdit={handleEdit} onDelete={handleDelete} />

            <Modal isOpen={showCreateModal} onClose={() => setShowCreateModal(false)} title="New Release" size="lg">
                <DynamicForm attributes={config.attributes} values={formValues} onChange={setFormValues} onSubmit={handleSubmitCreate} onCancel={() => setShowCreateModal(false)} submitLabel="Create" />
            </Modal>
            <Modal isOpen={showEditModal} onClose={() => setShowEditModal(false)} title="Edit Release" size="lg">
                <DynamicForm attributes={config.attributes} values={formValues} onChange={setFormValues} onSubmit={handleSubmitEdit} onCancel={() => setShowEditModal(false)} submitLabel="Save" />
            </Modal>
        </div>
    );
}
