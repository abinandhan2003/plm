import { useState } from 'react';
import { useConfiguration } from '../../context/ConfigurationContext';
import { Database, Plus, Edit, Trash2, ChevronRight, Save, X } from 'lucide-react';
import Modal from '../common/Modal';

export default function DataManagement() {
    const { entityConfigs, addAttribute, updateAttribute, deleteAttribute } = useConfiguration();
    const [selectedEntity, setSelectedEntity] = useState('Project');
    const [showAddModal, setShowAddModal] = useState(false);
    const [showEditModal, setShowEditModal] = useState(false);
    const [editingAttribute, setEditingAttribute] = useState(null);
    const [formData, setFormData] = useState({
        name: '',
        type: 'text',
        required: false,
        options: ''
    });

    const entityList = Object.keys(entityConfigs);
    const currentConfig = entityConfigs[selectedEntity];
    const attributes = currentConfig?.attributes || [];

    const handleAddAttribute = () => {
        const newAttr = {
            id: formData.name.toLowerCase().replace(/\s+/g, ''),
            name: formData.name,
            type: formData.type,
            required: formData.required,
            options: formData.type === 'dropdown' ? formData.options.split(',').map(o => o.trim()) : undefined
        };
        addAttribute(selectedEntity, newAttr);
        setShowAddModal(false);
        setFormData({ name: '', type: 'text', required: false, options: '' });
    };

    const handleEditAttribute = (attr) => {
        setEditingAttribute(attr);
        setFormData({
            name: attr.name,
            type: attr.type,
            required: attr.required,
            options: attr.options?.join(', ') || ''
        });
        setShowEditModal(true);
    };

    const handleUpdateAttribute = () => {
        updateAttribute(selectedEntity, editingAttribute.id, {
            name: formData.name,
            type: formData.type,
            required: formData.required,
            options: formData.type === 'dropdown' ? formData.options.split(',').map(o => o.trim()) : undefined
        });
        setShowEditModal(false);
        setEditingAttribute(null);
    };

    const handleDeleteAttribute = (attrId) => {
        if (window.confirm('Delete this attribute?')) {
            deleteAttribute(selectedEntity, attrId);
        }
    };

    const typeLabels = {
        text: 'Text',
        textarea: 'Text Area',
        number: 'Number',
        date: 'Date',
        dropdown: 'Dropdown',
        boolean: 'Boolean',
        attachment: 'Attachment'
    };

    return (
        <div className="space-y-6 animate-fade-in">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-3">
                        <div className="w-10 h-10 bg-primary-100 rounded-xl flex items-center justify-center">
                            <Database className="w-5 h-5 text-primary-600" />
                        </div>
                        Data Management
                    </h1>
                    <p className="text-slate-500 mt-1">Configure entity attributes and data models</p>
                </div>
            </div>

            <div className="grid grid-cols-12 gap-6">
                {/* Entity List */}
                <div className="col-span-3">
                    <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
                        <div className="px-4 py-3 bg-slate-50 border-b border-slate-200">
                            <h3 className="font-medium text-slate-700">Entities</h3>
                        </div>
                        <div className="p-2">
                            {entityList.map((entity) => (
                                <button
                                    key={entity}
                                    onClick={() => setSelectedEntity(entity)}
                                    className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-left transition-colors ${selectedEntity === entity
                                            ? 'bg-primary-50 text-primary-700'
                                            : 'text-slate-600 hover:bg-slate-50'
                                        }`}
                                >
                                    <span className="font-medium">{entityConfigs[entity]?.name || entity}</span>
                                    <ChevronRight className="w-4 h-4" />
                                </button>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Attributes List */}
                <div className="col-span-9">
                    <div className="bg-white rounded-xl border border-slate-200">
                        <div className="px-4 py-3 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
                            <h3 className="font-medium text-slate-700">{currentConfig?.name} Attributes</h3>
                            <button onClick={() => setShowAddModal(true)} className="btn btn-primary btn-sm py-1.5 px-3 text-sm">
                                <Plus className="w-4 h-4" /> Add Attribute
                            </button>
                        </div>
                        <div className="divide-y divide-slate-100">
                            {attributes.map((attr) => (
                                <div key={attr.id} className="px-4 py-3 flex items-center justify-between hover:bg-slate-50 transition-colors">
                                    <div className="flex-1">
                                        <div className="flex items-center gap-2">
                                            <span className="font-medium text-slate-900">{attr.name}</span>
                                            {attr.required && (
                                                <span className="text-xs bg-red-100 text-red-600 px-1.5 py-0.5 rounded">Required</span>
                                            )}
                                        </div>
                                        <div className="flex items-center gap-3 mt-1 text-sm text-slate-500">
                                            <span className="bg-slate-100 px-2 py-0.5 rounded">{typeLabels[attr.type] || attr.type}</span>
                                            {attr.options && (
                                                <span>Options: {attr.options.slice(0, 3).join(', ')}{attr.options.length > 3 ? '...' : ''}</span>
                                            )}
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-1">
                                        <button onClick={() => handleEditAttribute(attr)} className="p-2 text-slate-400 hover:text-primary-600 hover:bg-primary-50 rounded-lg">
                                            <Edit className="w-4 h-4" />
                                        </button>
                                        <button onClick={() => handleDeleteAttribute(attr.id)} className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg">
                                            <Trash2 className="w-4 h-4" />
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* Add Attribute Modal */}
            <Modal isOpen={showAddModal} onClose={() => setShowAddModal(false)} title="Add New Attribute" size="md">
                <div className="p-6 space-y-4">
                    <div>
                        <label className="label">Attribute Name</label>
                        <input type="text" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} className="input" placeholder="e.g., Project Manager" />
                    </div>
                    <div>
                        <label className="label">Type</label>
                        <select value={formData.type} onChange={(e) => setFormData({ ...formData, type: e.target.value })} className="select">
                            <option value="text">Text</option>
                            <option value="textarea">Text Area</option>
                            <option value="number">Number</option>
                            <option value="date">Date</option>
                            <option value="dropdown">Dropdown</option>
                            <option value="boolean">Boolean</option>
                            <option value="attachment">Attachment</option>
                        </select>
                    </div>
                    {formData.type === 'dropdown' && (
                        <div>
                            <label className="label">Options (comma separated)</label>
                            <input type="text" value={formData.options} onChange={(e) => setFormData({ ...formData, options: e.target.value })} className="input" placeholder="Option 1, Option 2, Option 3" />
                        </div>
                    )}
                    <label className="flex items-center gap-2 cursor-pointer">
                        <input type="checkbox" checked={formData.required} onChange={(e) => setFormData({ ...formData, required: e.target.checked })} className="w-4 h-4 rounded border-slate-300 text-primary-600" />
                        <span className="text-sm text-slate-700">Required field</span>
                    </label>
                </div>
                <div className="px-6 py-4 bg-slate-50 border-t border-slate-200 flex justify-end gap-3">
                    <button onClick={() => setShowAddModal(false)} className="btn btn-secondary">Cancel</button>
                    <button onClick={handleAddAttribute} className="btn btn-primary"><Save className="w-4 h-4" /> Add Attribute</button>
                </div>
            </Modal>

            {/* Edit Attribute Modal */}
            <Modal isOpen={showEditModal} onClose={() => setShowEditModal(false)} title="Edit Attribute" size="md">
                <div className="p-6 space-y-4">
                    <div>
                        <label className="label">Attribute Name</label>
                        <input type="text" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} className="input" />
                    </div>
                    <div>
                        <label className="label">Type</label>
                        <select value={formData.type} onChange={(e) => setFormData({ ...formData, type: e.target.value })} className="select">
                            <option value="text">Text</option>
                            <option value="textarea">Text Area</option>
                            <option value="number">Number</option>
                            <option value="date">Date</option>
                            <option value="dropdown">Dropdown</option>
                            <option value="boolean">Boolean</option>
                            <option value="attachment">Attachment</option>
                        </select>
                    </div>
                    {formData.type === 'dropdown' && (
                        <div>
                            <label className="label">Options (comma separated)</label>
                            <input type="text" value={formData.options} onChange={(e) => setFormData({ ...formData, options: e.target.value })} className="input" />
                        </div>
                    )}
                    <label className="flex items-center gap-2 cursor-pointer">
                        <input type="checkbox" checked={formData.required} onChange={(e) => setFormData({ ...formData, required: e.target.checked })} className="w-4 h-4 rounded border-slate-300 text-primary-600" />
                        <span className="text-sm text-slate-700">Required field</span>
                    </label>
                </div>
                <div className="px-6 py-4 bg-slate-50 border-t border-slate-200 flex justify-end gap-3">
                    <button onClick={() => setShowEditModal(false)} className="btn btn-secondary">Cancel</button>
                    <button onClick={handleUpdateAttribute} className="btn btn-primary"><Save className="w-4 h-4" /> Save Changes</button>
                </div>
            </Modal>
        </div>
    );
}
