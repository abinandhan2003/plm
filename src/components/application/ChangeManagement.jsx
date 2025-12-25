import { useState } from 'react';
import { useConfiguration } from '../../context/ConfigurationContext';
import { Plus, Search, GitBranch } from 'lucide-react';
import Modal from '../common/Modal';
import DynamicForm from '../common/DynamicForm';
import DynamicTable from '../common/DynamicTable';

export default function ChangeManagement() {
    const { entityConfigs, entityData, createEntity, updateEntity, deleteEntity, generateId } = useConfiguration();
    const [showCreateModal, setShowCreateModal] = useState(false);
    const [showEditModal, setShowEditModal] = useState(false);
    const [selectedItem, setSelectedItem] = useState(null);
    const [formValues, setFormValues] = useState({});
    const [searchQuery, setSearchQuery] = useState('');

    const config = entityConfigs.Change;
    const changes = entityData.Change || [];

    const filteredChanges = changes.filter(c => !searchQuery ||
        c.title?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        c.changeId?.toLowerCase().includes(searchQuery.toLowerCase()));

    const handleCreate = () => {
        setFormValues({ changeId: generateId('Change'), status: 'Submitted' });
        setShowCreateModal(true);
    };

    const handleEdit = (item) => {
        setSelectedItem(item);
        setFormValues({ ...item });
        setShowEditModal(true);
    };

    const handleDelete = (item) => {
        if (window.confirm(`Delete change request "${item.title}"?`)) {
            deleteEntity('Change', item.id);
        }
    };

    const handleSubmitCreate = (values) => { createEntity('Change', values); setShowCreateModal(false); setFormValues({}); };
    const handleSubmitEdit = (values) => { updateEntity('Change', selectedItem.id, values); setShowEditModal(false); setFormValues({}); };

    return (
        <div className="space-y-6 animate-fade-in">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-3">
                        <div className="w-10 h-10 bg-rose-100 rounded-xl flex items-center justify-center">
                            <GitBranch className="w-5 h-5 text-rose-600" />
                        </div>
                        Change Management
                    </h1>
                    <p className="text-slate-500 mt-1">Track engineering change requests</p>
                </div>
                <button onClick={handleCreate} className="btn btn-primary"><Plus className="w-4 h-4" /> New Change Request</button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
                <div className="bg-white rounded-xl p-5 border border-slate-200">
                    <p className="text-sm text-slate-500">Total Changes</p>
                    <p className="text-2xl font-bold text-slate-900 mt-1">{changes.length}</p>
                </div>
                <div className="bg-white rounded-xl p-5 border border-slate-200">
                    <p className="text-sm text-slate-500">Under Review</p>
                    <p className="text-2xl font-bold text-amber-600 mt-1">{changes.filter(c => c.status === 'Under Review').length}</p>
                </div>
                <div className="bg-white rounded-xl p-5 border border-slate-200">
                    <p className="text-sm text-slate-500">Approved</p>
                    <p className="text-2xl font-bold text-emerald-600 mt-1">{changes.filter(c => c.status === 'Approved').length}</p>
                </div>
                <div className="bg-white rounded-xl p-5 border border-slate-200">
                    <p className="text-sm text-slate-500">Implemented</p>
                    <p className="text-2xl font-bold text-blue-600 mt-1">{changes.filter(c => c.status === 'Implemented').length}</p>
                </div>
            </div>

            <div className="bg-white rounded-xl p-4 border border-slate-200">
                <div className="relative max-w-md">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                    <input type="text" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} placeholder="Search changes..." className="input pl-10" />
                </div>
            </div>

            <DynamicTable data={filteredChanges} columns={config.attributes} onEdit={handleEdit} onDelete={handleDelete} emptyMessage="No change requests found." />

            <Modal isOpen={showCreateModal} onClose={() => setShowCreateModal(false)} title="New Change Request" size="lg">
                <DynamicForm attributes={config.attributes} values={formValues} onChange={setFormValues} onSubmit={handleSubmitCreate} onCancel={() => setShowCreateModal(false)} submitLabel="Create" />
            </Modal>
            <Modal isOpen={showEditModal} onClose={() => setShowEditModal(false)} title="Edit Change Request" size="lg">
                <DynamicForm attributes={config.attributes} values={formValues} onChange={setFormValues} onSubmit={handleSubmitEdit} onCancel={() => setShowEditModal(false)} submitLabel="Save" />
            </Modal>
        </div>
    );
}
