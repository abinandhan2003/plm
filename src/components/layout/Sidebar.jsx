import { useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import {
    ChevronDown,
    ChevronRight,
    ChevronLeft,
    Layers,
    FolderKanban,
    ClipboardList,
    PenTool,
    Box,
    GitBranch,
    Rocket,
    Package,
    Wrench,
    AlertTriangle,
    FileText,
    BarChart3,
    Settings,
    Database,
    Hash,
    List,
    Shield,
    Workflow,
    Clock,
    Users,
    MessageSquare,
    Lock,
    FileCode,
    Briefcase,
    Plug,
    Layers3,
    Building2,
    ShieldCheck,
    Tags
} from 'lucide-react';

const applicationModules = [
    { id: 'projects', name: 'Project Management', icon: FolderKanban, path: '/dashboard/app/projects' },
    { id: 'requirements', name: 'Requirements', icon: ClipboardList, path: '/dashboard/app/requirements' },
    { id: 'design', name: 'Design Management', icon: PenTool, path: '/dashboard/app/design' },
    { id: 'parts', name: 'Part Management', icon: Box, path: '/dashboard/app/parts' },
    { id: 'bom', name: 'BOM Management', icon: Layers3, path: '/dashboard/app/bom' },
    { id: 'config', name: 'Product Config', icon: Settings, path: '/dashboard/app/product-config' },
    { id: 'release', name: 'Product Release', icon: Rocket, path: '/dashboard/app/release' },
    { id: 'change', name: 'Change Management', icon: GitBranch, path: '/dashboard/app/change' },
    { id: 'materials', name: 'Materials', icon: Package, path: '/dashboard/app/materials' },
    { id: 'service', name: 'Service Management', icon: Wrench, path: '/dashboard/app/service' },
    { id: 'obsolete', name: 'Obsolete Management', icon: AlertTriangle, path: '/dashboard/app/obsolete' },
    { id: 'documents', name: 'Documents', icon: FileText, path: '/dashboard/app/documents' },
    { id: 'parties', name: 'Library Management', icon: Building2, path: '/dashboard/app/parties' },
    { id: 'standards', name: 'Standard Management', icon: ShieldCheck, path: '/dashboard/app/standards' },
    { id: 'classifications', name: 'Classification Management', icon: Tags, path: '/dashboard/app/classifications' },
    { id: 'reports', name: 'Reports', icon: BarChart3, path: '/dashboard/app/reports' },
];

const configurationModules = [
    { id: 'data', name: 'Data Management', icon: Database, path: '/dashboard/config/data' },
    { id: 'identity', name: 'Identity Management', icon: Hash, path: '/dashboard/config/identity' },
    { id: 'attributes', name: 'Attributes', icon: List, path: '/dashboard/config/attributes' },
    { id: 'access', name: 'Access Management', icon: Shield, path: '/dashboard/config/access' },
    { id: 'process', name: 'Process Management', icon: Workflow, path: '/dashboard/config/process' },
    { id: 'time', name: 'Time Management', icon: Clock, path: '/dashboard/config/time' },
    { id: 'team', name: 'Team Management', icon: Users, path: '/dashboard/config/team' },
    { id: 'collaboration', name: 'Collaboration', icon: MessageSquare, path: '/dashboard/config/collaboration' },
    { id: 'security', name: 'Security', icon: Lock, path: '/dashboard/config/security' },
    { id: 'templates', name: 'Templates', icon: FileCode, path: '/dashboard/config/templates' },
    { id: 'programs', name: 'Program Management', icon: Briefcase, path: '/dashboard/config/programs' },
    { id: 'integration', name: 'Integration', icon: Plug, path: '/dashboard/config/integration' },
    { id: 'reports', name: 'Report Config', icon: BarChart3, path: '/dashboard/config/reports' },
];

function SidebarSection({ title, modules, collapsed, defaultExpanded = true }) {
    const [expanded, setExpanded] = useState(defaultExpanded);
    const location = useLocation();

    const isActive = modules.some(m => location.pathname === m.path);

    return (
        <div className="mb-2">
            {!collapsed && (
                <button
                    onClick={() => setExpanded(!expanded)}
                    className={`w-full flex items-center justify-between px-3 py-2 text-xs font-semibold uppercase tracking-wider transition-colors ${isActive ? 'text-primary-400' : 'text-slate-400 hover:text-slate-300'
                        }`}
                >
                    <span>{title}</span>
                    {expanded ? (
                        <ChevronDown className="w-4 h-4" />
                    ) : (
                        <ChevronRight className="w-4 h-4" />
                    )}
                </button>
            )}

            {(expanded || collapsed) && (
                <div className="space-y-0.5">
                    {modules.map((module) => {
                        const Icon = module.icon;
                        return (
                            <NavLink
                                key={module.id}
                                to={module.path}
                                className={({ isActive }) =>
                                    `flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-150 group ${isActive
                                        ? 'bg-primary-600 text-white shadow-lg shadow-primary-600/30'
                                        : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                                    } ${collapsed ? 'justify-center' : ''}`
                                }
                                title={collapsed ? module.name : undefined}
                            >
                                <Icon className="w-5 h-5 flex-shrink-0" />
                                {!collapsed && (
                                    <span className="text-sm font-medium truncate">{module.name}</span>
                                )}
                            </NavLink>
                        );
                    })}
                </div>
            )}
        </div>
    );
}

export default function Sidebar({ collapsed, onToggle }) {
    return (
        <aside
            className={`${collapsed ? 'w-20' : 'w-72'
                } bg-slate-900 flex flex-col transition-all duration-300 ease-in-out relative`}
        >
            {/* Logo */}
            <div className={`flex items-center gap-3 px-4 py-5 border-b border-slate-800 ${collapsed ? 'justify-center' : ''}`}>
                <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-primary-700 rounded-xl flex items-center justify-center shadow-lg shadow-primary-600/30">
                    <Layers className="w-6 h-6 text-white" />
                </div>
                {!collapsed && (
                    <div>
                        <h1 className="text-lg font-bold text-white">ESA-PLM</h1>
                        <p className="text-xs text-slate-400">Enterprise Platform</p>
                    </div>
                )}
            </div>

            {/* Navigation */}
            <nav className="flex-1 overflow-y-auto p-3 space-y-4">
                <SidebarSection
                    title="Application"
                    modules={applicationModules}
                    collapsed={collapsed}
                    defaultExpanded={true}
                />
                <SidebarSection
                    title="Configuration"
                    modules={configurationModules}
                    collapsed={collapsed}
                    defaultExpanded={false}
                />
            </nav>

            {/* Collapse Toggle */}
            <button
                onClick={onToggle}
                className="absolute -right-3 top-20 w-6 h-6 bg-slate-700 hover:bg-slate-600 rounded-full flex items-center justify-center text-slate-300 hover:text-white border-2 border-slate-900 transition-colors z-10"
            >
                {collapsed ? (
                    <ChevronRight className="w-4 h-4" />
                ) : (
                    <ChevronLeft className="w-4 h-4" />
                )}
            </button>

            {/* Footer */}
            <div className={`p-4 border-t border-slate-800 ${collapsed ? 'text-center' : ''}`}>
                {!collapsed && (
                    <p className="text-xs text-slate-500">© 2024 ESA-PLM v1.0</p>
                )}
            </div>
        </aside>
    );
}
