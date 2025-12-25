import { createContext, useContext, useState } from 'react';

// Default entity configurations
const defaultEntityConfigs = {
    Project: {
        name: 'Project',
        icon: 'FolderKanban',
        attributes: [
            { id: 'name', name: 'Project Name', type: 'text', required: true },
            { id: 'code', name: 'Project Code', type: 'text', required: true },
            { id: 'description', name: 'Description', type: 'textarea', required: false },
            { id: 'startDate', name: 'Start Date', type: 'date', required: true },
            { id: 'endDate', name: 'End Date', type: 'date', required: false },
            { id: 'status', name: 'Status', type: 'dropdown', required: true, options: ['Active', 'Inactive', 'On Hold', 'Completed'] },
            { id: 'priority', name: 'Priority', type: 'dropdown', required: false, options: ['Low', 'Medium', 'High', 'Critical'] },
            { id: 'projectType', name: 'Project Type', type: 'dropdown', required: false, options: ['ETO', 'CTO', 'MTO', 'Standard'] },
            { id: 'attachments', name: 'Attachments', type: 'attachment', required: false },
        ],
        identityRule: { prefix: 'PRJ', separator: '-', digits: 5, yearBased: true },
    },
    Requirement: {
        name: 'Requirement',
        icon: 'ClipboardList',
        attributes: [
            { id: 'title', name: 'Title', type: 'text', required: true },
            { id: 'reqId', name: 'Requirement ID', type: 'text', required: true },
            { id: 'description', name: 'Description', type: 'textarea', required: true },
            { id: 'type', name: 'Type', type: 'dropdown', required: true, options: ['Functional', 'Non-Functional', 'Business', 'Technical'] },
            { id: 'priority', name: 'Priority', type: 'dropdown', required: true, options: ['Must Have', 'Should Have', 'Could Have', 'Won\'t Have'] },
            { id: 'status', name: 'Status', type: 'dropdown', required: true, options: ['Draft', 'Under Review', 'Approved', 'Implemented', 'Verified'] },
            { id: 'assignee', name: 'Assignee', type: 'text', required: false },
            { id: 'attachments', name: 'Attachments', type: 'attachment', required: false },
        ],
        identityRule: { prefix: 'REQ', separator: '-', digits: 6, yearBased: false },
    },
    Part: {
        name: 'Part',
        icon: 'Box',
        attributes: [
            { id: 'partNumber', name: 'Part Number', type: 'text', required: true },
            { id: 'name', name: 'Part Name', type: 'text', required: true },
            { id: 'description', name: 'Description', type: 'textarea', required: false },
            { id: 'category', name: 'Category', type: 'dropdown', required: true, options: ['Mechanical', 'Electrical', 'Electronic', 'Software', 'Assembly'] },
            { id: 'status', name: 'Status', type: 'dropdown', required: true, options: ['Design', 'Prototype', 'Production', 'Obsolete'] },
            { id: 'revision', name: 'Revision', type: 'text', required: true },
            { id: 'unitOfMeasure', name: 'Unit of Measure', type: 'dropdown', required: true, options: ['EA', 'KG', 'M', 'L', 'SET'] },
            { id: 'weight', name: 'Weight (kg)', type: 'number', required: false },
        ],
        identityRule: { prefix: 'PRT', separator: '-', digits: 8, yearBased: false },
    },
    BOM: {
        name: 'Bill of Materials',
        icon: 'Layers',
        attributes: [
            { id: 'bomId', name: 'BOM ID', type: 'text', required: true },
            { id: 'name', name: 'BOM Name', type: 'text', required: true },
            { id: 'type', name: 'BOM Type', type: 'dropdown', required: true, options: ['Engineering', 'Manufacturing', 'Service'] },
            { id: 'status', name: 'Status', type: 'dropdown', required: true, options: ['Draft', 'Released', 'Obsolete'] },
            { id: 'effectiveDate', name: 'Effective Date', type: 'date', required: true },
            { id: 'revision', name: 'Revision', type: 'text', required: true },
        ],
        identityRule: { prefix: 'BOM', separator: '-', digits: 6, yearBased: false },
    },
    Document: {
        name: 'Document',
        icon: 'FileText',
        attributes: [
            { id: 'docId', name: 'Document ID', type: 'text', required: true },
            { id: 'title', name: 'Title', type: 'text', required: true },
            { id: 'description', name: 'Description', type: 'textarea', required: false },
            { id: 'type', name: 'Document Type', type: 'dropdown', required: true, options: ['Specification', 'Drawing', 'Manual', 'Report', 'Procedure'] },
            { id: 'status', name: 'Status', type: 'dropdown', required: true, options: ['Draft', 'In Review', 'Approved', 'Released', 'Obsolete'] },
            { id: 'author', name: 'Author', type: 'text', required: true },
            { id: 'version', name: 'Version', type: 'text', required: true },
        ],
        identityRule: { prefix: 'DOC', separator: '-', digits: 6, yearBased: true },
    },
    Change: {
        name: 'Change Request',
        icon: 'GitBranch',
        attributes: [
            { id: 'changeId', name: 'Change ID', type: 'text', required: true },
            { id: 'title', name: 'Title', type: 'text', required: true },
            { id: 'description', name: 'Description', type: 'textarea', required: true },
            { id: 'type', name: 'Change Type', type: 'dropdown', required: true, options: ['ECR', 'ECN', 'DCN', 'Deviation'] },
            { id: 'priority', name: 'Priority', type: 'dropdown', required: true, options: ['Low', 'Medium', 'High', 'Critical'] },
            { id: 'status', name: 'Status', type: 'dropdown', required: true, options: ['Submitted', 'Under Review', 'Approved', 'Implemented', 'Closed'] },
            { id: 'requestor', name: 'Requestor', type: 'text', required: true },
            { id: 'targetDate', name: 'Target Date', type: 'date', required: false },
        ],
        identityRule: { prefix: 'CHG', separator: '-', digits: 6, yearBased: true },
    },
    Release: {
        name: 'Product Release',
        icon: 'Rocket',
        attributes: [
            { id: 'releaseId', name: 'Release ID', type: 'text', required: true },
            { id: 'name', name: 'Release Name', type: 'text', required: true },
            { id: 'version', name: 'Version', type: 'text', required: true },
            { id: 'type', name: 'Release Type', type: 'dropdown', required: true, options: ['Major', 'Minor', 'Patch', 'Hotfix'] },
            { id: 'status', name: 'Status', type: 'dropdown', required: true, options: ['Planning', 'Development', 'Testing', 'Released'] },
            { id: 'releaseDate', name: 'Release Date', type: 'date', required: false },
        ],
        identityRule: { prefix: 'REL', separator: '-', digits: 4, yearBased: true },
    },
    Material: {
        name: 'Material',
        icon: 'Package',
        attributes: [
            { id: 'materialId', name: 'Material ID', type: 'text', required: true },
            { id: 'name', name: 'Material Name', type: 'text', required: true },
            { id: 'description', name: 'Description', type: 'textarea', required: false },
            { id: 'category', name: 'Category', type: 'dropdown', required: true, options: ['Raw Material', 'Component', 'Consumable', 'Packaging'] },
            { id: 'unitPrice', name: 'Unit Price', type: 'number', required: false },
            { id: 'supplier', name: 'Supplier', type: 'text', required: false },
            { id: 'status', name: 'Status', type: 'dropdown', required: true, options: ['Active', 'Inactive', 'Discontinued'] },
        ],
        identityRule: { prefix: 'MAT', separator: '-', digits: 8, yearBased: false },
    },
    Party: {
        name: 'Party',
        icon: 'Building2',
        attributes: [
            { id: 'partyId', name: 'Party ID', type: 'text', required: true },
            { id: 'name', name: 'Party Name', type: 'text', required: true },
            { id: 'type', name: 'Party Type', type: 'dropdown', required: true, options: ['Supplier', 'Vendor', 'Customer', 'Partner', 'Manufacturer'] },
            { id: 'description', name: 'Description', type: 'textarea', required: false },
            { id: 'contactPerson', name: 'Contact Person', type: 'text', required: true },
            { id: 'email', name: 'Email', type: 'text', required: true },
            { id: 'phone', name: 'Phone', type: 'text', required: false },
            { id: 'address', name: 'Address', type: 'textarea', required: false },
            { id: 'status', name: 'Status', type: 'dropdown', required: true, options: ['Active', 'Inactive', 'Pending', 'Blacklisted'] },
            { id: 'rating', name: 'Rating', type: 'dropdown', required: false, options: ['A - Excellent', 'B - Good', 'C - Average', 'D - Poor'] },
            { id: 'attachments', name: 'Attachments', type: 'attachment', required: false },
        ],
        identityRule: { prefix: 'PTY', separator: '-', digits: 6, yearBased: false },
    },
    Standard: {
        name: 'Standard',
        icon: 'ShieldCheck',
        attributes: [
            { id: 'standardId', name: 'Standard ID', type: 'text', required: true },
            { id: 'title', name: 'Title', type: 'text', required: true },
            { id: 'publisher', name: 'Publisher', type: 'dropdown', required: true, options: ['ISO', 'ASME', 'ASTM', 'DIN', 'IEEE', 'Internal', 'Others'] },
            { id: 'type', name: 'Type', type: 'dropdown', required: true, options: ['Process', 'Product', 'Material', 'Safety'] },
            { id: 'version', name: 'Version', type: 'text', required: true },
            { id: 'description', name: 'Description', type: 'textarea', required: false },
            { id: 'publicationDate', name: 'Publication Date', type: 'date', required: false },
            { id: 'status', name: 'Status', type: 'dropdown', required: true, options: ['Active', 'Draft', 'Obsolete', 'Withdrawn'] },
            { id: 'attachments', name: 'Attachments', type: 'attachment', required: false },
        ],
        identityRule: { prefix: 'STD', separator: '-', digits: 5, yearBased: true },
    },
    Classification: {
        name: 'Classification',
        icon: 'Tags',
        attributes: [
            { id: 'classificationId', name: 'Classification ID', type: 'text', required: true },
            { id: 'name', name: 'Name', type: 'text', required: true },
            { id: 'description', name: 'Description', type: 'textarea', required: false },
            { id: 'parentClassification', name: 'Parent Classification', type: 'text', required: false },
            { id: 'status', name: 'Status', type: 'dropdown', required: true, options: ['Active', 'Inactive'] },
            { id: 'attachments', name: 'Attachments', type: 'attachment', required: false },
        ],
        identityRule: { prefix: 'CLS', separator: '-', digits: 5, yearBased: false },
    },
};

