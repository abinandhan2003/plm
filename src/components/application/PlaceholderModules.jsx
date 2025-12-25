import { PenTool, Settings, Wrench, AlertTriangle, BarChart3 } from 'lucide-react';

// Placeholder modules for Application side
export function DesignManagement() {
    return (
        <div className="space-y-6 animate-fade-in">
            <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-3">
                <div className="w-10 h-10 bg-indigo-100 rounded-xl flex items-center justify-center"><PenTool className="w-5 h-5 text-indigo-600" /></div>
                Design Management
            </h1>
            <div className="bg-white rounded-xl border border-slate-200 p-12 text-center">
                <PenTool className="w-16 h-16 text-slate-300 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-slate-900 mb-2">Design Management Module</h3>
                <p className="text-slate-500">Manage CAD files, design iterations, and engineering drawings.</p>
            </div>
        </div>
    );
}

export function ProductConfigManagement() {
    return (
        <div className="space-y-6 animate-fade-in">
            <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-3">
                <div className="w-10 h-10 bg-sky-100 rounded-xl flex items-center justify-center"><Settings className="w-5 h-5 text-sky-600" /></div>
                Product Configuration
            </h1>
            <div className="bg-white rounded-xl border border-slate-200 p-12 text-center">
                <Settings className="w-16 h-16 text-slate-300 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-slate-900 mb-2">Product Configuration Module</h3>
                <p className="text-slate-500">Configure product variants and options.</p>
            </div>
        </div>
    );
}

export function ServiceManagement() {
    return (
        <div className="space-y-6 animate-fade-in">
            <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-3">
                <div className="w-10 h-10 bg-emerald-100 rounded-xl flex items-center justify-center"><Wrench className="w-5 h-5 text-emerald-600" /></div>
                Service Management
            </h1>
            <div className="bg-white rounded-xl border border-slate-200 p-12 text-center">
                <Wrench className="w-16 h-16 text-slate-300 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-slate-900 mb-2">Service Management Module</h3>
                <p className="text-slate-500">Track service requests and maintenance activities.</p>
            </div>
        </div>
    );
}

export function ObsoleteManagement() {
    return (
        <div className="space-y-6 animate-fade-in">
            <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-3">
                <div className="w-10 h-10 bg-red-100 rounded-xl flex items-center justify-center"><AlertTriangle className="w-5 h-5 text-red-600" /></div>
                Obsolete Management
            </h1>
            <div className="bg-white rounded-xl border border-slate-200 p-12 text-center">
                <AlertTriangle className="w-16 h-16 text-slate-300 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-slate-900 mb-2">Obsolete Management Module</h3>
                <p className="text-slate-500">Manage end-of-life products and components.</p>
            </div>
        </div>
    );
}

export function ReportsApplication() {
    return (
        <div className="space-y-6 animate-fade-in">
            <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-3">
                <div className="w-10 h-10 bg-violet-100 rounded-xl flex items-center justify-center"><BarChart3 className="w-5 h-5 text-violet-600" /></div>
                Reports
            </h1>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {['Project Summary', 'Part Inventory', 'Change History', 'BOM Analysis', 'Document Audit', 'Release Timeline'].map((report) => (
                    <div key={report} className="bg-white rounded-xl border border-slate-200 p-6 hover:shadow-md transition-shadow cursor-pointer">
                        <BarChart3 className="w-8 h-8 text-primary-600 mb-3" />
                        <h3 className="font-medium text-slate-900">{report}</h3>
                        <p className="text-sm text-slate-500 mt-1">View detailed report</p>
                    </div>
                ))}
            </div>
        </div>
    );
}
