import { useState } from 'react';
import { useConfiguration } from '../../context/ConfigurationContext';
import { Hash, Save, ChevronRight } from 'lucide-react';

export default function IdentityManagement() {
    const { entityConfigs, updateIdentityRule } = useConfiguration();
    const [selectedEntity, setSelectedEntity] = useState('Project');
    const [formData, setFormData] = useState(null);
    const [saved, setSaved] = useState(false);

    const entityList = Object.keys(entityConfigs);
    const currentConfig = entityConfigs[selectedEntity];
    const currentRule = currentConfig?.identityRule;

    const handleSelectEntity = (entity) => {
        setSelectedEntity(entity);
        setFormData(null);
        setSaved(false);
    };

    const handleEdit = () => {
        setFormData({ ...currentRule });
    };

    const handleSave = () => {
        updateIdentityRule(selectedEntity, formData);
        setFormData(null);
        setSaved(true);
        setTimeout(() => setSaved(false), 2000);
    };

    const generatePreview = (rule) => {
        const year = rule.yearBased ? new Date().getFullYear() : '';
        const number = '1'.padStart(rule.digits, '0');
        return rule.yearBased
            ? `${rule.prefix}${rule.separator}${year}${rule.separator}${number}`
            : `${rule.prefix}${rule.separator}${number}`;
    };

    return (
        <div className="space-y-6 animate-fade-in">
            <div>
                <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-3">
                    <div className="w-10 h-10 bg-violet-100 rounded-xl flex items-center justify-center">
                        <Hash className="w-5 h-5 text-violet-600" />
                    </div>
                    Identity Management
                </h1>
                <p className="text-slate-500 mt-1">Configure auto-numbering rules for each entity</p>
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
                                    onClick={() => handleSelectEntity(entity)}
                                    className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-left transition-colors ${selectedEntity === entity ? 'bg-primary-50 text-primary-700' : 'text-slate-600 hover:bg-slate-50'
                                        }`}
                                >
                                    <span className="font-medium">{entityConfigs[entity]?.name || entity}</span>
                                    <ChevronRight className="w-4 h-4" />
                                </button>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Identity Rule Editor */}
                <div className="col-span-9">
                    <div className="bg-white rounded-xl border border-slate-200">
                        <div className="px-4 py-3 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
                            <h3 className="font-medium text-slate-700">{currentConfig?.name} Identity Rule</h3>
                            {saved && <span className="text-sm text-emerald-600">✓ Saved successfully</span>}
                        </div>

                        <div className="p-6">
                            {formData ? (
                                <div className="space-y-4">
                                    <div className="grid grid-cols-2 gap-4">
                                        <div>
                                            <label className="label">Prefix</label>
                                            <input type="text" value={formData.prefix} onChange={(e) => setFormData({ ...formData, prefix: e.target.value })} className="input" placeholder="PRJ" />
                                        </div>
                                        <div>
                                            <label className="label">Separator</label>
                                            <input type="text" value={formData.separator} onChange={(e) => setFormData({ ...formData, separator: e.target.value })} className="input" placeholder="-" maxLength={1} />
                                        </div>
                                        <div>
                                            <label className="label">Number of Digits</label>
                                            <input type="number" value={formData.digits} onChange={(e) => setFormData({ ...formData, digits: parseInt(e.target.value) || 1 })} className="input" min="1" max="10" />
                                        </div>
                                        <div>
                                            <label className="label">Year Based</label>
                                            <select value={formData.yearBased ? 'yes' : 'no'} onChange={(e) => setFormData({ ...formData, yearBased: e.target.value === 'yes' })} className="select">
                                                <option value="yes">Yes (include year)</option>
                                                <option value="no">No</option>
                                            </select>
                                        </div>
                                    </div>

                                    <div className="p-4 bg-slate-50 rounded-lg">
                                        <p className="text-sm text-slate-500 mb-2">Preview</p>
                                        <p className="text-lg font-mono text-primary-600">{generatePreview(formData)}</p>
                                    </div>

                                    <div className="flex justify-end gap-3">
                                        <button onClick={() => setFormData(null)} className="btn btn-secondary">Cancel</button>
                                        <button onClick={handleSave} className="btn btn-primary"><Save className="w-4 h-4" /> Save Rule</button>
                                    </div>
                                </div>
                            ) : (
                                <div>
                                    <div className="grid grid-cols-2 gap-4 mb-6">
                                        <div>
                                            <p className="text-sm text-slate-500">Prefix</p>
                                            <p className="font-medium text-slate-900">{currentRule?.prefix}</p>
                                        </div>
                                        <div>
                                            <p className="text-sm text-slate-500">Separator</p>
                                            <p className="font-medium text-slate-900">{currentRule?.separator}</p>
                                        </div>
                                        <div>
                                            <p className="text-sm text-slate-500">Digits</p>
                                            <p className="font-medium text-slate-900">{currentRule?.digits}</p>
                                        </div>
                                        <div>
                                            <p className="text-sm text-slate-500">Year Based</p>
                                            <p className="font-medium text-slate-900">{currentRule?.yearBased ? 'Yes' : 'No'}</p>
                                        </div>
                                    </div>

                                    <div className="p-4 bg-slate-50 rounded-lg mb-6">
                                        <p className="text-sm text-slate-500 mb-2">Example ID Format</p>
                                        <p className="text-lg font-mono text-primary-600">{currentRule && generatePreview(currentRule)}</p>
                                    </div>

                                    <button onClick={handleEdit} className="btn btn-primary">Edit Rule</button>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
