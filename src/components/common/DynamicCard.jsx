import { MoreVertical, Calendar, Flag, Edit, Trash2, Eye } from 'lucide-react';

const priorityColors = {
    Low: 'bg-slate-100 text-slate-600',
    Medium: 'bg-blue-100 text-blue-700',
    High: 'bg-orange-100 text-orange-700',
    Critical: 'bg-red-100 text-red-700',
};

const statusColors = {
    Active: 'bg-emerald-100 text-emerald-700',
    Inactive: 'bg-slate-100 text-slate-600',
    'On Hold': 'bg-amber-100 text-amber-700',
    Completed: 'bg-blue-100 text-blue-700',
    Draft: 'bg-slate-100 text-slate-600',
    'Under Review': 'bg-purple-100 text-purple-700',
    Approved: 'bg-emerald-100 text-emerald-700',
    Released: 'bg-blue-100 text-blue-700',
    Obsolete: 'bg-red-100 text-red-700',
    Design: 'bg-indigo-100 text-indigo-700',
    Prototype: 'bg-violet-100 text-violet-700',
    Production: 'bg-emerald-100 text-emerald-700',
};

export default function DynamicCard({
    data,
    config,
    onView,
    onEdit,
    onDelete
}) {
    const { attributes } = config;

    const getDisplayValue = (attrId) => {
        const attr = attributes.find(a => a.id === attrId);
        const value = data[attrId];

        if (!value) return '—';

        if (attr?.type === 'date') {
            return new Date(value).toLocaleDateString('en-US', {
                month: 'short',
                day: 'numeric',
                year: 'numeric',
            });
        }

        return value;
    };

    // Find key display attributes
    const nameAttr = attributes.find(a => a.id === 'name' || a.id === 'title');
    const codeAttr = attributes.find(a => a.id === 'code' || a.id === 'partNumber' || a.id === 'docId' || a.id === 'reqId' || a.id === 'bomId' || a.id === 'changeId' || a.id === 'releaseId' || a.id === 'materialId');
    const statusAttr = attributes.find(a => a.id === 'status');
    const priorityAttr = attributes.find(a => a.id === 'priority');
    const typeAttr = attributes.find(a => a.id === 'type' || a.id === 'projectType' || a.id === 'category');
    const startDateAttr = attributes.find(a => a.id === 'startDate' || a.id === 'effectiveDate');
    const endDateAttr = attributes.find(a => a.id === 'endDate' || a.id === 'targetDate' || a.id === 'releaseDate');

    const name = nameAttr ? data[nameAttr.id] : 'Untitled';
    const code = codeAttr ? data[codeAttr.id] : '';
    const status = statusAttr ? data[statusAttr.id] : '';
    const priority = priorityAttr ? data[priorityAttr.id] : '';
    const type = typeAttr ? data[typeAttr.id] : '';
    const startDate = startDateAttr ? data[startDateAttr.id] : '';
    const endDate = endDateAttr ? data[endDateAttr.id] : '';

    return (
        <div className="card group">
            <div className="p-5">
                {/* Header */}
                <div className="flex items-start justify-between mb-4">
                    <div className="flex-1 min-w-0">
                        {code && (
                            <span className="text-xs font-mono text-primary-600 bg-primary-50 px-2 py-0.5 rounded mb-2 inline-block">
                                {code}
                            </span>
                        )}
                        <h3 className="text-base font-semibold text-slate-900 truncate mt-1">{name}</h3>
                    </div>

                    {/* Actions */}
                    <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                        {onView && (
                            <button
                                onClick={() => onView(data)}
                                className="p-1.5 text-slate-400 hover:text-primary-600 hover:bg-primary-50 rounded-lg transition-colors"
                                title="View"
                            >
                                <Eye className="w-4 h-4" />
                            </button>
                        )}
                        {onEdit && (
                            <button
                                onClick={() => onEdit(data)}
                                className="p-1.5 text-slate-400 hover:text-primary-600 hover:bg-primary-50 rounded-lg transition-colors"
                                title="Edit"
                            >
                                <Edit className="w-4 h-4" />
                            </button>
                        )}
                        {onDelete && (
                            <button
                                onClick={() => onDelete(data)}
                                className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                                title="Delete"
                            >
                                <Trash2 className="w-4 h-4" />
                            </button>
                        )}
                    </div>
                </div>

                {/* Type Badge */}
                {type && (
                    <div className="mb-4">
                        <span className="text-xs text-slate-500 bg-slate-100 px-2 py-1 rounded-full">
                            {type}
                        </span>
                    </div>
                )}

                {/* Status & Priority */}
                <div className="flex items-center gap-2 mb-4">
                    {status && (
                        <span className={`badge ${statusColors[status] || 'bg-slate-100 text-slate-600'}`}>
                            {status}
                        </span>
                    )}
                    {priority && (
                        <span className={`badge ${priorityColors[priority] || 'bg-slate-100 text-slate-600'}`}>
                            <Flag className="w-3 h-3 mr-1" />
                            {priority}
                        </span>
                    )}
                </div>

                {/* Dates */}
                {(startDate || endDate) && (
                    <div className="flex items-center gap-2 text-xs text-slate-500">
                        <Calendar className="w-3.5 h-3.5" />
                        <span>
                            {startDate && getDisplayValue(startDateAttr?.id)}
                            {startDate && endDate && ' → '}
                            {endDate && getDisplayValue(endDateAttr?.id)}
                        </span>
                    </div>
                )}

                {/* Footer Meta */}
                <div className="mt-4 pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-400">
                    <span>By {data.createdBy || 'System'}</span>
                    {data.updatedAt && (
                        <span>
                            Updated {new Date(data.updatedAt).toLocaleDateString()}
                        </span>
                    )}
                </div>
            </div>
        </div>
    );
}
