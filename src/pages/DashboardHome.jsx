import { useConfiguration } from '../context/ConfigurationContext';
import { FolderKanban, ClipboardList, Box, FileText, GitBranch, Users, BarChart3, TrendingUp, Clock, CheckCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function DashboardHome() {
    const { entityData, currentUser } = useConfiguration();

    const stats = [
        {
            label: 'Projects',
            value: entityData.Project?.length || 0,
            icon: FolderKanban,
            color: 'bg-primary-100 text-primary-600',
            link: '/dashboard/app/projects'
        },
        {
            label: 'Requirements',
            value: entityData.Requirement?.length || 0,
            icon: ClipboardList,
            color: 'bg-violet-100 text-violet-600',
            link: '/dashboard/app/requirements'
        },
        {
            label: 'Parts',
            value: entityData.Part?.length || 0,
            icon: Box,
            color: 'bg-orange-100 text-orange-600',
            link: '/dashboard/app/parts'
        },
        {
            label: 'Documents',
            value: entityData.Document?.length || 0,
            icon: FileText,
            color: 'bg-cyan-100 text-cyan-600',
            link: '/dashboard/app/documents'
        },
        {
            label: 'Changes',
            value: entityData.Change?.length || 0,
            icon: GitBranch,
            color: 'bg-rose-100 text-rose-600',
            link: '/dashboard/app/change'
        },
        {
            label: 'Team Members',
            value: 12,
            icon: Users,
            color: 'bg-blue-100 text-blue-600',
            link: '/dashboard/config/team'
        },
    ];

    const recentActivity = [
        { action: 'Created new project', item: 'Product Launch 2024', time: '2 hours ago', type: 'project' },
        { action: 'Updated requirement', item: 'REQ-000001', time: '3 hours ago', type: 'requirement' },
        { action: 'Released part', item: 'PRT-00000001', time: '5 hours ago', type: 'part' },
        { action: 'Submitted change request', item: 'CHG-2024-000001', time: '1 day ago', type: 'change' },
    ];

    return (
        <div className="space-y-6 animate-fade-in">
            {/* Welcome Section */}
            <div className="bg-gradient-to-r from-primary-600 to-primary-800 rounded-2xl p-8 text-white">
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-2xl font-bold mb-2">Welcome back, {currentUser?.name?.split(' ')[0] || 'User'}!</h1>
                        <p className="text-primary-100">Here's what's happening with your PLM platform today.</p>
                    </div>
                    <div className="hidden lg:flex items-center gap-4">
                        <div className="text-right">
                            <p className="text-sm text-primary-200">Today's Date</p>
                            <p className="text-lg font-medium">{new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })}</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                {stats.map((stat) => {
                    const Icon = stat.icon;
                    return (
                        <Link
                            key={stat.label}
                            to={stat.link}
                            className="bg-white rounded-xl p-5 border border-slate-200 hover:shadow-lg hover:-translate-y-1 transition-all group"
                        >
                            <div className={`w-10 h-10 ${stat.color} rounded-xl flex items-center justify-center mb-3`}>
                                <Icon className="w-5 h-5" />
                            </div>
                            <p className="text-2xl font-bold text-slate-900">{stat.value}</p>
                            <p className="text-sm text-slate-500 group-hover:text-primary-600 transition-colors">{stat.label}</p>
                        </Link>
                    );
                })}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Recent Activity */}
                <div className="bg-white rounded-xl border border-slate-200">
                    <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
                        <h2 className="font-semibold text-slate-900">Recent Activity</h2>
                        <Clock className="w-5 h-5 text-slate-400" />
                    </div>
                    <div className="divide-y divide-slate-100">
                        {recentActivity.map((activity, index) => (
                            <div key={index} className="px-6 py-4 flex items-center gap-4 hover:bg-slate-50 transition-colors">
                                <div className="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center">
                                    <CheckCircle className="w-5 h-5 text-emerald-500" />
                                </div>
                                <div className="flex-1 min-w-0">
                                    <p className="text-sm font-medium text-slate-900">{activity.action}</p>
                                    <p className="text-sm text-slate-500 truncate">{activity.item}</p>
                                </div>
                                <span className="text-xs text-slate-400">{activity.time}</span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Quick Actions */}
                <div className="bg-white rounded-xl border border-slate-200">
                    <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
                        <h2 className="font-semibold text-slate-900">Quick Actions</h2>
                        <TrendingUp className="w-5 h-5 text-slate-400" />
                    </div>
                    <div className="p-6 grid grid-cols-2 gap-3">
                        <Link to="/dashboard/app/projects" className="p-4 bg-primary-50 hover:bg-primary-100 rounded-xl transition-colors group">
                            <FolderKanban className="w-6 h-6 text-primary-600 mb-2" />
                            <p className="font-medium text-slate-900">New Project</p>
                            <p className="text-xs text-slate-500">Create a new project</p>
                        </Link>
                        <Link to="/dashboard/app/requirements" className="p-4 bg-violet-50 hover:bg-violet-100 rounded-xl transition-colors group">
                            <ClipboardList className="w-6 h-6 text-violet-600 mb-2" />
                            <p className="font-medium text-slate-900">Add Requirement</p>
                            <p className="text-xs text-slate-500">Capture new requirement</p>
                        </Link>
                        <Link to="/dashboard/app/parts" className="p-4 bg-orange-50 hover:bg-orange-100 rounded-xl transition-colors group">
                            <Box className="w-6 h-6 text-orange-600 mb-2" />
                            <p className="font-medium text-slate-900">Create Part</p>
                            <p className="text-xs text-slate-500">Add new component</p>
                        </Link>
                        <Link to="/dashboard/config/data" className="p-4 bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors group">
                            <BarChart3 className="w-6 h-6 text-slate-600 mb-2" />
                            <p className="font-medium text-slate-900">Configure</p>
                            <p className="text-xs text-slate-500">Manage settings</p>
                        </Link>
                    </div>
                </div>
            </div>

            {/* Platform Status */}
            <div className="bg-white rounded-xl border border-slate-200 p-6">
                <h2 className="font-semibold text-slate-900 mb-4">Platform Status</h2>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    {[
                        { label: 'System Status', value: 'Operational', color: 'text-emerald-600' },
                        { label: 'Database', value: 'Healthy', color: 'text-emerald-600' },
                        { label: 'Last Backup', value: 'Today 6:00 AM', color: 'text-slate-600' },
                        { label: 'Version', value: 'v1.0.0', color: 'text-slate-600' },
                    ].map((item) => (
                        <div key={item.label} className="text-center p-4 bg-slate-50 rounded-lg">
                            <p className="text-sm text-slate-500">{item.label}</p>
                            <p className={`font-medium ${item.color}`}>{item.value}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
