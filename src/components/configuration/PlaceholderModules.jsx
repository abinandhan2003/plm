import { List, Workflow, Clock, MessageSquare, Lock, FileCode, Briefcase, Plug, BarChart3 } from 'lucide-react';

// Placeholder Configuration Modules
export function AttributesManagement() {
    return (
        <div className="space-y-6 animate-fade-in">
            <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-3">
                <div className="w-10 h-10 bg-cyan-100 rounded-xl flex items-center justify-center"><List className="w-5 h-5 text-cyan-600" /></div>
                Attributes Repository
            </h1>
            <div className="bg-white rounded-xl border border-slate-200 p-8">
                <p className="text-slate-600">Central attribute repository for reusable fields across all entities. Manage validation rules and default values.</p>
                <div className="mt-6 grid grid-cols-3 gap-4">
                    {['Text Fields', 'Dropdowns', 'Date Fields', 'Number Fields', 'Attachments', 'Booleans'].map((type) => (
                        <div key={type} className="p-4 bg-slate-50 rounded-lg text-center">
                            <p className="font-medium text-slate-900">{type}</p>
                            <p className="text-2xl font-bold text-primary-600 mt-1">{Math.floor(Math.random() * 20) + 5}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

export function ProcessManagement() {
    return (
        <div className="space-y-6 animate-fade-in">
            <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-3">
                <div className="w-10 h-10 bg-orange-100 rounded-xl flex items-center justify-center"><Workflow className="w-5 h-5 text-orange-600" /></div>
                Process Management
            </h1>
            <div className="bg-white rounded-xl border border-slate-200 p-8">
                <p className="text-slate-600 mb-6">Configure workflows, approval flows, and status transitions for entities.</p>
                <div className="space-y-4">
                    {['Project Workflow', 'Requirement Approval', 'Part Release', 'Change Control'].map((workflow) => (
                        <div key={workflow} className="p-4 bg-slate-50 rounded-lg flex items-center justify-between">
                            <div className="flex items-center gap-3">
                                <Workflow className="w-5 h-5 text-orange-500" />
                                <span className="font-medium text-slate-900">{workflow}</span>
                            </div>
                            <span className="badge badge-success">Active</span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

export function TimeManagement() {
    return (
        <div className="space-y-6 animate-fade-in">
            <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-3">
                <div className="w-10 h-10 bg-amber-100 rounded-xl flex items-center justify-center"><Clock className="w-5 h-5 text-amber-600" /></div>
                Time Management
            </h1>
            <div className="bg-white rounded-xl border border-slate-200 p-8">
                <p className="text-slate-600">Track lifecycle duration, phases, and SLA configurations.</p>
            </div>
        </div>
    );
}

export function CollaborationManagement() {
    return (
        <div className="space-y-6 animate-fade-in">
            <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-3">
                <div className="w-10 h-10 bg-pink-100 rounded-xl flex items-center justify-center"><MessageSquare className="w-5 h-5 text-pink-600" /></div>
                Collaboration
            </h1>
            <div className="bg-white rounded-xl border border-slate-200 p-8">
                <p className="text-slate-600">Configure comments, mentions, activity logs, and notification settings.</p>
            </div>
        </div>
    );
}

export function SecurityManagement() {
    return (
        <div className="space-y-6 animate-fade-in">
            <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-3">
                <div className="w-10 h-10 bg-red-100 rounded-xl flex items-center justify-center"><Lock className="w-5 h-5 text-red-600" /></div>
                Security Management
            </h1>
            <div className="bg-white rounded-xl border border-slate-200 p-8">
                <p className="text-slate-600">Data-level security, audit trails, and change history configuration.</p>
            </div>
        </div>
    );
}

export function TemplatesManagement() {
    return (
        <div className="space-y-6 animate-fade-in">
            <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-3">
                <div className="w-10 h-10 bg-indigo-100 rounded-xl flex items-center justify-center"><FileCode className="w-5 h-5 text-indigo-600" /></div>
                Templates
            </h1>
            <div className="bg-white rounded-xl border border-slate-200 p-8">
                <p className="text-slate-600 mb-6">Manage predefined templates for projects, requirements, and parts.</p>
                <div className="grid grid-cols-3 gap-4">
                    {['Project Template', 'Product Spec', 'BOM Template'].map((template) => (
                        <div key={template} className="p-4 border border-slate-200 rounded-lg hover:shadow-md transition-shadow cursor-pointer">
                            <FileCode className="w-8 h-8 text-indigo-500 mb-2" />
                            <p className="font-medium text-slate-900">{template}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

export function ProgramManagement() {
    return (
        <div className="space-y-6 animate-fade-in">
            <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-3">
                <div className="w-10 h-10 bg-purple-100 rounded-xl flex items-center justify-center"><Briefcase className="w-5 h-5 text-purple-600" /></div>
                Program Management
            </h1>
            <div className="bg-white rounded-xl border border-slate-200 p-8">
                <p className="text-slate-600">Group multiple projects and configure program-level tracking.</p>
            </div>
        </div>
    );
}

export function IntegrationManagement() {
    return (
        <div className="space-y-6 animate-fade-in">
            <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-3">
                <div className="w-10 h-10 bg-teal-100 rounded-xl flex items-center justify-center"><Plug className="w-5 h-5 text-teal-600" /></div>
                Integration Management
            </h1>
            <div className="bg-white rounded-xl border border-slate-200 p-8">
                <p className="text-slate-600 mb-6">Configure integrations with external systems.</p>
                <div className="grid grid-cols-4 gap-4">
                    {['SAP', 'Salesforce', 'Jira', 'Azure DevOps'].map((system) => (
                        <div key={system} className="p-4 border border-slate-200 rounded-lg text-center">
                            <Plug className="w-8 h-8 text-teal-500 mx-auto mb-2" />
                            <p className="font-medium text-slate-900">{system}</p>
                            <span className="text-xs text-slate-500">Not Connected</span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

export function ReportsConfig() {
    return (
        <div className="space-y-6 animate-fade-in">
            <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-3">
                <div className="w-10 h-10 bg-sky-100 rounded-xl flex items-center justify-center"><BarChart3 className="w-5 h-5 text-sky-600" /></div>
                Report Configuration
            </h1>
            <div className="bg-white rounded-xl border border-slate-200 p-8">
                <p className="text-slate-600">Configure report templates, filters, and export options.</p>
            </div>
        </div>
    );
}
