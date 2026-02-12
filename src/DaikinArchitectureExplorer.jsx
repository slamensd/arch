import React, { useState, useCallback, useRef } from 'react';

const architectureData = {
  groups: [
    { id: 'layer-a', label: 'Users & Channels', x: 20, y: 30, width: 160, height: 360, color: '#f0fdf4' },
    { id: 'layer-b', label: 'Experience Applications', x: 200, y: 30, width: 180, height: 360, color: '#eff6ff' },
    { id: 'layer-c', label: 'Sitecore Experience & Orchestration', x: 400, y: 30, width: 200, height: 190, color: '#fdf4ff' },
    { id: 'layer-d', label: 'Intelligence, Search & Analytics', x: 400, y: 235, width: 200, height: 155, color: '#fefce8' },
    { id: 'layer-e', label: 'Integration & APIs', x: 620, y: 30, width: 170, height: 140, color: '#f0fdfa' },
    { id: 'layer-f', label: 'Systems of Record', x: 810, y: 30, width: 180, height: 360, color: '#fef2f2' },
    { id: 'identity', label: 'Identity & Access', x: 620, y: 185, width: 170, height: 105, color: '#eef2ff' },
  ],
  nodes: [
    { id: 'A1', label: 'Public Visitor', group: 'layer-a', type: 'user', x: 35, y: 58, width: 130, height: 28,
      metadata: { description: 'Anonymous visitors discovering Daikin products and solutions', role: 'User', owner: 'Marketing' }},
    { id: 'A2', label: 'Prospect', group: 'layer-a', type: 'user', x: 35, y: 92, width: 130, height: 28,
      metadata: { description: 'Prospective customers researching and evaluating solutions', role: 'User', owner: 'Sales' }},
    { id: 'A3', label: 'Building Owner', group: 'layer-a', type: 'user', x: 35, y: 126, width: 130, height: 28,
      metadata: { description: 'Building owners managing assets and lifecycle', role: 'User', owner: 'Customer Success' }},
    { id: 'A4', label: 'Facilities Manager', group: 'layer-a', type: 'user', x: 35, y: 160, width: 130, height: 28,
      metadata: { description: 'Facilities managers operating and maintaining equipment', role: 'User', owner: 'Customer Success' }},
    { id: 'A5', label: 'Contractor', group: 'layer-a', type: 'user', x: 35, y: 194, width: 130, height: 28,
      metadata: { description: 'Contractors and subcontractors coordinating projects', role: 'User', owner: 'Service' }},
    { id: 'A6', label: 'Sales Rep', group: 'layer-a', type: 'user', x: 35, y: 228, width: 130, height: 28,
      metadata: { description: 'Independent sales representatives selling and configuring', role: 'User', owner: 'Sales' }},
    { id: 'A7', label: 'Service Partner', group: 'layer-a', type: 'user', x: 35, y: 262, width: 130, height: 28,
      metadata: { description: 'Service alliance partners providing support', role: 'User', owner: 'Service' }},
    { id: 'A8', label: 'Parts Distributor', group: 'layer-a', type: 'user', x: 35, y: 296, width: 130, height: 28,
      metadata: { description: 'Parts distributors managing fulfillment', role: 'User', owner: 'Commerce' }},
    { id: 'A9', label: 'Employee', group: 'layer-a', type: 'user', x: 35, y: 330, width: 130, height: 28,
      metadata: { description: 'Daikin employees working and collaborating', role: 'User', owner: 'HR' }},
    { id: 'A10', label: 'Business User', group: 'layer-a', type: 'user', x: 35, y: 364, width: 130, height: 28,
      metadata: { description: 'Internal business users analyzing and acting on data', role: 'User', owner: 'Operations' }},

    { id: 'B1', label: 'DaikinApplied.com', group: 'layer-b', type: 'experience', x: 220, y: 58, width: 140, height: 45,
      metadata: { description: 'Public marketing experience for brand, products, and solutions', role: 'Experience App', owner: 'Marketing', audiences: ['Public Visitor', 'Prospective Customer'] }},
    { id: 'B2', label: 'Sales Portal', group: 'layer-b', type: 'experience', x: 220, y: 113, width: 140, height: 45,
      metadata: { description: 'Sales enablement experience for reps and distributors', role: 'Experience App', owner: 'Sales', audiences: ['Sales Rep', 'Parts Distributor'] }},
    { id: 'B3', label: 'FieldCare Portal', group: 'layer-b', type: 'experience', x: 220, y: 168, width: 140, height: 45,
      metadata: { description: 'Equipment lifecycle support for service partners', role: 'Experience App', owner: 'Service', audiences: ['Service Alliance Partner'] }},
    { id: 'B4', label: 'Customer Portal', group: 'layer-b', type: 'experience', x: 220, y: 223, width: 140, height: 45,
      metadata: { description: 'Building lifecycle solutions for owners and facilities managers', role: 'Experience App', owner: 'Customer Success', audiences: ['Building Owner', 'Facilities Manager', 'Contractor'] }},
    { id: 'B5', label: 'Intranet Portal', group: 'layer-b', type: 'experience', x: 220, y: 278, width: 140, height: 45,
      metadata: { description: 'Employee experience platform for work and collaboration', role: 'Experience App', owner: 'HR/IT', audiences: ['Daikin Employee'] }},
    { id: 'B6', label: 'Pulse Portal', group: 'layer-b', type: 'experience-analytics', x: 220, y: 333, width: 140, height: 45,
      metadata: { description: 'Trusted data destination for analysis and decision-making', role: 'Experience App', owner: 'Operations', audiences: ['Internal Business User'] }},

    { id: 'C1', label: 'XM Cloud', group: 'layer-c', type: 'sitecore', x: 420, y: 58, width: 160, height: 48,
      metadata: { description: 'Content and experience composition platform — authoring, workflows, governance', role: 'Core Platform', owner: 'IT/Marketing' }},
    { id: 'C2', label: 'Experience Edge', group: 'layer-c', type: 'sitecore', x: 420, y: 116, width: 160, height: 45,
      metadata: { description: 'Headless delivery APIs for performance and scale', role: 'Delivery Layer', owner: 'IT' }},
    { id: 'C3', label: 'Content Workflows', group: 'layer-c', type: 'sitecore', x: 420, y: 171, width: 160, height: 40,
      metadata: { description: 'Publishing controls, approval workflows, governance', role: 'Governance', owner: 'Marketing/IT' }},

    { id: 'D1', label: 'CDP', group: 'layer-d', type: 'sitecore', x: 420, y: 262, width: 85, height: 42,
      metadata: { description: 'Unified customer profiles, behavioral data, identity graph', role: 'Data & Profile', owner: 'Marketing' }},
    { id: 'D2', label: 'Personalize', group: 'layer-d', type: 'sitecore', x: 515, y: 262, width: 85, height: 42,
      metadata: { description: 'Real-time decisioning for content, offers, next best actions', role: 'Decisioning', owner: 'Marketing' }},
    { id: 'D3', label: 'Search', group: 'layer-d', type: 'sitecore', x: 420, y: 314, width: 85, height: 42,
      metadata: { description: 'Unified search across content, knowledge, and enterprise objects', role: 'Search', owner: 'IT' }},
    { id: 'D4', label: 'AI Services', group: 'layer-d', type: 'sitecore', x: 515, y: 314, width: 85, height: 42,
      metadata: { description: 'AI assistants and agents for guided workflows and task completion', role: 'AI', owner: 'IT' }},
    { id: 'D5', label: 'Analytics & KPIs', group: 'layer-d', type: 'sitecore', x: 420, y: 366, width: 180, height: 24,
      metadata: { description: 'KPI reporting for adoption, self-service, satisfaction, revenue', role: 'Analytics', owner: 'Operations' }},

    { id: 'E2', label: 'API Gateway', group: 'layer-e', type: 'integration', x: 640, y: 58, width: 130, height: 45,
      metadata: { description: 'Security, routing, and rate limiting for all API traffic', role: 'Security & Routing', owner: 'IT' }},
    { id: 'E3', label: 'Event Bus', group: 'layer-e', type: 'integration', x: 640, y: 113, width: 130, height: 40,
      metadata: { description: 'Asynchronous event-driven integration patterns', role: 'Async Integration', owner: 'IT' }},

    { id: 'X1', label: 'Enterprise IAM & SSO', group: 'identity', type: 'identity', x: 640, y: 210, width: 130, height: 55,
      metadata: { description: 'Central SSO, role-based access, audience segmentation', role: 'Security', owner: 'IT/Security' }},

    { id: 'F1', label: 'Salesforce CRM', group: 'layer-f', type: 'system-record', x: 830, y: 58, width: 140, height: 32,
      metadata: { description: 'CRM — customer and sales data', role: 'System of Record', owner: 'Sales' }},
    { id: 'F2', label: 'Oracle ERP', group: 'layer-f', type: 'system-record', x: 830, y: 96, width: 140, height: 32,
      metadata: { description: 'ERP — orders, invoices, financials', role: 'System of Record', owner: 'Finance' }},
    { id: 'F3', label: 'Data Warehouse', group: 'layer-f', type: 'system-record', x: 830, y: 134, width: 140, height: 32,
      metadata: { description: 'Enterprise data platform for analytics and reporting', role: 'Data Platform', owner: 'IT/Data' }},
    { id: 'F4', label: 'Power BI', group: 'layer-f', type: 'system-record', x: 830, y: 172, width: 140, height: 32,
      metadata: { description: 'Business intelligence and visualization', role: 'Analytics Tool', owner: 'Operations' }},
    { id: 'F5', label: 'Equipment Telemetry', group: 'layer-f', type: 'system-record', x: 830, y: 210, width: 140, height: 32,
      metadata: { description: 'Connected equipment signals and IoT data', role: 'IoT Source', owner: 'Engineering' }},
    { id: 'F6', label: 'Learning Systems', group: 'layer-f', type: 'system-record', x: 830, y: 248, width: 140, height: 32,
      metadata: { description: 'Training and certification content', role: 'Content Source', owner: 'HR/Training' }},
    { id: 'F7', label: 'Parts Ecommerce', group: 'layer-f', type: 'system-record', x: 830, y: 286, width: 140, height: 32,
      metadata: { description: 'Parts catalog and fulfillment platform', role: 'Commerce', owner: 'Commerce' }},
    { id: 'F8', label: 'PLM System', group: 'layer-f', type: 'system-record', x: 830, y: 324, width: 140, height: 32,
      metadata: { description: 'Product lifecycle management and engineering data', role: 'Engineering Data', owner: 'Engineering' }},
    { id: 'F9', label: 'Knowledge Repo', group: 'layer-f', type: 'system-record', x: 830, y: 362, width: 140, height: 32,
      metadata: { description: 'Enterprise knowledge artifacts and documentation', role: 'Knowledge', owner: 'IT' }},
  ],
  edges: [
    { id: 'U1', source: 'A1', target: 'B1', label: '', type: 'user-flow',
      metadata: { purpose: 'Browse and discover', integration: 'User Flow', confidence: 'Confirmed' }},
    { id: 'U2', source: 'A2', target: 'B1', label: '', type: 'user-flow',
      metadata: { purpose: 'Research and convert', integration: 'User Flow', confidence: 'Confirmed' }},
    { id: 'U3', source: 'A3', target: 'B4', label: '', type: 'user-flow',
      metadata: { purpose: 'Manage assets and lifecycle', integration: 'User Flow', confidence: 'Confirmed' }},
    { id: 'U4', source: 'A4', target: 'B4', label: '', type: 'user-flow',
      metadata: { purpose: 'Operate and maintain', integration: 'User Flow', confidence: 'Confirmed' }},
    { id: 'U5', source: 'A5', target: 'B4', label: '', type: 'user-flow',
      metadata: { purpose: 'Project coordination', integration: 'User Flow', confidence: 'Confirmed' }},
    { id: 'U6', source: 'A6', target: 'B2', label: '', type: 'user-flow',
      metadata: { purpose: 'Sell and configure', integration: 'User Flow', confidence: 'Confirmed' }},
    { id: 'U7', source: 'A7', target: 'B3', label: '', type: 'user-flow',
      metadata: { purpose: 'Service and support', integration: 'User Flow', confidence: 'Confirmed' }},
    { id: 'U8', source: 'A8', target: 'B2', label: '', type: 'user-flow',
      metadata: { purpose: 'Parts and fulfillment', integration: 'User Flow', confidence: 'Confirmed' }},
    { id: 'U9', source: 'A9', target: 'B5', label: '', type: 'user-flow',
      metadata: { purpose: 'Work and collaborate', integration: 'User Flow', confidence: 'Confirmed' }},
    { id: 'U10', source: 'A10', target: 'B6', label: '', type: 'user-flow',
      metadata: { purpose: 'Analyze and act', integration: 'User Flow', confidence: 'Confirmed' }},

    { id: 'E01', source: 'B1', target: 'C2', label: '', type: 'content-delivery',
      metadata: { purpose: 'Request content delivery', integration: 'Experience Edge API', confidence: 'Confirmed', criticality: 'High' }},
    { id: 'E02', source: 'B2', target: 'C2', label: '', type: 'content-delivery',
      metadata: { purpose: 'Request content delivery', integration: 'Experience Edge API', confidence: 'Confirmed', criticality: 'High' }},
    { id: 'E03', source: 'B3', target: 'C2', label: '', type: 'content-delivery',
      metadata: { purpose: 'Request content delivery', integration: 'Experience Edge API', confidence: 'Confirmed', criticality: 'High' }},
    { id: 'E04', source: 'B4', target: 'C2', label: '', type: 'content-delivery',
      metadata: { purpose: 'Request content delivery', integration: 'Experience Edge API', confidence: 'Confirmed', criticality: 'High' }},
    { id: 'E05', source: 'B5', target: 'C2', label: '', type: 'content-delivery',
      metadata: { purpose: 'Request content delivery', integration: 'Experience Edge API', confidence: 'Confirmed', criticality: 'High' }},

    { id: 'C01', source: 'C1', target: 'C2', label: 'Publish', type: 'native',
      metadata: { purpose: 'Publish content to Edge', integration: 'Native', confidence: 'Confirmed', criticality: 'High' }},
    { id: 'C02', source: 'C1', target: 'C3', label: '', type: 'native',
      metadata: { purpose: 'Workflow and governance', integration: 'Native', confidence: 'Confirmed', criticality: 'High' }},

    { id: 'P01', source: 'B1', target: 'D1', label: '', type: 'event-capture',
      metadata: { purpose: 'Send behavioral events', integration: 'CDP API', confidence: 'Confirmed', criticality: 'High' }},
    { id: 'P02', source: 'B2', target: 'D1', label: '', type: 'event-capture',
      metadata: { purpose: 'Send behavioral events', integration: 'CDP API', confidence: 'Confirmed', criticality: 'High' }},
    { id: 'P03', source: 'B3', target: 'D1', label: '', type: 'event-capture',
      metadata: { purpose: 'Send behavioral events', integration: 'CDP API', confidence: 'Confirmed', criticality: 'High' }},
    { id: 'P04', source: 'B4', target: 'D1', label: '', type: 'event-capture',
      metadata: { purpose: 'Send behavioral events', integration: 'CDP API', confidence: 'Confirmed', criticality: 'High' }},
    { id: 'P05', source: 'B5', target: 'D1', label: '', type: 'event-capture',
      metadata: { purpose: 'Send behavioral events', integration: 'CDP API', confidence: 'Confirmed', criticality: 'High' }},

    { id: 'D01', source: 'D1', target: 'D2', label: '', type: 'native',
      metadata: { purpose: 'Provide audiences and profiles', integration: 'Native', confidence: 'Confirmed', criticality: 'High' }},
    { id: 'D02', source: 'D2', target: 'C1', label: 'Decisions', type: 'native',
      metadata: { purpose: 'Provide decision rules and variations', integration: 'Native', confidence: 'Confirmed', criticality: 'High' }},

    { id: 'AI01', source: 'D4', target: 'D2', label: '', type: 'ai',
      metadata: { purpose: 'Provide models and insights', integration: 'AI Services', confidence: 'Confirmed', criticality: 'Medium' }},
    { id: 'AI02', source: 'D4', target: 'C1', label: '', type: 'ai',
      metadata: { purpose: 'Assist content operations', integration: 'AI Services', confidence: 'Confirmed', criticality: 'Medium' }},
    { id: 'AI03', source: 'D4', target: 'B2', label: '', type: 'ai',
      metadata: { purpose: 'Assist sales workflows', integration: 'AI Agent', confidence: 'Confirmed', criticality: 'Medium' }},
    { id: 'AI04', source: 'D4', target: 'B3', label: '', type: 'ai',
      metadata: { purpose: 'Assist service workflows', integration: 'AI Agent', confidence: 'Confirmed', criticality: 'Medium' }},
    { id: 'AI05', source: 'D4', target: 'B4', label: '', type: 'ai',
      metadata: { purpose: 'Assist customer workflows', integration: 'AI Agent', confidence: 'Confirmed', criticality: 'Medium' }},

    { id: 'S01', source: 'B1', target: 'D3', label: '', type: 'search',
      metadata: { purpose: 'Search queries', integration: 'Search API', confidence: 'Confirmed', criticality: 'High' }},
    { id: 'S02', source: 'B2', target: 'D3', label: '', type: 'search',
      metadata: { purpose: 'Search queries', integration: 'Search API', confidence: 'Confirmed', criticality: 'High' }},
    { id: 'S03', source: 'B3', target: 'D3', label: '', type: 'search',
      metadata: { purpose: 'Search queries', integration: 'Search API', confidence: 'Confirmed', criticality: 'High' }},
    { id: 'S04', source: 'B4', target: 'D3', label: '', type: 'search',
      metadata: { purpose: 'Search queries', integration: 'Search API', confidence: 'Confirmed', criticality: 'High' }},
    { id: 'S05', source: 'B5', target: 'D3', label: '', type: 'search',
      metadata: { purpose: 'Search queries', integration: 'Search API', confidence: 'Confirmed', criticality: 'High' }},
    { id: 'S06', source: 'C1', target: 'D3', label: '', type: 'index',
      metadata: { purpose: 'Provide content index feed', integration: 'Index Feed', confidence: 'Confirmed', criticality: 'High' }},
    { id: 'S07', source: 'F9', target: 'D3', label: '', type: 'index',
      metadata: { purpose: 'Provide knowledge index feed', integration: 'Index Feed', confidence: 'Confirmed', criticality: 'Medium' }},
    { id: 'S08', source: 'F6', target: 'D3', label: '', type: 'index',
      metadata: { purpose: 'Provide learning index feed', integration: 'Index Feed', confidence: 'Confirmed', criticality: 'Medium' }},

    { id: 'X01', source: 'X1', target: 'B1', label: '', type: 'auth',
      metadata: { purpose: 'Authenticate and authorize', integration: 'SSO/OIDC', confidence: 'Confirmed', criticality: 'High' }},
    { id: 'X02', source: 'X1', target: 'B2', label: '', type: 'auth',
      metadata: { purpose: 'Authenticate and authorize', integration: 'SSO/OIDC', confidence: 'Confirmed', criticality: 'High' }},
    { id: 'X03', source: 'X1', target: 'B3', label: '', type: 'auth',
      metadata: { purpose: 'Authenticate and authorize', integration: 'SSO/OIDC', confidence: 'Confirmed', criticality: 'High' }},
    { id: 'X04', source: 'X1', target: 'B4', label: '', type: 'auth',
      metadata: { purpose: 'Authenticate and authorize', integration: 'SSO/OIDC', confidence: 'Confirmed', criticality: 'High' }},
    { id: 'X05', source: 'X1', target: 'B5', label: '', type: 'auth',
      metadata: { purpose: 'Authenticate and authorize', integration: 'SSO/OIDC', confidence: 'Confirmed', criticality: 'High' }},
    { id: 'X06', source: 'X1', target: 'C1', label: '', type: 'auth',
      metadata: { purpose: 'Author access control', integration: 'SSO/OIDC', confidence: 'Confirmed', criticality: 'High' }},
    { id: 'X07', source: 'X1', target: 'D1', label: '', type: 'auth',
      metadata: { purpose: 'Identity stitching inputs', integration: 'Identity Graph', confidence: 'Confirmed', criticality: 'High' }},

    { id: 'I01', source: 'C1', target: 'E2', label: '', type: 'api',
      metadata: { purpose: 'Invoke APIs through gateway', integration: 'API Gateway', confidence: 'Confirmed', criticality: 'High' }},
    { id: 'I02', source: 'B2', target: 'E2', label: '', type: 'api',
      metadata: { purpose: 'Invoke APIs through gateway', integration: 'API Gateway', confidence: 'Confirmed', criticality: 'High' }},
    { id: 'I03', source: 'B3', target: 'E2', label: '', type: 'api',
      metadata: { purpose: 'Invoke APIs through gateway', integration: 'API Gateway', confidence: 'Confirmed', criticality: 'High' }},
    { id: 'I04', source: 'B4', target: 'E2', label: '', type: 'api',
      metadata: { purpose: 'Invoke APIs through gateway', integration: 'API Gateway', confidence: 'Confirmed', criticality: 'High' }},
    { id: 'I06', source: 'E2', target: 'E3', label: '', type: 'event',
      metadata: { purpose: 'Emit business events', integration: 'Event Bus', confidence: 'Confirmed', criticality: 'Medium' }},

    { id: 'R01', source: 'E2', target: 'F1', label: '', type: 'sync',
      metadata: { purpose: 'Sync customer and sales data', integration: 'API', confidence: 'Confirmed', criticality: 'High' }},
    { id: 'R02', source: 'E2', target: 'F2', label: '', type: 'sync',
      metadata: { purpose: 'Sync orders and invoices', integration: 'API', confidence: 'Confirmed', criticality: 'High' }},
    { id: 'R03', source: 'E2', target: 'F3', label: '', type: 'sync',
      metadata: { purpose: 'Sync enterprise datasets', integration: 'API', confidence: 'Confirmed', criticality: 'High' }},
    { id: 'R04', source: 'E2', target: 'F5', label: '', type: 'sync',
      metadata: { purpose: 'Sync equipment signals', integration: 'IoT API', confidence: 'Confirmed', criticality: 'Medium' }},
    { id: 'R05', source: 'E2', target: 'F7', label: '', type: 'sync',
      metadata: { purpose: 'Sync parts and fulfillment', integration: 'Commerce API', confidence: 'Confirmed', criticality: 'High' }},
    { id: 'R06', source: 'E2', target: 'F8', label: '', type: 'sync',
      metadata: { purpose: 'Sync product data', integration: 'PLM API', confidence: 'Confirmed', criticality: 'Medium' }},

    { id: 'A01', source: 'D1', target: 'D5', label: '', type: 'analytics',
      metadata: { purpose: 'Aggregate experience KPIs', integration: 'Analytics', confidence: 'Confirmed', criticality: 'Medium' }},
    { id: 'A02', source: 'D3', target: 'D5', label: '', type: 'analytics',
      metadata: { purpose: 'Search analytics', integration: 'Analytics', confidence: 'Confirmed', criticality: 'Medium' }},
    { id: 'A03', source: 'D5', target: 'B6', label: '', type: 'analytics',
      metadata: { purpose: 'Publish executive dashboards', integration: 'Dashboard', confidence: 'Confirmed', criticality: 'Medium' }},
    { id: 'A04', source: 'F4', target: 'B6', label: '', type: 'analytics',
      metadata: { purpose: 'Power BI integration', integration: 'BI Tool', confidence: 'Confirmed', criticality: 'Medium' }},
  ]
};