// Default workflows
const defaultWorkflows = {
    Project: [
        { from: 'Draft', to: 'Active', action: 'Activate', requiredRole: 'Manager' },
        { from: 'Active', to: 'On Hold', action: 'Put on Hold', requiredRole: 'Manager' },
        { from: 'On Hold', to: 'Active', action: 'Resume', requiredRole: 'Manager' },
        { from: 'Active', to: 'Completed', action: 'Complete', requiredRole: 'Manager' },
    ],
    Requirement: [
        { from: 'Draft', to: 'Under Review', action: 'Submit for Review', requiredRole: 'Engineer' },
        { from: 'Under Review', to: 'Approved', action: 'Approve', requiredRole: 'Manager' },
        { from: 'Under Review', to: 'Draft', action: 'Reject', requiredRole: 'Manager' },
        { from: 'Approved', to: 'Implemented', action: 'Mark Implemented', requiredRole: 'Engineer' },
        { from: 'Implemented', to: 'Verified', action: 'Verify', requiredRole: 'QA' },
    ],
    Part: [
        { from: 'Design', to: 'Prototype', action: 'Submit for Prototype', requiredRole: 'Engineer' },
        { from: 'Prototype', to: 'Production', action: 'Release to Production', requiredRole: 'Manager' },
        { from: 'Production', to: 'Obsolete', action: 'Obsolete', requiredRole: 'Manager' },
    ],
};

