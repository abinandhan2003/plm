import { useState } from 'react';
import { useConfiguration } from '../../context/ConfigurationContext';
import { Plus, Search, Layers3 } from 'lucide-react';
import Modal from '../common/Modal';
import DynamicForm from '../common/DynamicForm';
import DynamicTable from '../common/DynamicTable';

export default function BOMManagement() {
    const { entityConfigs, entityData, createEntity, updateEntity, deleteEntity, generateId } = useConfiguration();
    const [showCreateModal, setShowCreateModal] = useState(false);
    const [showEditModal, setShowEditModal] = useState(false);
    const [selectedItem, setSelectedItem] = useState(null);
    const [formValues, setFormValues] = useState({});
    const [searchQuery, setSearchQuery] = useState('');

    const config = entityConfigs.BOM;
    const boms = entityData.BOM || [];

    const filteredBOMs = boms.filter(bom => {
        return !searchQuery ||
            bom.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
            bom.bomId?.toLowerCase().includes(searchQuery.toLowerCase());
    });

    const handleCreate = () => {
        const generatedId = generateId('BOM');
        setFormValues({ bomId: generatedId, status: 'Draft', revision: '1.0' });
        setShowCreateModal(true);
    };

    const handleEdit = (bom) => {
        setSelectedItem(bom);
        setFormValues({ ...bom });
        setShowEditModal(true);
    };

    const handleDelete = (bom) => {
        if (window.confirm(`Delete BOM "${bom.name}"?`)) {
            deleteEntity('BOM', bom.id);
        }
    };

    const handleSubmitCreate = (values) => {
        createEntity('BOM', values);
        setShowCreateModal(false);
        setFormValues({});
    };

    const handleSubmitEdit = (values) => {
        updateEntity('BOM', selectedItem.id, values);
        setShowEditModal(false);
        setFormValues({});
    };

    return (
        <div className="space-y-6 animate-fade-in">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-3">
                        <div className="w-10 h-10 bg-teal-100 rounded-xl flex items-center justify-center">
                            <Layers3 className="w-5 h-5 text-teal-600" />
                        </div>
                        BOM Management
                    </h1>
                    <p className="text-slate-500 mt-1">Manage Bill of Materials</p>
                </div>
                <button onClick={handleCreate} className="btn btn-primary">
                    <Plus className="w-4 h-4" /> Create BOM
                </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="bg-white rounded-xl p-5 border border-slate-200">
                    <p className="text-sm text-slate-500">Total BOMs</p>
                    <p className="text-2xl font-bold text-slate-900 mt-1">{boms.length}</p>
                </div>
                <div className="bg-white rounded-xl p-5 border border-slate-200">
                    <p className="text-sm text-slate-500">Released</p>
                    <p className="text-2xl font-bold text-emerald-600 mt-1">{boms.filter(b => b.status === 'Released').length}</p>
                </div>
                <div className="bg-white rounded-xl p-5 border border-slate-200">
                    <p className="text-sm text-slate-500">Draft</p>
                    <p className="text-2xl font-bold text-slate-600 mt-1">{boms.filter(b => b.status === 'Draft').length}</p>
                </div>
            </div>

            <div className="bg-white rounded-xl p-4 border border-slate-200">
                <div className="relative max-w-md">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                    <input type="text" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} placeholder="Search BOMs..." className="input pl-10" />
                </div>
            </div>

            <DynamicTable data={filteredBOMs} columns={config.attributes} onEdit={handleEdit} onDelete={handleDelete} emptyMessage="No BOMs found. Create your first BOM." />

            <Modal isOpen={showCreateModal} onClose={() => setShowCreateModal(false)} title="Create New BOM" size="lg">
                <DynamicForm attributes={config.attributes} values={formValues} onChange={setFormValues} onSubmit={handleSubmitCreate} onCancel={() => setShowCreateModal(false)} submitLabel="Create BOM" />
            </Modal>

            <Modal isOpen={showEditModal} onClose={() => setShowEditModal(false)} title="Edit BOM" size="lg">
                <DynamicForm attributes={config.attributes} values={formValues} onChange={setFormValues} onSubmit={handleSubmitEdit} onCancel={() => setShowEditModal(false)} submitLabel="Save Changes" />
            </Modal>
        </div>
    );
}
