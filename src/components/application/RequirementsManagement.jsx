import { useState } from 'react';
import { useConfiguration } from '../../context/ConfigurationContext';
import { Plus, Grid, List, Search, ClipboardList } from 'lucide-react';
import Modal from '../common/Modal';
import DynamicForm from '../common/DynamicForm';
import DynamicCard from '../common/DynamicCard';
import DynamicTable from '../common/DynamicTable';

export default function RequirementsManagement() {
    const { entityConfigs, entityData, createEntity, updateEntity, deleteEntity, generateId } = useConfiguration();
    const [viewMode, setViewMode] = useState('cards');
    const [showCreateModal, setShowCreateModal] = useState(false);
    const [showEditModal, setShowEditModal] = useState(false);
    const [selectedItem, setSelectedItem] = useState(null);
    const [formValues, setFormValues] = useState({});
    const [searchQuery, setSearchQuery] = useState('');

    const config = entityConfigs.Requirement;
    const requirements = entityData.Requirement || [];

    const filteredRequirements = requirements.filter(req => {
        return !searchQuery ||
            req.title?.toLowerCase().includes(searchQuery.toLowerCase()) ||
            req.reqId?.toLowerCase().includes(searchQuery.toLowerCase());
    });

    const handleCreate = () => {
        const generatedId = generateId('Requirement');
        setFormValues({ reqId: generatedId, status: 'Draft' });
        setShowCreateModal(true);
    };

    const handleEdit = (req) => {
        setSelectedItem(req);
        setFormValues({ ...req });
        setShowEditModal(true);
    };

    const handleDelete = (req) => {
        if (window.confirm(`Are you sure you want to delete "${req.title}"?`)) {
            deleteEntity('Requirement', req.id);
        }
    };

    const handleSubmitCreate = (values) => {
        createEntity('Requirement', values);
        setShowCreateModal(false);
        setFormValues({});
    };

    const handleSubmitEdit = (values) => {
        updateEntity('Requirement', selectedItem.id, values);
        setShowEditModal(false);
        setSelectedItem(null);
        setFormValues({});
    };

    const stats = {
        total: requirements.length,
        approved: requirements.filter(r => r.status === 'Approved').length,
        draft: requirements.filter(r => r.status === 'Draft').length,
        implemented: requirements.filter(r => r.status === 'Implemented').length,
    };

    return (
        <div className="space-y-6 animate-fade-in">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-3">
                        <div className="w-10 h-10 bg-violet-100 rounded-xl flex items-center justify-center">
                            <ClipboardList className="w-5 h-5 text-violet-600" />
                        </div>
                        Requirements Management
                    </h1>
                    <p className="text-slate-500 mt-1">Track and manage product requirements</p>
                </div>
                <button onClick={handleCreate} className="btn btn-primary">
                    <Plus className="w-4 h-4" />
                    Create Requirement
                </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="bg-white rounded-xl p-5 border border-slate-200">
                    <p className="text-sm text-slate-500">Total Requirements</p>
                    <p className="text-2xl font-bold text-slate-900 mt-1">{stats.total}</p>
                </div>
                <div className="bg-white rounded-xl p-5 border border-slate-200">
                    <p className="text-sm text-slate-500">Approved</p>
                    <p className="text-2xl font-bold text-emerald-600 mt-1">{stats.approved}</p>
                </div>
                <div className="bg-white rounded-xl p-5 border border-slate-200">
                    <p className="text-sm text-slate-500">Draft</p>
                    <p className="text-2xl font-bold text-slate-600 mt-1">{stats.draft}</p>
                </div>
                <div className="bg-white rounded-xl p-5 border border-slate-200">
                    <p className="text-sm text-slate-500">Implemented</p>
                    <p className="text-2xl font-bold text-blue-600 mt-1">{stats.implemented}</p>
                </div>
            </div>

            <div className="flex items-center justify-between gap-4 bg-white rounded-xl p-4 border border-slate-200">
                <div className="relative flex-1 max-w-md">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                    <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Search requirements..."
                        className="input pl-10"
                    />
                </div>
                <div className="flex items-center bg-slate-100 rounded-lg p-1">
                    <button onClick={() => setViewMode('cards')} className={`p-2 rounded-md transition-colors ${viewMode === 'cards' ? 'bg-white text-primary-600 shadow-sm' : 'text-slate-500'}`}>
                        <Grid className="w-4 h-4" />
                    </button>
                    <button onClick={() => setViewMode('table')} className={`p-2 rounded-md transition-colors ${viewMode === 'table' ? 'bg-white text-primary-600 shadow-sm' : 'text-slate-500'}`}>
                        <List className="w-4 h-4" />
                    </button>
                </div>
            </div>

            {viewMode === 'cards' ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                    {filteredRequirements.length > 0 ? (
                        filteredRequirements.map((req) => (
                            <DynamicCard key={req.id} data={req} config={config} onEdit={handleEdit} onDelete={handleDelete} />
                        ))
                    ) : (
                        <div className="col-span-full bg-white rounded-xl border border-slate-200 p-12 text-center">
                            <ClipboardList className="w-12 h-12 text-slate-300 mx-auto mb-4" />
                            <h3 className="text-lg font-medium text-slate-900 mb-2">No requirements found</h3>
                            <button onClick={handleCreate} className="btn btn-primary mt-4">
                                <Plus className="w-4 h-4" /> Create Requirement
                            </button>
                        </div>
                    )}
                </div>
            ) : (
                <DynamicTable data={filteredRequirements} columns={config.attributes.slice(0, 6)} onEdit={handleEdit} onDelete={handleDelete} />
            )}

            <Modal isOpen={showCreateModal} onClose={() => setShowCreateModal(false)} title="Create New Requirement" size="lg">
                <DynamicForm attributes={config.attributes} values={formValues} onChange={setFormValues} onSubmit={handleSubmitCreate} onCancel={() => setShowCreateModal(false)} submitLabel="Create Requirement" />
            </Modal>

            <Modal isOpen={showEditModal} onClose={() => setShowEditModal(false)} title="Edit Requirement" size="lg">
                <DynamicForm attributes={config.attributes} values={formValues} onChange={setFormValues} onSubmit={handleSubmitEdit} onCancel={() => setShowEditModal(false)} submitLabel="Save Changes" />
            </Modal>
        </div>
    );
}
