import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ConfigurationProvider } from './context/ConfigurationContext';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import DashboardHome from './pages/DashboardHome';

// Application Modules
import ProjectManagement from './components/application/ProjectManagement';
import RequirementsManagement from './components/application/RequirementsManagement';
import PartManagement from './components/application/PartManagement';
import BOMManagement from './components/application/BOMManagement';
import DocumentManagement from './components/application/DocumentManagement';
import ChangeManagement from './components/application/ChangeManagement';
import ReleaseManagement from './components/application/ReleaseManagement';
import MaterialsManagement from './components/application/MaterialsManagement';
import PartyManagement from './components/application/PartyManagement';
import StandardManagement from './components/application/StandardManagement';
import ClassificationManagement from './components/application/ClassificationManagement';
import {
  DesignManagement,
  ProductConfigManagement,
  ServiceManagement,
  ObsoleteManagement,
  ReportsApplication
} from './components/application/PlaceholderModules';

// Configuration Modules
import DataManagement from './components/configuration/DataManagement';
import IdentityManagement from './components/configuration/IdentityManagement';
import AccessManagement from './components/configuration/AccessManagement';
import TeamManagement from './components/configuration/TeamManagement';
import {
  AttributesManagement,
  ProcessManagement,
  TimeManagement,
  CollaborationManagement,
  SecurityManagement,
  TemplatesManagement,
  ProgramManagement,
  IntegrationManagement,
  ReportsConfig
} from './components/configuration/PlaceholderModules';

function App() {
  return (
    <ConfigurationProvider>
      <BrowserRouter>
        <Routes>
          {/* Login Route */}
          <Route path="/" element={<Login />} />

          {/* Dashboard Routes */}
          <Route path="/dashboard" element={<Dashboard />}>
            {/* Default dashboard home */}
            <Route index element={<DashboardHome />} />

            {/* Application Module Routes */}
            <Route path="app/projects" element={<ProjectManagement />} />
            <Route path="app/requirements" element={<RequirementsManagement />} />
            <Route path="app/design" element={<DesignManagement />} />
            <Route path="app/parts" element={<PartManagement />} />
            <Route path="app/bom" element={<BOMManagement />} />
            <Route path="app/product-config" element={<ProductConfigManagement />} />
            <Route path="app/release" element={<ReleaseManagement />} />
            <Route path="app/change" element={<ChangeManagement />} />
            <Route path="app/materials" element={<MaterialsManagement />} />
            <Route path="app/service" element={<ServiceManagement />} />
            <Route path="app/obsolete" element={<ObsoleteManagement />} />
            <Route path="app/documents" element={<DocumentManagement />} />
            <Route path="app/parties" element={<PartyManagement />} />
            <Route path="app/standards" element={<StandardManagement />} />
            <Route path="app/classifications" element={<ClassificationManagement />} />
            <Route path="app/reports" element={<ReportsApplication />} />

            {/* Configuration Module Routes */}
            <Route path="config/data" element={<DataManagement />} />
            <Route path="config/identity" element={<IdentityManagement />} />
            <Route path="config/attributes" element={<AttributesManagement />} />
            <Route path="config/access" element={<AccessManagement />} />
            <Route path="config/process" element={<ProcessManagement />} />
            <Route path="config/time" element={<TimeManagement />} />
            <Route path="config/team" element={<TeamManagement />} />
            <Route path="config/collaboration" element={<CollaborationManagement />} />
            <Route path="config/security" element={<SecurityManagement />} />
            <Route path="config/templates" element={<TemplatesManagement />} />
            <Route path="config/programs" element={<ProgramManagement />} />
            <Route path="config/integration" element={<IntegrationManagement />} />
            <Route path="config/reports" element={<ReportsConfig />} />
          </Route>

          {/* Catch all - redirect to login */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </ConfigurationProvider>
  );
}

export default App;