const colors = {
  background: '#f8fafc',
  groupBorder: '#cbd5e1',
  nodeBorder: '#64748b',
  nodeDefault: '#ffffff',
  edgeDefault: '#94a3b8',
  edgeHighlight: '#0369a1',
  selectedGlow: '#0369a1',
  textPrimary: '#1e293b',
  textSecondary: '#64748b',
  headerBg: '#0f172a',
};

const nodeColors = {
  'user': { fill: '#e0f2fe', stroke: '#0284c7', text: '#0c4a6e' },
  'experience': { fill: '#dbeafe', stroke: '#2563eb', text: '#1e3a5f' },
  'experience-analytics': { fill: '#fef3c7', stroke: '#d97706', text: '#78350f' },
  'sitecore': { fill: '#f3e8ff', stroke: '#9333ea', text: '#581c87' },
  'integration': { fill: '#ccfbf1', stroke: '#0d9488', text: '#134e4a' },
  'identity': { fill: '#e0e7ff', stroke: '#6366f1', text: '#312e81' },
  'system-record': { fill: '#fee2e2', stroke: '#dc2626', text: '#7f1d1d' },
};

const edgeColors = {
  'user-flow': '#22c55e',
  'content-delivery': '#3b82f6',
  'native': '#a855f7',
  'event-capture': '#f59e0b',
  'ai': '#ec4899',
  'search': '#06b6d4',
  'index': '#8b5cf6',
  'auth': '#6366f1',
  'api': '#14b8a6',
  'event': '#f97316',
  'sync': '#ef4444',
  'analytics': '#eab308',
};