// Default roles
const defaultRoles = [
    { id: 'admin', name: 'Administrator', permissions: ['all'] },
    { id: 'manager', name: 'Manager', permissions: ['read', 'write', 'approve', 'delete'] },
    { id: 'engineer', name: 'Engineer', permissions: ['read', 'write'] },
    { id: 'viewer', name: 'Viewer', permissions: ['read'] },
    { id: 'qa', name: 'Quality Assurance', permissions: ['read', 'verify'] },
];

// Default users
const defaultUsers = [
    { id: '1', name: 'Admin User', email: 'admin@esa-plm.com', role: 'admin', avatar: null },
    { id: '2', name: 'John Manager', email: 'john@esa-plm.com', role: 'manager', avatar: null },
    { id: '3', name: 'Jane Engineer', email: 'jane@esa-plm.com', role: 'engineer', avatar: null },
];

// Create context
const ConfigurationContext = createContext(null);

// Provider component
export function ConfigurationProvider({ children }) {
    // Entity configurations
    const [entityConfigs, setEntityConfigs] = useState(defaultEntityConfigs);

    // Workflows
    const [workflows, setWorkflows] = useState(defaultWorkflows);

    // Roles & Users
    const [roles, setRoles] = useState(defaultRoles);
    const [users, setUsers] = useState(defaultUsers);

    // Current user (for demo purposes)
    const [currentUser, setCurrentUser] = useState(defaultUsers[0]);

    // Entity data storage
    const [entityData, setEntityData] = useState({
        Project: [],
        Requirement: [],
        Part: [],
        BOM: [],
        Document: [],
        Change: [],
        Release: [],
        Material: [],
        Party: [],
        Standard: [],
        Classification: [],
    });

    // ID counters for auto-generation
    const [idCounters, setIdCounters] = useState({
        Project: 1,
        Requirement: 1,
        Part: 1,
        BOM: 1,
        Document: 1,
        Change: 1,
        Release: 1,
        Material: 1,
        Party: 1,
        Standard: 1,
        Classification: 1,
    });

    // Generate ID based on identity rules
    const generateId = (entityType) => {
        const config = entityConfigs[entityType];
        if (!config?.identityRule) return `${entityType}-${Date.now()}`;

        const rule = config.identityRule;
        const counter = idCounters[entityType];
        const year = rule.yearBased ? new Date().getFullYear() : '';
        const number = String(counter).padStart(rule.digits, '0');

        setIdCounters(prev => ({ ...prev, [entityType]: prev[entityType] + 1 }));

        return rule.yearBased
            ? `${rule.prefix}${rule.separator}${year}${rule.separator}${number}`
            : `${rule.prefix}${rule.separator}${number}`;
    };

    // CRUD for entity data
    const createEntity = (entityType, data) => {
        const newEntity = {
            ...data,
            id: crypto.randomUUID(),
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
            createdBy: currentUser?.name || 'System',
        };
        setEntityData(prev => ({
            ...prev,
            [entityType]: [...prev[entityType], newEntity],
        }));
        return newEntity;
    };

    const updateEntity = (entityType, id, data) => {
        setEntityData(prev => ({
            ...prev,
            [entityType]: prev[entityType].map(item =>
                item.id === id
                    ? { ...item, ...data, updatedAt: new Date().toISOString() }
                    : item
            ),
        }));
    };

    const deleteEntity = (entityType, id) => {
        setEntityData(prev => ({
            ...prev,
            [entityType]: prev[entityType].filter(item => item.id !== id),
        }));
    };

    // CRUD for attributes
    const addAttribute = (entityType, attribute) => {
        setEntityConfigs(prev => ({
            ...prev,
            [entityType]: {
                ...prev[entityType],
                attributes: [...prev[entityType].attributes, { ...attribute, id: crypto.randomUUID() }],
            },
        }));
    };

    const updateAttribute = (entityType, attributeId, data) => {
        setEntityConfigs(prev => ({
            ...prev,
            [entityType]: {
                ...prev[entityType],
                attributes: prev[entityType].attributes.map(attr =>
                    attr.id === attributeId ? { ...attr, ...data } : attr
                ),
            },
        }));
    };

    const deleteAttribute = (entityType, attributeId) => {
        setEntityConfigs(prev => ({
            ...prev,
            [entityType]: {
                ...prev[entityType],
                attributes: prev[entityType].attributes.filter(attr => attr.id !== attributeId),
            },
        }));
    };

    // Update identity rules
    const updateIdentityRule = (entityType, rule) => {
        setEntityConfigs(prev => ({
            ...prev,
            [entityType]: {
                ...prev[entityType],
                identityRule: { ...prev[entityType].identityRule, ...rule },
            },
        }));
    };

    const value = {
        entityConfigs,
        setEntityConfigs,
        workflows,
        setWorkflows,
        roles,
        setRoles,
        users,
        setUsers,
        currentUser,
        setCurrentUser,
        entityData,
        setEntityData,
        idCounters,
        generateId,
        createEntity,
        updateEntity,
        deleteEntity,
        addAttribute,
        updateAttribute,
        deleteAttribute,
        updateIdentityRule,
    };

    return (
        <ConfigurationContext.Provider value={value}>
            {children}
        </ConfigurationContext.Provider>
    );
}

// Custom hook
export function useConfiguration() {
    const context = useContext(ConfigurationContext);
    if (!context) {
        throw new Error('useConfiguration must be used within a ConfigurationProvider');
    }
    return context;
}

export default ConfigurationContext;
