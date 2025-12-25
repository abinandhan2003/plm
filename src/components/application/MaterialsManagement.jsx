import { useState } from 'react';
import { useConfiguration } from '../../context/ConfigurationContext';
import { Plus, Search, Package } from 'lucide-react';
import Modal from '../common/Modal';
import DynamicForm from '../common/DynamicForm';
import DynamicTable from '../common/DynamicTable';

export default function MaterialsManagement() {
    const { entityConfigs, entityData, createEntity, updateEntity, deleteEntity, generateId } = useConfiguration();
    const [showCreateModal, setShowCreateModal] = useState(false);
    const [showEditModal, setShowEditModal] = useState(false);
    const [selectedItem, setSelectedItem] = useState(null);
    const [formValues, setFormValues] = useState({});
    const [searchQuery, setSearchQuery] = useState('');

    const config = entityConfigs.Material;
    const materials = entityData.Material || [];
    const filteredMaterials = materials.filter(m => !searchQuery || m.name?.toLowerCase().includes(searchQuery.toLowerCase()));

    const handleCreate = () => { setFormValues({ materialId: generateId('Material'), status: 'Active' }); setShowCreateModal(true); };
    const handleEdit = (item) => { setSelectedItem(item); setFormValues({ ...item }); setShowEditModal(true); };
    const handleDelete = (item) => { if (window.confirm(`Delete material "${item.name}"?`)) deleteEntity('Material', item.id); };
    const handleSubmitCreate = (values) => { createEntity('Material', values); setShowCreateModal(false); };
    const handleSubmitEdit = (values) => { updateEntity('Material', selectedItem.id, values); setShowEditModal(false); };

    return (
        <div className="space-y-6 animate-fade-in">
            <div className="flex items-center justify-between">
                <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-3">
                    <div className="w-10 h-10 bg-amber-100 rounded-xl flex items-center justify-center"><Package className="w-5 h-5 text-amber-600" /></div>
                    Materials Management
                </h1>
                <button onClick={handleCreate} className="btn btn-primary"><Plus className="w-4 h-4" /> Add Material</button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="bg-white rounded-xl p-5 border border-slate-200">
                    <p className="text-sm text-slate-500">Total Materials</p>
                    <p className="text-2xl font-bold text-slate-900 mt-1">{materials.length}</p>
                </div>
                <div className="bg-white rounded-xl p-5 border border-slate-200">
                    <p className="text-sm text-slate-500">Active</p>
                    <p className="text-2xl font-bold text-emerald-600 mt-1">{materials.filter(m => m.status === 'Active').length}</p>
                </div>
                <div className="bg-white rounded-xl p-5 border border-slate-200">
                    <p className="text-sm text-slate-500">Discontinued</p>
                    <p className="text-2xl font-bold text-red-600 mt-1">{materials.filter(m => m.status === 'Discontinued').length}</p>
                </div>
            </div>

            <div className="bg-white rounded-xl p-4 border border-slate-200">
                <div className="relative max-w-md">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                    <input type="text" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} placeholder="Search materials..." className="input pl-10" />
                </div>
            </div>

            <DynamicTable data={filteredMaterials} columns={config.attributes} onEdit={handleEdit} onDelete={handleDelete} />

            <Modal isOpen={showCreateModal} onClose={() => setShowCreateModal(false)} title="Add Material" size="lg">
                <DynamicForm attributes={config.attributes} values={formValues} onChange={setFormValues} onSubmit={handleSubmitCreate} onCancel={() => setShowCreateModal(false)} submitLabel="Create" />
            </Modal>
            <Modal isOpen={showEditModal} onClose={() => setShowEditModal(false)} title="Edit Material" size="lg">
                <DynamicForm attributes={config.attributes} values={formValues} onChange={setFormValues} onSubmit={handleSubmitEdit} onCancel={() => setShowEditModal(false)} submitLabel="Save" />
            </Modal>
        </div>
    );
}
