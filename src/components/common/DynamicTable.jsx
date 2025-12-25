import { useState } from 'react';
import { ChevronUp, ChevronDown, Edit, Trash2, Eye, MoreHorizontal } from 'lucide-react';

export default function DynamicTable({
    data = [],
    columns = [],
    onView,
    onEdit,
    onDelete,
    emptyMessage = 'No data available'
}) {
    const [sortColumn, setSortColumn] = useState(null);
    const [sortDirection, setSortDirection] = useState('asc');

    const handleSort = (columnId) => {
        if (sortColumn === columnId) {
            setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
        } else {
            setSortColumn(columnId);
            setSortDirection('asc');
        }
    };

    const sortedData = [...data].sort((a, b) => {
        if (!sortColumn) return 0;

        const aVal = a[sortColumn] || '';
        const bVal = b[sortColumn] || '';

        if (aVal < bVal) return sortDirection === 'asc' ? -1 : 1;
        if (aVal > bVal) return sortDirection === 'asc' ? 1 : -1;
        return 0;
    });

    const formatValue = (value, type) => {
        if (value === null || value === undefined) return '—';

        if (type === 'date' && value) {
            return new Date(value).toLocaleDateString('en-US', {
                month: 'short',
                day: 'numeric',
                year: 'numeric',
            });
        }

        if (type === 'boolean') {
            return value ? 'Yes' : 'No';
        }

        return String(value);
    };

    const getStatusClass = (value) => {
        const statusMap = {
            Active: 'bg-emerald-100 text-emerald-700',
            Inactive: 'bg-slate-100 text-slate-600',
            'On Hold': 'bg-amber-100 text-amber-700',
            Completed: 'bg-blue-100 text-blue-700',
            Draft: 'bg-slate-100 text-slate-600',
            Approved: 'bg-emerald-100 text-emerald-700',
            Released: 'bg-blue-100 text-blue-700',
            Production: 'bg-emerald-100 text-emerald-700',
            Obsolete: 'bg-red-100 text-red-700',
        };
        return statusMap[value] || 'bg-slate-100 text-slate-600';
    };

    if (data.length === 0) {
        return (
            <div className="bg-white rounded-xl border border-slate-200 p-12 text-center">
                <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <MoreHorizontal className="w-8 h-8 text-slate-400" />
                </div>
                <p className="text-slate-500">{emptyMessage}</p>
            </div>
        );
    }

    return (
        <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
            <div className="overflow-x-auto">
                <table className="table">
                    <thead>
                        <tr>
                            {columns.map((col) => (
                                <th
                                    key={col.id}
                                    onClick={() => handleSort(col.id)}
                                    className="cursor-pointer select-none hover:bg-slate-100 transition-colors"
                                >
                                    <div className="flex items-center gap-2">
                                        <span>{col.name}</span>
                                        {sortColumn === col.id && (
                                            sortDirection === 'asc'
                                                ? <ChevronUp className="w-4 h-4" />
                                                : <ChevronDown className="w-4 h-4" />
                                        )}
                                    </div>
                                </th>
                            ))}
                            {(onView || onEdit || onDelete) && (
                                <th className="w-28 text-right">Actions</th>
                            )}
                        </tr>
                    </thead>
                    <tbody>
                        {sortedData.map((row, rowIndex) => (
                            <tr key={row.id || rowIndex} className="group">
                                {columns.map((col) => (
                                    <td key={col.id}>
                                        {col.id === 'status' ? (
                                            <span className={`badge ${getStatusClass(row[col.id])}`}>
                                                {formatValue(row[col.id], col.type)}
                                            </span>
                                        ) : col.id === 'code' || col.id === 'partNumber' || col.id === 'docId' || col.id === 'reqId' ? (
                                            <span className="text-xs font-mono text-primary-600 bg-primary-50 px-2 py-0.5 rounded">
                                                {formatValue(row[col.id], col.type)}
                                            </span>
                                        ) : (
                                            formatValue(row[col.id], col.type)
                                        )}
                                    </td>
                                ))}
                                {(onView || onEdit || onDelete) && (
                                    <td className="text-right">
                                        <div className="flex items-center justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                            {onView && (
                                                <button
                                                    onClick={() => onView(row)}
                                                    className="p-1.5 text-slate-400 hover:text-primary-600 hover:bg-primary-50 rounded-lg transition-colors"
                                                    title="View"
                                                >
                                                    <Eye className="w-4 h-4" />
                                                </button>
                                            )}
                                            {onEdit && (
                                                <button
                                                    onClick={() => onEdit(row)}
                                                    className="p-1.5 text-slate-400 hover:text-primary-600 hover:bg-primary-50 rounded-lg transition-colors"
                                                    title="Edit"
                                                >
                                                    <Edit className="w-4 h-4" />
                                                </button>
                                            )}
                                            {onDelete && (
                                                <button
                                                    onClick={() => onDelete(row)}
                                                    className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                                                    title="Delete"
                                                >
                                                    <Trash2 className="w-4 h-4" />
                                                </button>
                                            )}
                                        </div>
                                    </td>
                                )}
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
