import { useState } from 'react';
import { useConfiguration } from '../../context/ConfigurationContext';
import { Plus, Grid, List, Search, FileText } from 'lucide-react';
import Modal from '../common/Modal';
import DynamicForm from '../common/DynamicForm';
import DynamicCard from '../common/DynamicCard';
import DynamicTable from '../common/DynamicTable';

export default function DocumentManagement() {
    const { entityConfigs, entityData, createEntity, updateEntity, deleteEntity, generateId } = useConfiguration();
    const [viewMode, setViewMode] = useState('table');
    const [showCreateModal, setShowCreateModal] = useState(false);
    const [showEditModal, setShowEditModal] = useState(false);
    const [selectedItem, setSelectedItem] = useState(null);
    const [formValues, setFormValues] = useState({});
    const [searchQuery, setSearchQuery] = useState('');

    const config = entityConfigs.Document;
    const documents = entityData.Document || [];

    const filteredDocs = documents.filter(doc => {
        return !searchQuery ||
            doc.title?.toLowerCase().includes(searchQuery.toLowerCase()) ||
            doc.docId?.toLowerCase().includes(searchQuery.toLowerCase());
    });

    const handleCreate = () => {
        const generatedId = generateId('Document');
        setFormValues({ docId: generatedId, status: 'Draft', version: '1.0' });
        setShowCreateModal(true);
    };

    const handleEdit = (doc) => {
        setSelectedItem(doc);
        setFormValues({ ...doc });
        setShowEditModal(true);
    };

    const handleDelete = (doc) => {
        if (window.confirm(`Delete "${doc.title}"?`)) {
            deleteEntity('Document', doc.id);
        }
    };

    const handleSubmitCreate = (values) => {
        createEntity('Document', values);
        setShowCreateModal(false);
        setFormValues({});
    };

    const handleSubmitEdit = (values) => {
        updateEntity('Document', selectedItem.id, values);
        setShowEditModal(false);
        setFormValues({});
    };

    return (
        <div className="space-y-6 animate-fade-in">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-3">
                        <div className="w-10 h-10 bg-cyan-100 rounded-xl flex items-center justify-center">
                            <FileText className="w-5 h-5 text-cyan-600" />
                        </div>
                        Document Management
                    </h1>
                    <p className="text-slate-500 mt-1">Manage technical documents</p>
                </div>
                <button onClick={handleCreate} className="btn btn-primary">
                    <Plus className="w-4 h-4" /> Create Document
                </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
                <div className="bg-white rounded-xl p-5 border border-slate-200">
                    <p className="text-sm text-slate-500">Total Documents</p>
                    <p className="text-2xl font-bold text-slate-900 mt-1">{documents.length}</p>
                </div>
                <div className="bg-white rounded-xl p-5 border border-slate-200">
                    <p className="text-sm text-slate-500">Released</p>
                    <p className="text-2xl font-bold text-blue-600 mt-1">{documents.filter(d => d.status === 'Released').length}</p>
                </div>
                <div className="bg-white rounded-xl p-5 border border-slate-200">
                    <p className="text-sm text-slate-500">In Review</p>
                    <p className="text-2xl font-bold text-amber-600 mt-1">{documents.filter(d => d.status === 'In Review').length}</p>
                </div>
                <div className="bg-white rounded-xl p-5 border border-slate-200">
                    <p className="text-sm text-slate-500">Draft</p>
                    <p className="text-2xl font-bold text-slate-600 mt-1">{documents.filter(d => d.status === 'Draft').length}</p>
                </div>
            </div>

            <div className="flex items-center justify-between gap-4 bg-white rounded-xl p-4 border border-slate-200">
                <div className="relative flex-1 max-w-md">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                    <input type="text" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} placeholder="Search documents..." className="input pl-10" />
                </div>
                <div className="flex items-center bg-slate-100 rounded-lg p-1">
                    <button onClick={() => setViewMode('cards')} className={`p-2 rounded-md ${viewMode === 'cards' ? 'bg-white text-primary-600 shadow-sm' : 'text-slate-500'}`}>
                        <Grid className="w-4 h-4" />
                    </button>
                    <button onClick={() => setViewMode('table')} className={`p-2 rounded-md ${viewMode === 'table' ? 'bg-white text-primary-600 shadow-sm' : 'text-slate-500'}`}>
                        <List className="w-4 h-4" />
                    </button>
                </div>
            </div>

            {viewMode === 'cards' ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                    {filteredDocs.length > 0 ? filteredDocs.map((doc) => (
                        <DynamicCard key={doc.id} data={doc} config={config} onEdit={handleEdit} onDelete={handleDelete} />
                    )) : (
                        <div className="col-span-full bg-white rounded-xl border p-12 text-center">
                            <FileText className="w-12 h-12 text-slate-300 mx-auto mb-4" />
                            <h3 className="text-lg font-medium text-slate-900">No documents found</h3>
                        </div>
                    )}
                </div>
            ) : (
                <DynamicTable data={filteredDocs} columns={config.attributes} onEdit={handleEdit} onDelete={handleDelete} />
            )}

            <Modal isOpen={showCreateModal} onClose={() => setShowCreateModal(false)} title="Create Document" size="lg">
                <DynamicForm attributes={config.attributes} values={formValues} onChange={setFormValues} onSubmit={handleSubmitCreate} onCancel={() => setShowCreateModal(false)} submitLabel="Create Document" />
            </Modal>

            <Modal isOpen={showEditModal} onClose={() => setShowEditModal(false)} title="Edit Document" size="lg">
                <DynamicForm attributes={config.attributes} values={formValues} onChange={setFormValues} onSubmit={handleSubmitEdit} onCancel={() => setShowEditModal(false)} submitLabel="Save Changes" />
            </Modal>
        </div>
    );
}
