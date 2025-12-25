import { useState } from 'react';
import { useConfiguration } from '../../context/ConfigurationContext';
import { Plus, Grid, List, Search, Building2, Filter, Users, Star } from 'lucide-react';
import Modal from '../common/Modal';
import DynamicForm from '../common/DynamicForm';
import DynamicCard from '../common/DynamicCard';
import DynamicTable from '../common/DynamicTable';

export default function PartyManagement() {
    const { entityConfigs, entityData, createEntity, updateEntity, deleteEntity, generateId } = useConfiguration();
    const [viewMode, setViewMode] = useState('cards');
    const [showCreateModal, setShowCreateModal] = useState(false);
    const [showEditModal, setShowEditModal] = useState(false);
    const [selectedItem, setSelectedItem] = useState(null);
    const [formValues, setFormValues] = useState({});
    const [searchQuery, setSearchQuery] = useState('');
    const [typeFilter, setTypeFilter] = useState('');

    const config = entityConfigs.Party;
    const parties = entityData.Party || [];

    // Filter parties
    const filteredParties = parties.filter(party => {
        const matchesSearch = !searchQuery ||
            party.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
            party.partyId?.toLowerCase().includes(searchQuery.toLowerCase()) ||
            party.contactPerson?.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesType = !typeFilter || party.type === typeFilter;
        return matchesSearch && matchesType;
    });

    const handleCreate = () => {
        const generatedId = generateId('Party');
        setFormValues({ partyId: generatedId, status: 'Active' });
        setShowCreateModal(true);
    };

    const handleEdit = (party) => {
        setSelectedItem(party);
        setFormValues({ ...party });
        setShowEditModal(true);
    };

    const handleDelete = (party) => {
        if (window.confirm(`Are you sure you want to delete "${party.name}"?`)) {
            deleteEntity('Party', party.id);
        }
    };

    const handleSubmitCreate = (values) => {
        createEntity('Party', values);
        setShowCreateModal(false);
        setFormValues({});
    };

    const handleSubmitEdit = (values) => {
        updateEntity('Party', selectedItem.id, values);
        setShowEditModal(false);
        setSelectedItem(null);
        setFormValues({});
    };

    // Stats
    const stats = {
        total: parties.length,
        suppliers: parties.filter(p => p.type === 'Supplier').length,
        customers: parties.filter(p => p.type === 'Customer').length,
        active: parties.filter(p => p.status === 'Active').length,
    };

    return (
        <div className="space-y-6 animate-fade-in">
            {/* Page Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-3">
                        <div className="w-10 h-10 bg-cyan-100 rounded-xl flex items-center justify-center">
                            <Building2 className="w-5 h-5 text-cyan-600" />
                        </div>
                        Party Management
                    </h1>
                    <p className="text-slate-500 mt-1">Manage suppliers, vendors, customers, and partners</p>
                </div>
                <button onClick={handleCreate} className="btn btn-primary">
                    <Plus className="w-4 h-4" />
                    Add Party
                </button>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="bg-white rounded-xl p-5 border border-slate-200">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-slate-500">Total Parties</p>
                            <p className="text-2xl font-bold text-slate-900 mt-1">{stats.total}</p>
                        </div>
                        <div className="w-12 h-12 bg-slate-100 rounded-xl flex items-center justify-center">
                            <Building2 className="w-6 h-6 text-slate-600" />
                        </div>
                    </div>
                </div>
                <div className="bg-white rounded-xl p-5 border border-slate-200">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-slate-500">Suppliers</p>
                            <p className="text-2xl font-bold text-blue-600 mt-1">{stats.suppliers}</p>
                        </div>
                        <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                            <Users className="w-6 h-6 text-blue-600" />
                        </div>
                    </div>
                </div>
                <div className="bg-white rounded-xl p-5 border border-slate-200">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-slate-500">Customers</p>
                            <p className="text-2xl font-bold text-emerald-600 mt-1">{stats.customers}</p>
                        </div>
                        <div className="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center">
                            <Star className="w-6 h-6 text-emerald-600" />
                        </div>
                    </div>
                </div>
                <div className="bg-white rounded-xl p-5 border border-slate-200">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-slate-500">Active</p>
                            <p className="text-2xl font-bold text-cyan-600 mt-1">{stats.active}</p>
                        </div>
                        <div className="w-12 h-12 bg-cyan-100 rounded-xl flex items-center justify-center">
                            <Filter className="w-6 h-6 text-cyan-600" />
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
                        placeholder="Search parties..."
                        className="input pl-10"
                    />
                </div>

                <div className="flex items-center gap-3">
                    {/* Type Filter */}
                    <select
                        value={typeFilter}
                        onChange={(e) => setTypeFilter(e.target.value)}
                        className="select w-40"
                    >
                        <option value="">All Types</option>
                        <option value="Supplier">Supplier</option>
                        <option value="Vendor">Vendor</option>
                        <option value="Customer">Customer</option>
                        <option value="Partner">Partner</option>
                        <option value="Manufacturer">Manufacturer</option>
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
                    {filteredParties.length > 0 ? (
                        filteredParties.map((party) => (
                            <DynamicCard
                                key={party.id}
                                data={party}
                                config={config}
                                onEdit={handleEdit}
                                onDelete={handleDelete}
                            />
                        ))
                    ) : (
                        <div className="col-span-full bg-white rounded-xl border border-slate-200 p-12 text-center">
                            <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                <Building2 className="w-8 h-8 text-slate-400" />
                            </div>
                            <h3 className="text-lg font-medium text-slate-900 mb-2">No parties found</h3>
                            <p className="text-slate-500 mb-4">Get started by adding your first party</p>
                            <button onClick={handleCreate} className="btn btn-primary">
                                <Plus className="w-4 h-4" />
                                Add Party
                            </button>
                        </div>
                    )}
                </div>
            ) : (
                <DynamicTable
                    data={filteredParties}
                    columns={config.attributes.slice(0, 6)}
                    onEdit={handleEdit}
                    onDelete={handleDelete}
                    emptyMessage="No parties found. Add your first party to get started."
                />
            )}

            {/* Create Modal */}
            <Modal
                isOpen={showCreateModal}
                onClose={() => setShowCreateModal(false)}
                title="Add New Party"
                size="lg"
            >
                <DynamicForm
                    attributes={config.attributes}
                    values={formValues}
                    onChange={setFormValues}
                    onSubmit={handleSubmitCreate}
                    onCancel={() => setShowCreateModal(false)}
                    submitLabel="Add Party"
                />
            </Modal>

            {/* Edit Modal */}
            <Modal
                isOpen={showEditModal}
                onClose={() => setShowEditModal(false)}
                title="Edit Party"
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
