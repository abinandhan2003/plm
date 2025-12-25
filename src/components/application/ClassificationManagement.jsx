import { useState } from 'react';
import { useConfiguration } from '../../context/ConfigurationContext';
import { Plus, Grid, List, Search, Filter, Tags } from 'lucide-react';
import Modal from '../common/Modal';
import DynamicForm from '../common/DynamicForm';
import DynamicCard from '../common/DynamicCard';
import DynamicTable from '../common/DynamicTable';

export default function ClassificationManagement() {
    const { entityConfigs, entityData, createEntity, updateEntity, deleteEntity, generateId } = useConfiguration();
    const [viewMode, setViewMode] = useState('cards'); // 'cards' or 'table'
    const [showCreateModal, setShowCreateModal] = useState(false);
    const [showEditModal, setShowEditModal] = useState(false);
    const [selectedItem, setSelectedItem] = useState(null);
    const [formValues, setFormValues] = useState({});
    const [searchQuery, setSearchQuery] = useState('');
    const [statusFilter, setStatusFilter] = useState('');

    const config = entityConfigs.Classification;
    const classifications = entityData.Classification || [];

    // Filter classifications
    const filteredClassifications = classifications.filter(cls => {
        const matchesSearch = !searchQuery ||
            cls.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
            cls.classificationId?.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesStatus = !statusFilter || cls.status === statusFilter;
        return matchesSearch && matchesStatus;
    });

    const handleCreate = () => {
        const generatedId = generateId('Classification');
        setFormValues({ classificationId: generatedId, status: 'Active' });
        setShowCreateModal(true);
    };

    const handleEdit = (cls) => {
        setSelectedItem(cls);
        setFormValues({ ...cls });
        setShowEditModal(true);
    };

    const handleDelete = (cls) => {
        if (window.confirm(`Are you sure you want to delete "${cls.name}"?`)) {
            deleteEntity('Classification', cls.id);
        }
    };

    const handleSubmitCreate = (values) => {
        createEntity('Classification', values);
        setShowCreateModal(false);
        setFormValues({});
    };

    const handleSubmitEdit = (values) => {
        updateEntity('Classification', selectedItem.id, values);
        setShowEditModal(false);
        setSelectedItem(null);
        setFormValues({});
    };

    // Stats
    const stats = {
        total: classifications.length,
        active: classifications.filter(c => c.status === 'Active').length,
        inactive: classifications.filter(c => c.status === 'Inactive').length,
    };

    return (
        <div className="space-y-6 animate-fade-in">
            {/* Page Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-3">
                        <div className="w-10 h-10 bg-primary-100 rounded-xl flex items-center justify-center">
                            <Tags className="w-5 h-5 text-primary-600" />
                        </div>
                        Classification Management
                    </h1>
                    <p className="text-slate-500 mt-1">Manage and track classifications</p>
                </div>
                <button onClick={handleCreate} className="btn btn-primary">
                    <Plus className="w-4 h-4" />
                    Create Classification
                </button>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                <div className="bg-white rounded-xl p-5 border border-slate-200">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-slate-500">Total Classifications</p>
                            <p className="text-2xl font-bold text-slate-900 mt-1">{stats.total}</p>
                        </div>
                        <div className="w-12 h-12 bg-slate-100 rounded-xl flex items-center justify-center">
                            <Tags className="w-6 h-6 text-slate-600" />
                        </div>
                    </div>
                </div>
                <div className="bg-white rounded-xl p-5 border border-slate-200">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-slate-500">Active</p>
                            <p className="text-2xl font-bold text-emerald-600 mt-1">{stats.active}</p>
                        </div>
                        <div className="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center">
                            <Tags className="w-6 h-6 text-emerald-600" />
                        </div>
                    </div>
                </div>
                <div className="bg-white rounded-xl p-5 border border-slate-200">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-slate-500">Inactive</p>
                            <p className="text-2xl font-bold text-slate-600 mt-1">{stats.inactive}</p>
                        </div>
                        <div className="w-12 h-12 bg-slate-100 rounded-xl flex items-center justify-center">
                            <Filter className="w-6 h-6 text-slate-600" />
                        </div>
                    </div>
                </div>
            </div>

            {/* Toolbar */}
            <div className="flex items-center justify-between gap-4 bg-white rounded-xl p-4 border border-slate-200">
                {/* Search */}
                <div className="relative flex-1 max-w-md">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                    <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Search classifications..."
                        className="input pl-10"
                    />
                </div>

                <div className="flex items-center gap-3">
                    {/* Status Filter */}
                    <select
                        value={statusFilter}
                        onChange={(e) => setStatusFilter(e.target.value)}
                        className="select w-40"
                    >
                        <option value="">All Status</option>
                        <option value="Active">Active</option>
                        <option value="Inactive">Inactive</option>
                    </select>

                    {/* View Toggle */}
                    <div className="flex items-center bg-slate-100 rounded-lg p-1">
                        <button
                            onClick={() => setViewMode('cards')}
                            className={`p-2 rounded-md transition-colors ${viewMode === 'cards' ? 'bg-white text-primary-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'
                                }`}
                        >
                            <Grid className="w-4 h-4" />
                        </button>
                        <button
                            onClick={() => setViewMode('table')}
                            className={`p-2 rounded-md transition-colors ${viewMode === 'table' ? 'bg-white text-primary-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'
                                }`}
                        >
                            <List className="w-4 h-4" />
                        </button>
                    </div>
                </div>
            </div>

            {/* Content */}
            {viewMode === 'cards' ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                    {filteredClassifications.length > 0 ? (
                        filteredClassifications.map((cls) => (
                            <DynamicCard
                                key={cls.id}
                                data={cls}
                                config={config}
                                onEdit={handleEdit}
                                onDelete={handleDelete}
                            />
                        ))
                    ) : (
                        <div className="col-span-full bg-white rounded-xl border border-slate-200 p-12 text-center">
                            <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                <Tags className="w-8 h-8 text-slate-400" />
                            </div>
                            <h3 className="text-lg font-medium text-slate-900 mb-2">No classifications found</h3>
                            <p className="text-slate-500 mb-4">Get started by creating your first classification</p>
                            <button onClick={handleCreate} className="btn btn-primary">
                                <Plus className="w-4 h-4" />
                                Create Classification
                            </button>
                        </div>
                    )}
                </div>
            ) : (
                <DynamicTable
                    data={filteredClassifications}
                    columns={config.attributes.slice(0, 6)}
                    onEdit={handleEdit}
                    onDelete={handleDelete}
                    emptyMessage="No classifications found. Create your first classification to get started."
                />
            )}

            {/* Create Modal */}
            <Modal
                isOpen={showCreateModal}
                onClose={() => setShowCreateModal(false)}
                title="Create New Classification"
                size="lg"
            >
                <DynamicForm
                    attributes={config.attributes}
                    values={formValues}
                    onChange={setFormValues}
                    onSubmit={handleSubmitCreate}
                    onCancel={() => setShowCreateModal(false)}
                    submitLabel="Create Classification"
                />
            </Modal>

            {/* Edit Modal */}
            <Modal
                isOpen={showEditModal}
                onClose={() => setShowEditModal(false)}
                title="Edit Classification"
                size="lg"
            >
                <DynamicForm
                    attributes={config.attributes}
                    values={formValues}
                    onChange={setFormValues}
                    onSubmit={handleSubmitEdit}
                    onCancel={() => setShowEditModal(false)}
                    submitLabel="Save Changes"
                />
            </Modal>
        </div>
    );
}
