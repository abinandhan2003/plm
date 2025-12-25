import { useState } from 'react';
import { useConfiguration } from '../../context/ConfigurationContext';
import { Plus, Grid, List, Search, Filter, FolderKanban, RefreshCw } from 'lucide-react';
import Modal from '../common/Modal';
import DynamicForm from '../common/DynamicForm';
import DynamicCard from '../common/DynamicCard';
import DynamicTable from '../common/DynamicTable';

export default function ProjectManagement() {
    const { entityConfigs, entityData, createEntity, updateEntity, deleteEntity, generateId } = useConfiguration();
    const [viewMode, setViewMode] = useState('cards'); // 'cards' or 'table'
    const [showCreateModal, setShowCreateModal] = useState(false);
    const [showEditModal, setShowEditModal] = useState(false);
    const [selectedItem, setSelectedItem] = useState(null);
    const [formValues, setFormValues] = useState({});
    const [searchQuery, setSearchQuery] = useState('');
    const [statusFilter, setStatusFilter] = useState('');

    const config = entityConfigs.Project;
    const projects = entityData.Project || [];

    // Filter projects
    const filteredProjects = projects.filter(project => {
        const matchesSearch = !searchQuery ||
            project.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
            project.code?.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesStatus = !statusFilter || project.status === statusFilter;
        return matchesSearch && matchesStatus;
    });

    const handleCreate = () => {
        const generatedCode = generateId('Project');
        setFormValues({ code: generatedCode, status: 'Active' });
        setShowCreateModal(true);
    };

    const handleEdit = (project) => {
        setSelectedItem(project);
        setFormValues({ ...project });
        setShowEditModal(true);
    };

    const handleDelete = (project) => {
        if (window.confirm(`Are you sure you want to delete "${project.name}"?`)) {
            deleteEntity('Project', project.id);
        }
    };

    const handleSubmitCreate = (values) => {
        createEntity('Project', values);
        setShowCreateModal(false);
        setFormValues({});
    };

    const handleSubmitEdit = (values) => {
        updateEntity('Project', selectedItem.id, values);
        setShowEditModal(false);
        setSelectedItem(null);
        setFormValues({});
    };

    // Stats
    const stats = {
        total: projects.length,
        active: projects.filter(p => p.status === 'Active').length,
        onHold: projects.filter(p => p.status === 'On Hold').length,
        completed: projects.filter(p => p.status === 'Completed').length,
    };

    return (
        <div className="space-y-6 animate-fade-in">
            {/* Page Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-3">
                        <div className="w-10 h-10 bg-primary-100 rounded-xl flex items-center justify-center">
                            <FolderKanban className="w-5 h-5 text-primary-600" />
                        </div>
                        Project Management
                    </h1>
                    <p className="text-slate-500 mt-1">Manage and track all your projects</p>
                </div>
                <button onClick={handleCreate} className="btn btn-primary">
                    <Plus className="w-4 h-4" />
                    Create Project
                </button>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="bg-white rounded-xl p-5 border border-slate-200">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-slate-500">Total Projects</p>
                            <p className="text-2xl font-bold text-slate-900 mt-1">{stats.total}</p>
                        </div>
                        <div className="w-12 h-12 bg-slate-100 rounded-xl flex items-center justify-center">
                            <FolderKanban className="w-6 h-6 text-slate-600" />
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
                            <RefreshCw className="w-6 h-6 text-emerald-600" />
                        </div>
                    </div>
                </div>
                <div className="bg-white rounded-xl p-5 border border-slate-200">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-slate-500">On Hold</p>
                            <p className="text-2xl font-bold text-amber-600 mt-1">{stats.onHold}</p>
                        </div>
                        <div className="w-12 h-12 bg-amber-100 rounded-xl flex items-center justify-center">
                            <Filter className="w-6 h-6 text-amber-600" />
                        </div>
                    </div>
                </div>
                <div className="bg-white rounded-xl p-5 border border-slate-200">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-slate-500">Completed</p>
                            <p className="text-2xl font-bold text-blue-600 mt-1">{stats.completed}</p>
                        </div>
                        <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                            <FolderKanban className="w-6 h-6 text-blue-600" />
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
                        placeholder="Search projects..."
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
                        <option value="On Hold">On Hold</option>
                        <option value="Completed">Completed</option>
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
                    {filteredProjects.length > 0 ? (
                        filteredProjects.map((project) => (
                            <DynamicCard
                                key={project.id}
                                data={project}
                                config={config}
                                onEdit={handleEdit}
                                onDelete={handleDelete}
                            />
                        ))
                    ) : (
                        <div className="col-span-full bg-white rounded-xl border border-slate-200 p-12 text-center">
                            <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                <FolderKanban className="w-8 h-8 text-slate-400" />
                            </div>
                            <h3 className="text-lg font-medium text-slate-900 mb-2">No projects found</h3>
                            <p className="text-slate-500 mb-4">Get started by creating your first project</p>
                            <button onClick={handleCreate} className="btn btn-primary">
                                <Plus className="w-4 h-4" />
                                Create Project
                            </button>
                        </div>
                    )}
                </div>
            ) : (
                <DynamicTable
                    data={filteredProjects}
                    columns={config.attributes.slice(0, 6)}
                    onEdit={handleEdit}
                    onDelete={handleDelete}
                    emptyMessage="No projects found. Create your first project to get started."
                />
            )}

            {/* Create Modal */}
            <Modal
                isOpen={showCreateModal}
                onClose={() => setShowCreateModal(false)}
                title="Create New Project"
                size="lg"
            >
                <DynamicForm
                    attributes={config.attributes}
                    values={formValues}
                    onChange={setFormValues}
                    onSubmit={handleSubmitCreate}
                    onCancel={() => setShowCreateModal(false)}
                    submitLabel="Create Project"
                />
            </Modal>

            {/* Edit Modal */}
            <Modal
                isOpen={showEditModal}
                onClose={() => setShowEditModal(false)}
                title="Edit Project"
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
