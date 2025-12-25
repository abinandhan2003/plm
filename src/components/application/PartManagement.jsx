import { useState } from 'react';
import { useConfiguration } from '../../context/ConfigurationContext';
import { Plus, Grid, List, Search, Box } from 'lucide-react';
import Modal from '../common/Modal';
import DynamicForm from '../common/DynamicForm';
import DynamicCard from '../common/DynamicCard';
import DynamicTable from '../common/DynamicTable';

export default function PartManagement() {
    const { entityConfigs, entityData, createEntity, updateEntity, deleteEntity, generateId } = useConfiguration();
    const [viewMode, setViewMode] = useState('table');
    const [showCreateModal, setShowCreateModal] = useState(false);
    const [showEditModal, setShowEditModal] = useState(false);
    const [selectedItem, setSelectedItem] = useState(null);
    const [formValues, setFormValues] = useState({});
    const [searchQuery, setSearchQuery] = useState('');

    const config = entityConfigs.Part;
    const parts = entityData.Part || [];

    const filteredParts = parts.filter(part => {
        return !searchQuery ||
            part.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
            part.partNumber?.toLowerCase().includes(searchQuery.toLowerCase());
    });

    const handleCreate = () => {
        const generatedId = generateId('Part');
        setFormValues({ partNumber: generatedId, status: 'Design', revision: 'A' });
        setShowCreateModal(true);
    };

    const handleEdit = (part) => {
        setSelectedItem(part);
        setFormValues({ ...part });
        setShowEditModal(true);
    };

    const handleDelete = (part) => {
        if (window.confirm(`Are you sure you want to delete "${part.name}"?`)) {
            deleteEntity('Part', part.id);
        }
    };

    const handleSubmitCreate = (values) => {
        createEntity('Part', values);
        setShowCreateModal(false);
        setFormValues({});
    };

    const handleSubmitEdit = (values) => {
        updateEntity('Part', selectedItem.id, values);
        setShowEditModal(false);
        setSelectedItem(null);
        setFormValues({});
    };

    const stats = {
        total: parts.length,
        production: parts.filter(p => p.status === 'Production').length,
        design: parts.filter(p => p.status === 'Design').length,
        prototype: parts.filter(p => p.status === 'Prototype').length,
    };

    return (
        <div className="space-y-6 animate-fade-in">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-3">
                        <div className="w-10 h-10 bg-orange-100 rounded-xl flex items-center justify-center">
                            <Box className="w-5 h-5 text-orange-600" />
                        </div>
                        Part Management
                    </h1>
                    <p className="text-slate-500 mt-1">Manage parts and components</p>
                </div>
                <button onClick={handleCreate} className="btn btn-primary">
                    <Plus className="w-4 h-4" />
                    Create Part
                </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="bg-white rounded-xl p-5 border border-slate-200">
                    <p className="text-sm text-slate-500">Total Parts</p>
                    <p className="text-2xl font-bold text-slate-900 mt-1">{stats.total}</p>
                </div>
                <div className="bg-white rounded-xl p-5 border border-slate-200">
                    <p className="text-sm text-slate-500">In Production</p>
                    <p className="text-2xl font-bold text-emerald-600 mt-1">{stats.production}</p>
                </div>
                <div className="bg-white rounded-xl p-5 border border-slate-200">
                    <p className="text-sm text-slate-500">In Design</p>
                    <p className="text-2xl font-bold text-indigo-600 mt-1">{stats.design}</p>
                </div>
                <div className="bg-white rounded-xl p-5 border border-slate-200">
                    <p className="text-sm text-slate-500">Prototype</p>
                    <p className="text-2xl font-bold text-violet-600 mt-1">{stats.prototype}</p>
                </div>
            </div>

            <div className="flex items-center justify-between gap-4 bg-white rounded-xl p-4 border border-slate-200">
                <div className="relative flex-1 max-w-md">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                    <input type="text" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} placeholder="Search parts..." className="input pl-10" />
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
                    {filteredParts.length > 0 ? (
                        filteredParts.map((part) => (
                            <DynamicCard key={part.id} data={part} config={config} onEdit={handleEdit} onDelete={handleDelete} />
                        ))
                    ) : (
                        <div className="col-span-full bg-white rounded-xl border border-slate-200 p-12 text-center">
                            <Box className="w-12 h-12 text-slate-300 mx-auto mb-4" />
                            <h3 className="text-lg font-medium text-slate-900 mb-2">No parts found</h3>
                            <button onClick={handleCreate} className="btn btn-primary mt-4"><Plus className="w-4 h-4" /> Create Part</button>
                        </div>
                    )}
                </div>
            ) : (
                <DynamicTable data={filteredParts} columns={config.attributes.slice(0, 7)} onEdit={handleEdit} onDelete={handleDelete} />
            )}

            <Modal isOpen={showCreateModal} onClose={() => setShowCreateModal(false)} title="Create New Part" size="lg">
                <DynamicForm attributes={config.attributes} values={formValues} onChange={setFormValues} onSubmit={handleSubmitCreate} onCancel={() => setShowCreateModal(false)} submitLabel="Create Part" />
            </Modal>

            <Modal isOpen={showEditModal} onClose={() => setShowEditModal(false)} title="Edit Part" size="lg">
                <DynamicForm attributes={config.attributes} values={formValues} onChange={setFormValues} onSubmit={handleSubmitEdit} onCancel={() => setShowEditModal(false)} submitLabel="Save Changes" />
            </Modal>
        </div>
    );
}