function getNodeCenter(node) {
  return {
    x: node.x + node.width / 2,
    y: node.y + node.height / 2,
  };
}

function getEdgePath(source, target) {
  const s = getNodeCenter(source);
  const t = getNodeCenter(target);
  const dx = t.x - s.x;
  const dy = t.y - s.y;
  const cx1 = s.x + dx * 0.4;
  const cy1 = s.y;
  const cx2 = t.x - dx * 0.4;
  const cy2 = t.y;
  return `M ${s.x} ${s.y} C ${cx1} ${cy1}, ${cx2} ${cy2}, ${t.x} ${t.y}`;
}

export default function DaikinArchitectureExplorer() {
  const [selectedNode, setSelectedNode] = useState(null);
  const [selectedEdge, setSelectedEdge] = useState(null);
  const [traceMode, setTraceMode] = useState(false);
  const [traceDepth, setTraceDepth] = useState(1);
  const [transform, setTransform] = useState({ x: 0, y: 0, scale: 1 });
  const [isPanning, setIsPanning] = useState(false);
  const [panStart, setPanStart] = useState({ x: 0, y: 0 });
  const svgRef = useRef(null);

  const nodeMap = {};
  architectureData.nodes.forEach(n => { nodeMap[n.id] = n; });

  const getConnections = useCallback((nodeId, depth = 1) => {
    const connectedNodes = new Set([nodeId]);
    const connectedEdges = new Set();
    const traverse = (currentId, currentDepth) => {
      if (currentDepth > depth) return;
      architectureData.edges.forEach(edge => {
        if (edge.source === currentId || edge.target === currentId) {
          connectedEdges.add(edge.id);
          const nextId = edge.source === currentId ? edge.target : edge.source;
          if (!connectedNodes.has(nextId)) {
            connectedNodes.add(nextId);
            traverse(nextId, currentDepth + 1);
          }
        }
      });
    };
    traverse(nodeId, 1);
    return { nodes: connectedNodes, edges: connectedEdges };
  }, []);

  const isHighlighted = useCallback((id, type) => {
    if (!selectedNode && !selectedEdge) return true;
    if (selectedNode) {
      const connections = getConnections(selectedNode.id, traceMode ? traceDepth : 1);
      if (type === 'node') return connections.nodes.has(id);
      if (type === 'edge') return connections.edges.has(id);
    }
    if (selectedEdge) {
      if (type === 'edge') return id === selectedEdge.id;
      if (type === 'node') return id === selectedEdge.source || id === selectedEdge.target;
    }
    return false;
  }, [selectedNode, selectedEdge, traceMode, traceDepth, getConnections]);

  const handleNodeClick = (node) => {
    setSelectedEdge(null);
    setSelectedNode(selectedNode?.id === node.id ? null : node);
  };

  const handleEdgeClick = (edge) => {
    setSelectedNode(null);
    setSelectedEdge(selectedEdge?.id === edge.id ? null : edge);
  };

  const handleMouseDown = (e) => {
    const interactive = e.target.closest('[data-interactive]');
    if (interactive) return;
    setIsPanning(true);
    setPanStart({ x: e.clientX - transform.x, y: e.clientY - transform.y });
  };

  const handleMouseMove = (e) => {
    if (!isPanning) return;
    setTransform(prev => ({ ...prev, x: e.clientX - panStart.x, y: e.clientY - panStart.y }));
  };

  const handleMouseUp = () => setIsPanning(false);

  const handleWheel = (e) => {
    e.preventDefault();
    const delta = e.deltaY > 0 ? 0.95 : 1.05;
    setTransform(prev => ({
      ...prev,
      scale: Math.min(Math.max(prev.scale * delta, 0.3), 3),
    }));
  };

  const resetView = () => setTransform({ x: 0, y: 0, scale: 1 });

  const clearSelection = () => {
    setSelectedNode(null);
    setSelectedEdge(null);
  };

  const detailItem = selectedNode || selectedEdge;

  return (
    <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', background: colors.background, fontFamily: 'system-ui, -apple-system, sans-serif' }}>
      <div style={{ background: colors.headerBg, color: 'white', padding: '12px 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexShrink: 0 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <h1 style={{ fontSize: '18px', fontWeight: 600, margin: 0 }}>Daikin Applied - Digital Experience Architecture</h1>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <label style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '13px', cursor: 'pointer' }}>
            <input type="checkbox" checked={traceMode} onChange={(e) => setTraceMode(e.target.checked)} style={{ cursor: 'pointer' }} />
            Trace Mode
          </label>
          {traceMode && (
            <label style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '13px' }}>
              Depth:
              <select value={traceDepth} onChange={(e) => setTraceDepth(Number(e.target.value))} style={{ padding: '2px 6px', borderRadius: '4px', border: '1px solid #475569', background: '#1e293b', color: 'white', fontSize: '13px' }}>
                {[1, 2, 3, 4, 5].map(d => <option key={d} value={d}>{d}</option>)}
              </select>
            </label>
          )}
          <button onClick={resetView} style={{ padding: '4px 12px', borderRadius: '4px', border: '1px solid #475569', background: '#1e293b', color: 'white', fontSize: '13px', cursor: 'pointer' }}>
            Reset View
          </button>
          <button onClick={clearSelection} style={{ padding: '4px 12px', borderRadius: '4px', border: '1px solid #475569', background: '#1e293b', color: 'white', fontSize: '13px', cursor: 'pointer' }}>
            Clear Selection
          </button>
        </div>
      </div>

      <div style={{ flex: 1, display: 'flex', overflow: 'hidden' }}>
        <div style={{ flex: 1, position: 'relative', overflow: 'hidden' }}>
          <svg
            ref={svgRef}
            width="100%"
            height="100%"
            style={{ cursor: isPanning ? 'grabbing' : 'grab' }}
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseUp}
            onWheel={handleWheel}
          >
            <defs>
              <filter id="glow">
                <feGaussianBlur stdDeviation="3" result="coloredBlur" />
                <feMerge>
                  <feMergeNode in="coloredBlur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
              <marker id="arrowhead" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
                <polygon points="0 0, 8 3, 0 6" fill={colors.edgeDefault} />
              </marker>
              {Object.entries(edgeColors).map(([type, color]) => (
                <marker key={type} id={`arrow-${type}`} markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
                  <polygon points="0 0, 8 3, 0 6" fill={color} />
                </marker>
              ))}
            </defs>

            <g transform={`translate(${transform.x}, ${transform.y}) scale(${transform.scale})`}>
              {architectureData.groups.map(group => (
                <g key={group.id}>
                  <rect
                    x={group.x}
                    y={group.y}
                    width={group.width}
                    height={group.height}
                    rx={8}
                    fill={group.color}
                    stroke={colors.groupBorder}
                    strokeWidth={1}
                    opacity={0.9}
                  />
                  <text
                    x={group.x + group.width / 2}
                    y={group.y + 14}
                    textAnchor="middle"
                    fontSize={10}
                    fontWeight={600}
                    fill={colors.textSecondary}
                  >
                    {group.label}
                  </text>
                </g>
              ))}

              {architectureData.edges.map(edge => {
                const sourceNode = nodeMap[edge.source];
                const targetNode = nodeMap[edge.target];
                if (!sourceNode || !targetNode) return null;
                const highlighted = isHighlighted(edge.id, 'edge');
                const edgeColor = edgeColors[edge.type] || colors.edgeDefault;
                return (
                  <g key={edge.id} data-interactive="true" style={{ cursor: 'pointer' }} onClick={() => handleEdgeClick(edge)}>
                    <path
                      d={getEdgePath(sourceNode, targetNode)}
                      fill="none"
                      stroke={highlighted ? edgeColor : '#e2e8f0'}
                      strokeWidth={highlighted ? 2 : 1}
                      strokeOpacity={highlighted ? 0.8 : 0.2}
                      markerEnd={highlighted ? `url(#arrow-${edge.type})` : 'url(#arrowhead)'}
                    />
                    <path
                      d={getEdgePath(sourceNode, targetNode)}
                      fill="none"
                      stroke="transparent"
                      strokeWidth={10}
                    />
                    {edge.label && highlighted && (
                      <text
                        x={(getNodeCenter(sourceNode).x + getNodeCenter(targetNode).x) / 2}
                        y={(getNodeCenter(sourceNode).y + getNodeCenter(targetNode).y) / 2 - 6}
                        textAnchor="middle"
                        fontSize={8}
                        fill={edgeColor}
                        fontWeight={500}
                      >
                        {edge.label}
                      </text>
                    )}
                  </g>
                );
              })}

              {architectureData.nodes.map(node => {
                const highlighted = isHighlighted(node.id, 'node');
                const isSelected = selectedNode?.id === node.id;
                const nc = nodeColors[node.type] || { fill: '#fff', stroke: '#64748b', text: '#1e293b' };
                return (
                  <g
                    key={node.id}
                    data-interactive="true"
                    style={{ cursor: 'pointer' }}
                    onClick={() => handleNodeClick(node)}
                    opacity={highlighted ? 1 : 0.25}
                  >
                    <rect
                      x={node.x}
                      y={node.y}
                      width={node.width}
                      height={node.height}
                      rx={6}
                      fill={nc.fill}
                      stroke={isSelected ? colors.selectedGlow : nc.stroke}
                      strokeWidth={isSelected ? 2.5 : 1}
                      filter={isSelected ? 'url(#glow)' : undefined}
                    />
                    <text
                      x={node.x + node.width / 2}
                      y={node.y + node.height / 2 + 1}
                      textAnchor="middle"
                      dominantBaseline="middle"
                      fontSize={node.width > 100 ? 10 : 9}
                      fontWeight={500}
                      fill={nc.text}
                    >
                      {node.label}
                    </text>
                  </g>
                );
              })}
            </g>
          </svg>

          <div style={{ position: 'absolute', bottom: '16px', left: '16px', display: 'flex', gap: '8px', flexWrap: 'wrap', maxWidth: '600px' }}>
            {Object.entries(edgeColors).map(([type, color]) => (
              <div key={type} style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '10px', color: colors.textSecondary, background: 'rgba(255,255,255,0.9)', padding: '2px 8px', borderRadius: '4px', border: '1px solid #e2e8f0' }}>
                <span style={{ width: 12, height: 3, background: color, borderRadius: 2, display: 'inline-block' }} />
                {type.replace(/-/g, ' ')}
              </div>
            ))}
          </div>
        </div>

        {detailItem && (
          <div style={{ width: '320px', borderLeft: '1px solid #e2e8f0', background: 'white', overflow: 'auto', flexShrink: 0 }}>
            <div style={{ padding: '20px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                <h2 style={{ fontSize: '16px', fontWeight: 600, color: colors.textPrimary, margin: 0 }}>
                  {detailItem.label || `${detailItem.source} → ${detailItem.target}`}
                </h2>
                <button onClick={clearSelection} style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: '18px', color: colors.textSecondary }}>
                  x
                </button>
              </div>

              {detailItem.metadata && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  {detailItem.metadata.description && (
                    <div>
                      <div style={{ fontSize: '11px', fontWeight: 600, color: colors.textSecondary, textTransform: 'uppercase', marginBottom: '4px' }}>Description</div>
                      <div style={{ fontSize: '13px', color: colors.textPrimary, lineHeight: 1.5 }}>{detailItem.metadata.description}</div>
                    </div>
                  )}
                  {detailItem.metadata.role && (
                    <div>
                      <div style={{ fontSize: '11px', fontWeight: 600, color: colors.textSecondary, textTransform: 'uppercase', marginBottom: '4px' }}>Role</div>
                      <div style={{ fontSize: '13px', color: colors.textPrimary }}>{detailItem.metadata.role}</div>
                    </div>
                  )}
                  {detailItem.metadata.owner && (
                    <div>
                      <div style={{ fontSize: '11px', fontWeight: 600, color: colors.textSecondary, textTransform: 'uppercase', marginBottom: '4px' }}>Owner</div>
                      <div style={{ fontSize: '13px', color: colors.textPrimary }}>{detailItem.metadata.owner}</div>
                    </div>
                  )}
                  {detailItem.metadata.purpose && (
                    <div>
                      <div style={{ fontSize: '11px', fontWeight: 600, color: colors.textSecondary, textTransform: 'uppercase', marginBottom: '4px' }}>Purpose</div>
                      <div style={{ fontSize: '13px', color: colors.textPrimary }}>{detailItem.metadata.purpose}</div>
                    </div>
                  )}
                  {detailItem.metadata.integration && (
                    <div>
                      <div style={{ fontSize: '11px', fontWeight: 600, color: colors.textSecondary, textTransform: 'uppercase', marginBottom: '4px' }}>Integration</div>
                      <div style={{ fontSize: '13px', color: colors.textPrimary }}>{detailItem.metadata.integration}</div>
                    </div>
                  )}
                  {detailItem.metadata.confidence && (
                    <div>
                      <div style={{ fontSize: '11px', fontWeight: 600, color: colors.textSecondary, textTransform: 'uppercase', marginBottom: '4px' }}>Confidence</div>
                      <div style={{ fontSize: '13px', color: colors.textPrimary }}>{detailItem.metadata.confidence}</div>
                    </div>
                  )}
                  {detailItem.metadata.criticality && (
                    <div>
                      <div style={{ fontSize: '11px', fontWeight: 600, color: colors.textSecondary, textTransform: 'uppercase', marginBottom: '4px' }}>Criticality</div>
                      <span style={{
                        fontSize: '12px',
                        padding: '2px 8px',
                        borderRadius: '4px',
                        background: detailItem.metadata.criticality === 'High' ? '#fef2f2' : '#fefce8',
                        color: detailItem.metadata.criticality === 'High' ? '#dc2626' : '#ca8a04',
                        fontWeight: 500,
                      }}>
                        {detailItem.metadata.criticality}
                      </span>
                    </div>
                  )}
                  {detailItem.metadata.audiences && (
                    <div>
                      <div style={{ fontSize: '11px', fontWeight: 600, color: colors.textSecondary, textTransform: 'uppercase', marginBottom: '4px' }}>Audiences</div>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px' }}>
                        {detailItem.metadata.audiences.map(a => (
                          <span key={a} style={{ fontSize: '11px', padding: '2px 8px', borderRadius: '4px', background: '#f1f5f9', color: colors.textPrimary }}>{a}</span>
                        ))}
                      </div>
                    </div>
                  )}
                  {detailItem.type && (
                    <div>
                      <div style={{ fontSize: '11px', fontWeight: 600, color: colors.textSecondary, textTransform: 'uppercase', marginBottom: '4px' }}>Type</div>
                      <span style={{
                        fontSize: '12px',
                        padding: '2px 8px',
                        borderRadius: '4px',
                        background: '#f1f5f9',
                        color: colors.textPrimary,
                      }}>
                        {detailItem.type.replace(/-/g, ' ')}
                      </span>
                    </div>
                  )}
                  {selectedNode && (
                    <div>
                      <div style={{ fontSize: '11px', fontWeight: 600, color: colors.textSecondary, textTransform: 'uppercase', marginBottom: '4px' }}>Connections</div>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                        {architectureData.edges
                          .filter(e => e.source === selectedNode.id || e.target === selectedNode.id)
                          .map(e => {
                            const otherId = e.source === selectedNode.id ? e.target : e.source;
                            const otherNode = nodeMap[otherId];
                            const direction = e.source === selectedNode.id ? '→' : '←';
                            return (
                              <div key={e.id} style={{ fontSize: '12px', color: colors.textPrimary, padding: '4px 8px', background: '#f8fafc', borderRadius: '4px', border: '1px solid #e2e8f0' }}>
                                {direction} {otherNode?.label || otherId}
                                {e.metadata?.purpose && <span style={{ color: colors.textSecondary, marginLeft: '4px' }}>({e.metadata.purpose})</span>}
                              </div>
                            );
                          })}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
