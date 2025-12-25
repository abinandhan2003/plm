import { useState } from 'react';
import { Calendar, Upload, X, Plus, Trash2 } from 'lucide-react';
import FileAttachment from './FileAttachment';

export default function DynamicForm({
    attributes,
    values = {},
    onChange,
    onSubmit,
    submitLabel = 'Submit',
    cancelLabel = 'Cancel',
    onCancel,
    isLoading = false
}) {
    const [errors, setErrors] = useState({});

    const validateForm = () => {
        const newErrors = {};
        attributes.forEach(attr => {
            if (attr.required && !values[attr.id]) {
                newErrors[attr.id] = `${attr.name} is required`;
            }
        });
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (validateForm()) {
            onSubmit(values);
        }
    };

    const handleChange = (id, value) => {
        onChange({ ...values, [id]: value });
        if (errors[id]) {
            setErrors({ ...errors, [id]: null });
        }
    };

    const renderField = (attr) => {
        switch (attr.type) {
            case 'text':
                return (
                    <input
                        type="text"
                        id={attr.id}
                        value={values[attr.id] || ''}
                        onChange={(e) => handleChange(attr.id, e.target.value)}
                        className={`input ${errors[attr.id] ? 'border-red-500 focus:border-red-500 focus:ring-red-100' : ''}`}
                        placeholder={`Enter ${attr.name.toLowerCase()}`}
                    />
                );

            case 'textarea':
                return (
                    <textarea
                        id={attr.id}
                        value={values[attr.id] || ''}
                        onChange={(e) => handleChange(attr.id, e.target.value)}
                        rows={4}
                        className={`input resize-none ${errors[attr.id] ? 'border-red-500 focus:border-red-500 focus:ring-red-100' : ''}`}
                        placeholder={`Enter ${attr.name.toLowerCase()}`}
                    />
                );

            case 'number':
                return (
                    <input
                        type="number"
                        id={attr.id}
                        value={values[attr.id] || ''}
                        onChange={(e) => handleChange(attr.id, e.target.value)}
                        className={`input ${errors[attr.id] ? 'border-red-500 focus:border-red-500 focus:ring-red-100' : ''}`}
                        placeholder={`Enter ${attr.name.toLowerCase()}`}
                    />
                );

            case 'date':
                return (
                    <div className="relative">
                        <input
                            type="date"
                            id={attr.id}
                            value={values[attr.id] || ''}
                            onChange={(e) => handleChange(attr.id, e.target.value)}
                            className={`input pr-10 ${errors[attr.id] ? 'border-red-500 focus:border-red-500 focus:ring-red-100' : ''}`}
                        />
                        <Calendar className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 pointer-events-none" />
                    </div>
                );

            case 'dropdown':
                return (
                    <select
                        id={attr.id}
                        value={values[attr.id] || ''}
                        onChange={(e) => handleChange(attr.id, e.target.value)}
                        className={`select ${errors[attr.id] ? 'border-red-500 focus:border-red-500 focus:ring-red-100' : ''}`}
                    >
                        <option value="">Select {attr.name.toLowerCase()}</option>
                        {attr.options?.map((option) => (
                            <option key={option} value={option}>
                                {option}
                            </option>
                        ))}
                    </select>
                );

            case 'boolean':
                return (
                    <label className="flex items-center gap-3 cursor-pointer">
                        <input
                            type="checkbox"
                            id={attr.id}
                            checked={values[attr.id] || false}
                            onChange={(e) => handleChange(attr.id, e.target.checked)}
                            className="w-5 h-5 rounded border-slate-300 text-primary-600 focus:ring-primary-500"
                        />
                        <span className="text-sm text-slate-700">Enable {attr.name.toLowerCase()}</span>
                    </label>
                );

            case 'attachment':
                return (
                    <FileAttachment
                        files={values[attr.id] || []}
                        onChange={(files) => handleChange(attr.id, files)}
                        maxFiles={attr.maxFiles || 10}
                        maxSize={attr.maxSize || 10 * 1024 * 1024}
                        acceptedTypes={attr.acceptedTypes || '.pdf,.doc,.docx,.xls,.xlsx,.txt,.png,.jpg,.jpeg,.gif,.zip'}
                    />
                );

            default:
                return (
                    <input
                        type="text"
                        id={attr.id}
                        value={values[attr.id] || ''}
                        onChange={(e) => handleChange(attr.id, e.target.value)}
                        className="input"
                        placeholder={`Enter ${attr.name.toLowerCase()}`}
                    />
                );
        }
    };

    return (
        <form onSubmit={handleSubmit}>
            <div className="p-6 space-y-5">
                {attributes.map((attr) => (
                    <div key={attr.id}>
                        <label htmlFor={attr.id} className="label">
                            {attr.name}
                            {attr.required && <span className="text-red-500 ml-1">*</span>}
                        </label>
                        {renderField(attr)}
                        {errors[attr.id] && (
                            <p className="mt-1 text-sm text-red-500">{errors[attr.id]}</p>
                        )}
                    </div>
                ))}
            </div>

            {/* Footer */}
            <div className="px-6 py-4 bg-slate-50 border-t border-slate-200 flex items-center justify-end gap-3">
                {onCancel && (
                    <button
                        type="button"
                        onClick={onCancel}
                        className="btn btn-secondary"
                        disabled={isLoading}
                    >
                        {cancelLabel}
                    </button>
                )}
                <button
                    type="submit"
                    className="btn btn-primary"
                    disabled={isLoading}
                >
                    {isLoading ? (
                        <span className="flex items-center gap-2">
                            <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24">
                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                            </svg>
                            <span>Saving...</span>
                        </span>
                    ) : (
                        submitLabel
                    )}
                </button>
            </div>
        </form>
    );
}
