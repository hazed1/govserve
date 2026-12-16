import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation, useSearchParams } from 'react-router-dom';
import { Sidebar } from './components/ui/Sidebar';
import { Header } from './components/ui/Header';
import { CitizenDashboard } from './components/ui/CitizenDashboard';
import { CitizenPermitPortal } from './components/ui/CitizenPermitPortal';
import { CitizenProfilePage } from './components/ui/CitizenProfilePage';
import { BusinessPermitModule } from './components/BusinessPermitModule';
import { BusinessRegistrationWizard } from './components/BusinessRegistrationWizard';
import { RequirementsSubmission } from './components/RequirementsSubmission';
import { AIDocumentVerification } from './components/AIDocumentVerification';

import { IntelligentApprovalDashboard } from './components/IntelligentApprovalDashboard';

import { BuildingPermitFiling } from './components/BuildingPermitFiling';
import { PlanAndBlueprintUpload } from './components/PlanAndBlueprintUpload';

import { LoginPage } from './components/auth/LoginPage';
import { AuthProvider, useAuth } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';
import { LanguageProvider } from './context/LanguageContext';
import { 
  BusinessRenewView, 
  BuildingPlanView, 
  PermitTrackerView
} from './components/ui/SubmoduleViews';
import { TabType, ApplicationItem, UserRole, NotificationItem } from './types';
import { Zap, CheckCircle2 } from 'lucide-react';
import { AIChatWidget } from './components/ui/AIChatWidget';
import { FranchiseTransportPermitModule } from './components/FranchiseTransportPermitModule';
import { RouteUnitInspectionModule } from './components/RouteUnitInspectionModule';
import { BarangayPermitIntegration } from './components/BarangayPermitIntegration';
import { BarangayClearanceApplicationSystem } from './components/BarangayClearanceApplicationSystem';
import { EPermitTrackerModule } from './components/EPermitTrackerModule';

import { PublicLandingPage } from './components/PublicLandingPage';
import { TrackVerifyPermitModule } from './components/TrackVerifyPermitModule';
import { AdminBuildingPermitPortal } from './components/admin/building-permit/AdminBuildingPermitPortal';
import { AdminBusinessPermitPortal } from './components/admin/business-permit/AdminBusinessPermitPortal';
import { AdminTransportPermitPortal } from './components/admin/transport-permit/AdminTransportPermitPortal';
import { AdminBarangayPermitPortal } from './components/admin/barangay-permit/AdminBarangayPermitPortal';
import { AdminInspectionSchedules } from './components/admin/inspections/AdminInspectionSchedules';
import { AdminApplicantDirectory } from './components/admin/registry/AdminApplicantDirectory';
import { AdminPaymentsTreasury } from './components/admin/treasury/AdminPaymentsTreasury';
import { AdminProfilePage } from './components/admin/profile/AdminProfilePage';
import { 
  fetchApplications, 
  fetchApplicationStats, 
  createApplication, 
  updateApplicationStatus, 
  deleteApplication,
  CreateApplicationPayload 
} from './lib/api';

const TAB_TO_PATH: Partial<Record<TabType, string>> = {
  'Home': '/portal',
  'Dashboard': '/portal',
  'Citizen Portal': '/portal',
  'Citizen Profile': '/portal/profile',
  'E-Permit Portal': '/portal',
  'Business Registration (New / Renewal)': '/portal/business',
  'Business Permit Application': '/portal/business',
  'New Registration': '/portal/business/apply',
  'Renewal': '/portal/business/renew',
  'Building & Construction Permits': '/portal/building',
  'Building Permit Filing': '/portal/building',
  'Plan & Blueprint Upload': '/portal/building/upload',
  'Building Permit Reviews': '/portal/building',
  'Franchise & Transport Permits': '/portal/transport',
  'Franchise Permit Filing': '/portal/transport',
  'Franchise Annual Renewal': '/portal/transport/renew',
  'Franchise Amendment': '/portal/transport/amendment',
  'Special Trip Clearance': '/portal/transport/special-trip',
  'Barangay Permit Integration': '/portal/barangay',
  'Barangay Clearance Registry': '/portal/barangay',
  '24-Barangay Network Grid': '/portal/barangay',
  '24-Barangay Clearance Network': '/portal/barangay',
  'Barangay Clearance Filing': '/portal/barangay',
  'Community Clearance Validation': '/portal/barangay',
  'Community Clearance Verification': '/portal/barangay',
  'Barangay Permit Release': '/portal/barangay',
  'Integration Status Tracking': '/portal/barangay',

  'Inspection & Local Validation': '/portal/inspections',
  'E-Permit Tracker': '/portal/tracker',
  'Public Reference Code Tracker': '/portal/tracker',
  'QR Code Authenticity Verification': '/portal/tracker',
  'QR Cryptographic Verification': '/portal/tracker',
  'Live Application Milestone Status': '/portal/tracker',
  'Digital Permit Download': '/portal/tracker',
  'Track & Verify Permits': '/portal/tracker',
  'Track Permit Application': '/portal/tracker',
  'Live Milestone Tracker': '/portal/tracker',
  'Cryptographic Verification': '/portal/tracker',
  'Report Fraudulent Permit': '/portal/tracker',
  'My Applications': '/portal/my-applications',
  'Application Status Tracking': '/portal/tracker',
  'Admin Business Permit Portal': '/admin/business-permits',
  'Admin Building Permit Portal': '/admin/building-permits',
  'Admin Transport Permit Portal': '/admin/transport-permits',
  'Admin Barangay Permit Portal': '/admin/barangay-permits',
  'Admin Inspection Schedules': '/admin/inspections',
  'Admin Applicant Directory': '/admin/directory',
  'Admin Payments Treasury': '/admin/payments',
  'Admin Profile': '/admin/profile',
  'Intelligent Approval Recommendation': '/admin/approvals',
  'AI Document Verification': '/admin/verifications',


  'Requirements Submission': '/admin/requirements',

  'Route & Unit Inspection Audit': '/admin/inspections',
  'Permit Approval & Release': '/admin/approvals',
};

function GovServePortal() {
  const { isAuthenticated, user } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [searchParams] = useSearchParams();
  const [sidebarOpen, setSidebarOpen] = useState<boolean>(true);
  const [activeTab, setActiveTab] = useState<TabType>('Home');
  const [selectedPermitId, setSelectedPermitId] = useState<string | null>(null);
  const [notificationMsg, setNotificationMsg] = useState<string | null>(null);
  const [loginInitialRole, setLoginInitialRole] = useState<UserRole>(
    (searchParams.get('role') as UserRole) || 'user'
  );

  // Navigate to tab and keep URL in sync
  const handleNavigateToTab = (tab: TabType | string) => {
    setActiveTab(tab as TabType);
    if (user?.role === 'admin') {
      const route =
        tab === 'Home' || tab === 'Dashboard'
          ? '/admin/business-permits'
          : (TAB_TO_PATH[tab as TabType] || '/admin/business-permits');
      if (location.pathname !== route) {
        navigate(route);
      }
    } else {
      const route = TAB_TO_PATH[tab as TabType] || '/portal';
      if (location.pathname !== route) {
        navigate(route);
      }
    }
  };

  const handleNavigateToDashboard = () => {
    if (user?.role === 'user') {
      handleNavigateToTab('E-Permit Portal');
    } else {
      handleNavigateToTab('Admin Business Permit Portal');
    }
  };

  // Synchronize activeTab based on current URL location
  useEffect(() => {
    const path = location.pathname;
    if (!isAuthenticated) {
      if (path.startsWith('/portal') || path.startsWith('/admin')) {
        navigate('/login', { replace: true });
      }
      return;
    }

    if (path === '/login') {
      navigate(user?.role === 'admin' ? '/admin/business-permits' : '/portal', { replace: true });
      return;
    }

    if (path === '/portal' || path === '/dashboard') {
      setActiveTab(user?.role === 'admin' ? 'Admin Business Permit Portal' : 'E-Permit Portal');
    } else if (path.startsWith('/portal/business')) {
      if (path.includes('renew')) setActiveTab('Renewal');
      else if (path.includes('apply')) setActiveTab('New Registration');
      else setActiveTab('Business Registration (New / Renewal)');
    } else if (path.startsWith('/portal/building')) {
      if (path.includes('upload')) setActiveTab('Plan & Blueprint Upload');
      else setActiveTab('Building Permit Filing');
    } else if (path.startsWith('/portal/transport')) {
      if (path.includes('renew')) setActiveTab('Franchise Annual Renewal');
      else if (path.includes('amendment')) setActiveTab('Franchise Amendment');
      else if (path.includes('special-trip')) setActiveTab('Special Trip Clearance');
      else setActiveTab('Franchise & Transport Permits');
    } else if (path.startsWith('/portal/barangay')) {
      setActiveTab('Barangay Permit Integration');
    } else if (path.startsWith('/portal/tracker')) {
      setActiveTab('E-Permit Tracker');
    } else if (path.startsWith('/portal/my-applications')) {
      setActiveTab('My Applications');
    } else if (path.startsWith('/portal/profile')) {
      setActiveTab('Citizen Profile');
    } else if (path === '/admin' || path === '/admin/' || path.startsWith('/admin/ai/')) {
      setActiveTab('Admin Business Permit Portal');
      if (path !== '/admin/business-permits') {
        navigate('/admin/business-permits', { replace: true });
      }
    } else if (path.startsWith('/admin/business-permits')) {
      setActiveTab('Admin Business Permit Portal');
    } else if (path.startsWith('/admin/building-permits')) {
      setActiveTab('Admin Building Permit Portal');
    } else if (path.startsWith('/admin/transport-permits')) {
      setActiveTab('Admin Transport Permit Portal');
    } else if (path.startsWith('/admin/barangay-permits')) {
      setActiveTab('Admin Barangay Permit Portal');
    } else if (path.startsWith('/admin/inspections')) {
      setActiveTab('Admin Inspection Schedules');
    } else if (path.startsWith('/admin/directory')) {
      setActiveTab('Admin Applicant Directory');
    } else if (path.startsWith('/admin/payments')) {
      setActiveTab('Admin Payments Treasury');
    } else if (path.startsWith('/admin/profile')) {
      setActiveTab('Admin Profile');
    } else if (path.startsWith('/admin/approvals')) {
      setActiveTab('Intelligent Approval Recommendation');
    } else if (path.startsWith('/admin/verifications')) {
      setActiveTab('AI Document Verification');
    } else if (path.startsWith('/admin/compliance') || path.startsWith('/admin/fees')) {
      setActiveTab('Admin Business Permit Portal');
    }
  }, [location.pathname, isAuthenticated, user?.role, navigate]);

  // Reset / Redirect on logout (whitelist all public portal pages & direct links)
  useEffect(() => {
    const p = location.pathname;
    const isPublicRoute =
      p === '/' ||
      p === '/login' ||
      p === '/track' ||
      p === '/announcements' ||
      p === '/how-it-works' ||
      p === '/legal' ||
      p.startsWith('/legal/');
    if (!isAuthenticated && !isPublicRoute) {
      navigate('/login', { replace: true });
    }
  }, [isAuthenticated, location.pathname, navigate]);

  // Default active tab based on user role when logging in
  useEffect(() => {
    if (isAuthenticated) {
      if (user?.role === 'admin') {
        if (location.pathname === '/' || location.pathname === '/login') {
          navigate('/admin/business-permits', { replace: true });
        }
      } else {
        if (location.pathname === '/' || location.pathname === '/login') {
          navigate('/portal', { replace: true });
        }
      }
    }
  }, [isAuthenticated, user?.role]);

  // Role Protection: Guard against regular users accessing strictly admin-only internal tools
  const adminOnlyTabRedirectMap: Partial<Record<TabType, TabType>> = {
    'AI Document Verification': 'Requirements Submission',
    'Intelligent Approval Recommendation': 'My Applications',
    'Permit Approval & Release': 'E-Permit Tracker',

    'Building Permit Reviews': 'Building Permit Filing',
    'Admin Business Permit Portal': 'Business Registration (New / Renewal)',
    'Admin Building Permit Portal': 'Building Permit Filing',
    'Admin Transport Permit Portal': 'Franchise & Transport Permits',
    'Admin Barangay Permit Portal': 'Barangay Permit Integration',
    'Admin Inspection Schedules': 'E-Permit Tracker',
    'Admin Applicant Directory': 'E-Permit Portal',
    'Admin Payments Treasury': 'E-Permit Portal',
    'Admin Profile': 'E-Permit Portal',
    'Automated Document Verification (OCR)': 'Building Permit Filing',
    'Route & Unit Inspection Audit': 'Franchise & Transport Permits',
    'Franchise Permit Review': 'Franchise & Transport Permits',
    'Barangay Clearance Registry': 'Barangay Permit Integration',
    '24-Barangay Network Grid': 'Barangay Permit Integration',
    '24-Barangay Clearance Network': 'Barangay Permit Integration',
    'Barangay Integration Review': 'Barangay Permit Integration',
    'AI Clearance Audit': 'E-Permit Tracker',
    'QR Cryptographic Verification': 'E-Permit Tracker',
  };

  useEffect(() => {
    if (user?.role === 'user' && adminOnlyTabRedirectMap[activeTab]) {
      handleNavigateToTab(adminOnlyTabRedirectMap[activeTab] || 'E-Permit Portal');
    }
  }, [user?.role, activeTab]);

  const APPLICATIONS_STORAGE_KEY = 'govserve_applications_registry_v1';
  const STATS_STORAGE_KEY = 'govserve_applications_stats_v1';
  const NOTIFICATIONS_STORAGE_KEY = 'govserve_notifications_registry_v1';

  const DEFAULT_APPLICATIONS: ApplicationItem[] = [
    { 
      id: 'BP-2025-00045', 
      applicant: 'ABC Trading', 
      businessName: 'ABC Trading & General Merchandise',
      type: 'Business Permit', 
      category: 'business',
      status: 'For Evaluation', 
      statusColor: 'text-amber-600 bg-amber-50 border border-amber-200', 
      date: 'May 20, 2025',
      address: 'Block 4 Lot 10, Poblacion, Laguna',
      contact: '+63 917 111 2222',
      assessmentFee: 3450.00,
      assignedOfficer: 'LGU Licensing Officer'
    },
    { 
      id: 'BP-2025-00044', 
      applicant: 'XYZ Store', 
      businessName: 'XYZ Retail & Mini-Mart',
      type: 'Business Permit', 
      category: 'business',
      status: 'For Approval', 
      statusColor: 'text-blue-600 bg-blue-50 border border-blue-200', 
      date: 'May 19, 2025',
      address: '22 Rizal St, San Isidro, Laguna',
      contact: '+63 918 333 4444',
      assessmentFee: 2800.00,
      assignedOfficer: 'LGU Licensing Officer'
    },
    { 
      id: 'BC-2025-00125', 
      applicant: 'Engr. D. Ramos', 
      businessName: '2-Storey House',
      type: 'Building Permit', 
      category: 'building',
      status: 'For Inspection', 
      statusColor: 'text-blue-600 bg-blue-50 border border-blue-200', 
      date: 'May 18, 2025',
      address: 'Emerald Hills Subd, Laguna',
      contact: '+63 920 555 6666',
      assessmentFee: 8500.00,
      assignedOfficer: 'City Engineering Officer'
    },
    { 
      id: 'FT-2025-00078', 
      applicant: 'XYZ Transport Co.', 
      businessName: 'XYZ Express Transport Operators',
      type: 'Franchise Permit', 
      category: 'transport',
      status: 'For Approval', 
      statusColor: 'text-blue-600 bg-blue-50 border border-blue-200', 
      date: 'May 17, 2025',
      address: 'National Highway Terminal, Laguna',
      contact: '+63 917 777 8888',
      assessmentFee: 1500.00,
      assignedOfficer: 'MTOP Officer'
    },
    { 
      id: 'BR-2025-00033', 
      applicant: 'Juan Dela Cruz', 
      businessName: 'Dela Cruz Trading',
      type: 'Barangay Clearance', 
      category: 'barangay',
      status: 'Approved', 
      statusColor: 'text-emerald-600 bg-emerald-50 border border-emerald-200', 
      date: 'May 16, 2025',
      address: 'Zone 2, Barangay Poblacion',
      contact: '+63 919 999 0000',
      assessmentFee: 500.00,
      assignedOfficer: 'Barangay Licensing Officer'
    },
  ];

  const DEFAULT_NOTIFICATIONS: NotificationItem[] = [
    {
      id: 'notif-1',
      title: 'New Permit Application',
      message: 'BP-2025-00045 (ABC Trading) submitted for Business Permit evaluation.',
      time: '5m ago',
      type: 'info',
      read: false,
      applicationId: 'BP-2025-00045',
      targetTab: 'Home'
    },
    {
      id: 'notif-2',
      title: 'On-Site Inspection Scheduled',
      message: 'Inspection for Building Permit BC-2025-00125 set for Friday 10:00 AM.',
      time: '25m ago',
      type: 'warning',
      read: false,
      applicationId: 'BC-2025-00125',
      targetTab: 'Home'
    },
    {
      id: 'notif-3',
      title: 'Official Permit Approved',
      message: 'Barangay Clearance BR-2025-00033 approved. Digital QR Permit generated.',
      time: '1h ago',
      type: 'success',
      read: true,
      applicationId: 'BR-2025-00033',
      targetTab: 'Home'
    }
  ];

  // Applications List (PostgreSQL backend connected + localStorage fallback)
  const [applications, setApplications] = useState<ApplicationItem[]>(() => {
    try {
      const saved = localStorage.getItem(APPLICATIONS_STORAGE_KEY);
      if (saved) return JSON.parse(saved);
    } catch {}
    return DEFAULT_APPLICATIONS;
  });

  // Notifications List
  const [notifications, setNotifications] = useState<NotificationItem[]>(() => {
    try {
      const saved = localStorage.getItem(NOTIFICATIONS_STORAGE_KEY);
      if (saved) return JSON.parse(saved);
    } catch {}
    return DEFAULT_NOTIFICATIONS;
  });

  // Stats Counters
  const [totalCount, setTotalCount] = useState<number>(() => {
    try {
      const saved = localStorage.getItem(STATS_STORAGE_KEY);
      if (saved) return JSON.parse(saved).totalCount || 1248;
    } catch {}
    return 1248;
  });
  const [forEvaluationCount, setForEvaluationCount] = useState<number>(() => {
    try {
      const saved = localStorage.getItem(STATS_STORAGE_KEY);
      if (saved) return JSON.parse(saved).forEvaluationCount || 312;
    } catch {}
    return 312;
  });
  const [forApprovalCount, setForApprovalCount] = useState<number>(() => {
    try {
      const saved = localStorage.getItem(STATS_STORAGE_KEY);
      if (saved) return JSON.parse(saved).forApprovalCount || 125;
    } catch {}
    return 125;
  });
  const [approvedCount, setApprovedCount] = useState<number>(() => {
    try {
      const saved = localStorage.getItem(STATS_STORAGE_KEY);
      if (saved) return JSON.parse(saved).approvedCount || 780;
    } catch {}
    return 780;
  });
  const [rejectedCount, setRejectedCount] = useState<number>(() => {
    try {
      const saved = localStorage.getItem(STATS_STORAGE_KEY);
      if (saved) return JSON.parse(saved).rejectedCount || 31;
    } catch {}
    return 31;
  });

  // Fetch applications & stats from PostgreSQL Database API
  const loadDatabaseData = async () => {
    try {
      const [dbApps, dbStats] = await Promise.all([
        fetchApplications(),
        fetchApplicationStats()
      ]);

      if (dbApps && dbApps.length > 0) {
        setApplications(dbApps);
      }
      if (dbStats) {
        setTotalCount(dbStats.totalCount);
        setForEvaluationCount(dbStats.forEvaluationCount);
        setForApprovalCount(dbStats.forApprovalCount);
        setApprovedCount(dbStats.approvedCount);
        setRejectedCount(dbStats.rejectedCount);
      }
    } catch (e) {
      console.warn('Sync with PostgreSQL backend failed:', e);
    }
  };

  // Initial load & periodic polling (every 4 seconds) for live multi-user sync
  useEffect(() => {
    loadDatabaseData();
    const interval = setInterval(loadDatabaseData, 4000);
    return () => clearInterval(interval);
  }, []);

  // Persist applications, stats, & notifications to localStorage as secondary cache
  useEffect(() => {
    try {
      localStorage.setItem(APPLICATIONS_STORAGE_KEY, JSON.stringify(applications));
    } catch (e) {
      console.error('Failed to persist applications to localStorage', e);
    }
  }, [applications]);

  useEffect(() => {
    try {
      localStorage.setItem(NOTIFICATIONS_STORAGE_KEY, JSON.stringify(notifications));
    } catch (e) {
      console.error('Failed to persist notifications to localStorage', e);
    }
  }, [notifications]);

  useEffect(() => {
    try {
      localStorage.setItem(STATS_STORAGE_KEY, JSON.stringify({
        totalCount,
        forEvaluationCount,
        forApprovalCount,
        approvedCount,
        rejectedCount
      }));
    } catch (e) {
      console.error('Failed to persist stats to localStorage', e);
    }
  }, [totalCount, forEvaluationCount, forApprovalCount, approvedCount, rejectedCount]);

  // Notification Handlers
  const handleMarkNotificationAsRead = (id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  };

  const handleMarkAllNotificationsAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  const handleClearNotifications = () => {
    setNotifications([]);
  };

  const handleSelectNotification = (notif: NotificationItem) => {
    if (notif.targetTab) {
      setActiveTab(notif.targetTab);
    }
    if (notif.applicationId) {
      setSelectedPermitId(notif.applicationId);
    }
  };

  const handleAddNewApplication = async (
    applicantOrData: string | Partial<ApplicationItem>, 
    permitTypeParam: string = 'Business Permit',
    extraDetails?: Partial<CreateApplicationPayload>
  ) => {
    let applicantName: string = user?.name || 'Citizen Applicant';
    let businessName: string = applicantName;
    let permitType: string = permitTypeParam;
    let address: string = 'Poblacion District, Laguna';
    let contact: string = '+63 917 000 0000';
    const isObject = typeof applicantOrData === 'object' && applicantOrData !== null;

    if (typeof applicantOrData === 'string') {
      applicantName = applicantOrData || applicantName;
      businessName = applicantName;
    } else if (isObject) {
      applicantName = applicantOrData.applicant || user?.name || 'Citizen Applicant';
      businessName = applicantOrData.businessName || applicantName;
      permitType = applicantOrData.type || permitTypeParam;
      address = applicantOrData.address || address;
      contact = applicantOrData.contact || contact;
    }

    const randomNum = Math.floor(10000 + Math.random() * 90000);
    const prefix = permitType.includes('Building') ? 'BC' : 
                   permitType.includes('Franchise') || permitType.includes('Transport') || permitType.includes('MTOP') ? 'FT' : 
                   permitType.includes('Barangay') || permitType.includes('Cedula') ? 'BR' : 
                   permitType.includes('Inspection') ? 'IN' : 'BP';
    const newId = `${prefix}-${new Date().getFullYear()}-${randomNum}`;

    const category: 'business' | 'building' | 'transport' | 'barangay' | 'inspection' = 
      permitType.includes('Building') ? 'building' :
      permitType.includes('Franchise') || permitType.includes('Transport') ? 'transport' :
      permitType.includes('Barangay') ? 'barangay' :
      permitType.includes('Inspection') ? 'inspection' : 'business';

    const finalStatus = (extraDetails as any)?.status || 'For Evaluation';
    const finalStatusColor = (extraDetails as any)?.statusColor || (finalStatus === 'Approved' ? 'text-emerald-600 bg-emerald-50 border border-emerald-200' : 'text-amber-600 bg-amber-50 border border-amber-200');

    // Optimistic UI Update
    const newAppItem: ApplicationItem = {
      id: newId,
      applicant: applicantName,
      businessName,
      type: permitType,
      category,
      address,
      contact,
      status: finalStatus,
      statusColor: finalStatusColor,
      date: 'Just now',
      assessmentFee: extraDetails?.assessmentFee || 3450.00,
      assignedOfficer: 'LGU Licensing Officer',
      formData: extraDetails?.formData || (isObject ? (applicantOrData as any).formData : {}),
      requirements: extraDetails?.requirements || (isObject ? (applicantOrData as any).requirements : [])
    };

    setApplications(prev => [newAppItem, ...prev]);
    setTotalCount(prev => prev + 1);
    if (finalStatus === 'Approved') {
      setApprovedCount(prev => prev + 1);
    } else {
      setForEvaluationCount(prev => prev + 1);
    }

    // Push new notification
    const newNotif: NotificationItem = {
      id: `notif-${Date.now()}`,
      title: finalStatus === 'Approved' ? 'New Permit Approved & Issued' : 'New Application Filed',
      message: `${newId} (${businessName}) ${finalStatus === 'Approved' ? 'approved & added to live registry' : 'submitted for evaluation'}.`,
      time: 'Just now',
      type: finalStatus === 'Approved' ? 'success' : 'info',
      read: false,
      applicationId: newId,
      targetTab: 'Home'
    };
    setNotifications(prev => [newNotif, ...prev]);

    // Toast feedback banner
    setNotificationMsg(`⚡ PostgreSQL Synced: Application ${newId} (${businessName}) saved to LGU Admin Board!`);
    setTimeout(() => setNotificationMsg(null), 5000);

    // Persist to PostgreSQL Database via REST API
    try {
      const created = await createApplication({
        id: newId,
        applicant: applicantName,
        applicantName: applicantName,
        type: permitType,
        permitType,
        category,
        status: finalStatus,
        statusColor: finalStatusColor,
        formData: extraDetails?.formData || {},
        requirements: extraDetails?.requirements || [],
        remarks: extraDetails?.remarks || '',
        assessmentFee: extraDetails?.assessmentFee || 3450.00
      });

      if (created) {
        setApplications(prev => prev.map(a => a.id === newId ? created : a));
      }
      await loadDatabaseData();
    } catch (err) {
      console.warn('Backend sync failed, saved locally:', err);
    }
  };

  const handleApproveApplication = async (id: string) => {
    let prevStatus = 'For Approval';
    // Optimistic UI update
    setApplications(prev => prev.map(app => {
      if (app.id === id) {
        prevStatus = app.status;
        return {
          ...app,
          status: 'Approved',
          statusColor: 'text-emerald-600 bg-emerald-50 border border-emerald-200'
        };
      }
      return app;
    }));
    setApprovedCount(prev => prev + 1);
    if (prevStatus === 'For Approval') {
      setForApprovalCount(prev => Math.max(0, prev - 1));
    } else if (prevStatus === 'For Evaluation') {
      setForEvaluationCount(prev => Math.max(0, prev - 1));
    }

    // Push notification
    const newNotif: NotificationItem = {
      id: `notif-${Date.now()}`,
      title: 'Permit Approved',
      message: `Official Permit ${id} approved and signed. Ready for QR verification.`,
      time: 'Just now',
      type: 'success',
      read: false,
      applicationId: id,
      targetTab: 'Home'
    };
    setNotifications(prev => [newNotif, ...prev]);

    setNotificationMsg(`✅ Application ${id} approved in Database! Official E-Permit released.`);
    setTimeout(() => setNotificationMsg(null), 5000);

    // Persist to PostgreSQL Database
    try {
      await updateApplicationStatus(id, 'Approved', 'Approved by LGU Licensing Authority');
      await loadDatabaseData();
    } catch (err) {
      console.warn(`Database update failed for ${id}:`, err);
    }
  };

  const handleRejectApplication = async (id: string, reason?: string) => {
    // Optimistic UI update
    setApplications(prev => prev.map(app => {
      if (app.id === id) {
        return {
          ...app,
          status: 'Rejected',
          statusColor: 'text-rose-600 bg-rose-50 border border-rose-200',
          remarks: reason
        };
      }
      return app;
    }));
    setRejectedCount(prev => prev + 1);
    setForEvaluationCount(prev => Math.max(0, prev - 1));

    // Push notification
    const newNotif: NotificationItem = {
      id: `notif-${Date.now()}`,
      title: 'Notice of Deficiencies Issued',
      message: `Application ${id} rejected / returned for compliance revisions.`,
      time: 'Just now',
      type: 'error',
      read: false,
      applicationId: id,
      targetTab: 'Home'
    };
    setNotifications(prev => [newNotif, ...prev]);

    setNotificationMsg(`❌ Application ${id} rejected in Database. Notice of Deficiencies issued.`);
    setTimeout(() => setNotificationMsg(null), 5000);

    // Persist to PostgreSQL Database
    try {
      await updateApplicationStatus(id, 'Rejected', reason || 'Document non-compliance');
    } catch (err) {
      console.warn(`Database update failed for ${id}:`, err);
    }
  };

  const handleUpdateStatus = async (id: string, status: string, remarks?: string) => {
    setApplications(prev => prev.map(app => {
      if (app.id === id) {
        return {
          ...app,
          status,
          remarks: remarks || app.remarks
        };
      }
      return app;
    }));

    try {
      await updateApplicationStatus(id, status, remarks);
      await loadDatabaseData();
    } catch (err) {
      console.warn(`Database update status failed for ${id}:`, err);
    }
  };

  const handleDeleteApplication = async (id: string) => {
    // Optimistic UI update
    setApplications(prev => prev.filter(app => app.id !== id));
    setTotalCount(prev => Math.max(0, prev - 1));

    // Toast feedback banner
    setNotificationMsg(`🗑️ Transaction record ${id} has been deleted.`);
    setTimeout(() => setNotificationMsg(null), 4000);

    // Persist deletion to PostgreSQL backend
    try {
      await deleteApplication(id);
      await loadDatabaseData();
    } catch (err) {
      console.warn(`Database delete failed for ${id}:`, err);
    }
  };

  const handleDeleteAllApplications = async (ids?: string[]) => {
    if (ids && ids.length > 0) {
      setApplications(prev => prev.filter(app => !ids.includes(app.id)));
      setTotalCount(prev => Math.max(0, prev - ids.length));
      setNotificationMsg(`🗑️ Successfully deleted ${ids.length} transaction records.`);
      setTimeout(() => setNotificationMsg(null), 4000);

      try {
        await Promise.all(ids.map(id => deleteApplication(id)));
        await loadDatabaseData();
      } catch (err) {
        console.warn('Database batch delete failed:', err);
      }
    } else {
      const allIds = applications.map(a => a.id);
      setApplications([]);
      setTotalCount(0);
      setForEvaluationCount(0);
      setForApprovalCount(0);
      setApprovedCount(0);
      setRejectedCount(0);
      setNotificationMsg('🗑️ All transaction records have been deleted.');
      setTimeout(() => setNotificationMsg(null), 4000);

      try {
        await Promise.all(allIds.map(id => deleteApplication(id)));
        await loadDatabaseData();
      } catch (err) {
        console.warn('Database clear all failed:', err);
      }
    }
  };

  const handleSimulateNewApplication = (data?: Partial<ApplicationItem>) => {
    if (data) {
      handleAddNewApplication(data);
    } else {
      const sampleNames = ['MegaCorp Retail', 'Starlight Bakery', 'Global Logistics Inc.', 'Sunshine Grocery', 'Apex Tech Lab'];
      const randomName = sampleNames[Math.floor(Math.random() * sampleNames.length)];
      handleAddNewApplication(randomName, 'Business Permit');
    }
  };

  const handleViewDetails = (id: string) => {
    setSelectedPermitId(id);
    handleNavigateToTab('Business Registration (New / Renewal)');
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'Admin Business Permit Portal':
        return (
          <AdminBusinessPermitPortal
            applications={applications}
            onApproveApplication={handleApproveApplication}
          />
        );

      case 'Admin Building Permit Portal':
        return (
          <AdminBuildingPermitPortal
            applications={applications}
            onApproveApplication={handleApproveApplication}
          />
        );

      case 'Admin Transport Permit Portal':
        return (
          <AdminTransportPermitPortal
            applications={applications}
            onApproveApplication={handleApproveApplication}
          />
        );

      case 'Admin Barangay Permit Portal':
        return (
          <AdminBarangayPermitPortal
            applications={applications}
            onApproveApplication={handleApproveApplication}
          />
        );

      case 'Admin Inspection Schedules':
        return <AdminInspectionSchedules applications={applications} />;

      case 'Admin Applicant Directory':
        return <AdminApplicantDirectory applications={applications} />;

      case 'Admin Payments Treasury':
        return <AdminPaymentsTreasury applications={applications} />;

      case 'Admin Profile':
        return <AdminProfilePage />;

      case 'Requirements Submission':
        return (
          <RequirementsSubmission 
            onNavigateToTab={(tab) => setActiveTab(tab as TabType)}
            onAddNewApplication={handleAddNewApplication}
          />
        );

      case 'AI Document Verification':
        return <AIDocumentVerification applications={applications} />;

      case 'Intelligent Approval Recommendation':
        return (
          <IntelligentApprovalDashboard 
            applications={applications}
            onApproveApplication={handleApproveApplication}
            onAddNewApplication={handleAddNewApplication}
            onNavigateToTab={(tab) => setActiveTab(tab as TabType)}
          />
        );

      case 'Business Permit Application':
      case 'Business Registration (New / Renewal)':
      case 'New Registration':
      case 'Renewal':
        return (
          <BusinessPermitModule 
            onNavigateToTab={(tab) => setActiveTab(tab)}
            onAddNewApplication={handleAddNewApplication}
            onNavigateToDashboard={handleNavigateToDashboard}
            initialView={
              location.pathname === '/portal/business/occupational' ? 'occupational_permit' :
              location.pathname === '/portal/business/info' ? 'ctc_pulling' :
              location.pathname === '/portal/business/verify' ? 'verification' :
              location.pathname === '/portal/business/renew' ? 'renewal_overview' :
              location.pathname === '/portal/business/apply' ? 'select_type' :
              activeTab === 'Renewal' ? 'renewal_overview' : 
              (activeTab === 'New Registration' || activeTab === 'Business Permit Application') ? 'select_type' : 
              'preview'
            }
          />
        );

      case 'E-Permit Portal':
      case 'Citizen Portal':
        return (
          <CitizenPermitPortal 
            onNavigateToTab={(tab) => setActiveTab(tab)}
            applications={applications}
          />
        );

      case 'Application Status Tracking':
      case 'My Applications':
      case 'Home':
      case 'Dashboard':
        if (user?.role === 'user') {
          return (
            <CitizenDashboard 
              onNavigateToTab={(tab) => setActiveTab(tab)}
              applications={applications}
              onViewDetails={handleViewDetails}
            />
          );
        }
        return (
          <AdminBusinessPermitPortal
            applications={applications}
            onApproveApplication={handleApproveApplication}
          />
        );

      case 'Plan & Blueprint Upload':
        return (
          <PlanAndBlueprintUpload
            onNavigateToTab={(tab) => setActiveTab(tab as TabType)}
            onNavigateToDashboard={handleNavigateToDashboard}
          />
        );

      case 'Building & Construction Permits':
      case 'Building Permit Filing':
      case 'Building Permit Reviews':
      case 'Automated Document Verification (OCR)':
      case 'Permit Approval & Release':
      case 'Construction Progress Monitoring':
      case 'Permits & Licenses':
        return (
          <BuildingPermitFiling 
            initialStep={1}
            currentTab={activeTab}
            onNavigateToTab={(tab) => setActiveTab(tab as TabType)}
            onAddNewApplication={handleAddNewApplication}
            onNavigateToDashboard={handleNavigateToDashboard}
          />
        );




      case 'Route & Unit Inspection':
      case 'Route & Unit Inspection Audit':
      case 'Route & Unit Verification':
      case 'AI Route Conflict Check':
        return <RouteUnitInspectionModule onNavigateToTab={(tab) => setActiveTab(tab as TabType)} />;

      case 'Franchise & Transport Permits':
      case 'Franchise Permit Filing':
      case 'Franchise Permit Review':
      case 'Franchise Annual Renewal':
      case 'Franchise Amendment':
      case 'Amendment & Substitution':
      case 'Special Trip Clearance':
      case 'Franchise Fee Computation':
      case 'Fleet Progress Monitoring':
        return (
          <FranchiseTransportPermitModule 
            currentTab={activeTab}
            onNavigateToTab={(tab) => setActiveTab(tab as TabType)} 
            onAddNewApplication={handleAddNewApplication}
            onNavigateToDashboard={handleNavigateToDashboard}
          />
        );

      case 'Apply for Barangay Clearance':
      case 'Barangay Clearance Application':
      case 'Barangay Clearance Filing':
        return (
          <BarangayClearanceApplicationSystem
            onBack={() => setActiveTab('Home')}
            onNavigateToTab={(tab) => setActiveTab(tab as TabType)}
            onAddNewApplication={handleAddNewApplication}
            initialMode="apply"
          />
        );

      case 'Barangay Permit Integration':
      case 'Barangay Clearance Registry':
      case '24-Barangay Network Grid':
      case '24-Barangay Clearance Network':
      case 'Barangay Integration Review':
      case 'Community Clearance Validation':
      case 'Community Clearance Verification':
      case 'Inspection & Local Validation':
      case 'Barangay Permit Release':
      case 'Integration Status Tracking':
        return (
          <BarangayPermitIntegration 
            currentTab={activeTab} 
            onNavigateToTab={(tab) => setActiveTab(tab as TabType)} 
            onAddNewApplication={handleAddNewApplication}
            onNavigateToDashboard={handleNavigateToDashboard}
          />
        );

      case 'E-Permit Tracker':
      case 'Public Reference Code Tracker':
      case 'QR Code Authenticity Verification':
      case 'QR Cryptographic Verification':
      case 'Live Application Milestone Status':
      case 'AI Clearance Audit':
      case 'Digital Permit Download':
        return (
          <EPermitTrackerModule 
            currentTab={activeTab} 
            applications={applications}
            onNavigateToTab={(tab) => setActiveTab(tab as TabType)} 
            onAddNewApplication={handleAddNewApplication}
            onNavigateToDashboard={handleNavigateToDashboard}
            onUpdateApplicationStatus={(appId, newStatus) => {
              setApplications(prev => prev.map(a => a.id === appId ? { ...a, status: newStatus } : a));
            }}
          />
        );

      case 'Track & Verify Permits':
      case 'Track Permit Application':
      case 'Live Milestone Tracker':
      case 'Cryptographic Verification':
      case 'Report Fraudulent Permit':
        return (
          <TrackVerifyPermitModule 
            currentTab={activeTab}
            onNavigateToTab={(tab) => setActiveTab(tab as TabType)}
            onNavigateToDashboard={handleNavigateToDashboard}
          />
        );

      case 'AI Assistant (Chat)':
        return <AIChatWidget isFullView onNavigateToTab={(tab) => setActiveTab(tab)} />;

      default:
        return (
          <BusinessRegistrationWizard 
            onAddNewApplication={handleAddNewApplication}
            onNavigateToDashboard={handleNavigateToDashboard}
          />
        );
    }
  };

  // If user is not authenticated, display the Login Page or Public Landing Page based on URL route
  if (!isAuthenticated) {
    if (location.pathname === '/login') {
      return (
        <LoginPage 
          initialRole={loginInitialRole}
          onNavigateToLanding={() => navigate('/')} 
        />
      );
    }
    if (location.pathname === '/track') {
      return (
        <div className="min-h-screen bg-slate-50 dark:bg-slate-950">
          <TrackVerifyPermitModule 
            onNavigateToTab={(tab) => handleNavigateToTab(tab as TabType)}
            onNavigateToDashboard={() => navigate('/')}
          />
        </div>
      );
    }
    return (
      <PublicLandingPage 
        onNavigateToLogin={(role) => {
          if (role) setLoginInitialRole(role);
          navigate(role ? `/login?role=${role}` : '/login');
        }} 
      />
    );
  }

  // Dedicated Standalone Citizen Profile View (No Sidebar)
  if (user?.role === 'user' && activeTab === 'Citizen Profile') {
    return (
      <>
        <CitizenProfilePage onNavigateToDashboard={handleNavigateToDashboard} />
        <AIChatWidget onNavigateToTab={handleNavigateToTab} />
      </>
    );
  }

  // Dedicated Standalone E-Permit Portal View for Citizen (No Sidebar)
  if (user?.role === 'user' && (
    activeTab === 'E-Permit Portal' || 
    activeTab === 'Citizen Portal' || 
    activeTab === 'Home' || 
    activeTab === 'Dashboard' || 
    activeTab === 'My Applications' || 
    activeTab === 'Application Status Tracking'
  )) {
    return (
      <div className="min-h-screen bg-white dark:bg-[#0B1220] text-slate-800 dark:text-slate-100 font-sans antialiased flex flex-col transition-colors duration-200">
        <CitizenPermitPortal 
          onNavigateToTab={handleNavigateToTab}
          applications={applications}
        />
        {/* Global Floating AI Permit Assistant Widget */}
        <AIChatWidget onNavigateToTab={handleNavigateToTab} />
      </div>
    );
  }

  // Dedicated Standalone Business Permit View for Citizen (No Sidebar)
  if (user?.role === 'user' && (
    activeTab === 'Business Registration (New / Renewal)' || 
    activeTab === 'Business Permit Application' || 
    activeTab === 'New Registration' || 
    activeTab === 'Renewal'
  )) {
    return (
      <div className="min-h-screen bg-white dark:bg-[#0B1220] text-slate-800 dark:text-slate-100 font-sans antialiased flex flex-col transition-colors duration-200">
        <BusinessPermitModule 
          onNavigateToTab={handleNavigateToTab}
          onAddNewApplication={handleAddNewApplication}
          onNavigateToDashboard={handleNavigateToDashboard}
          initialView={
            location.pathname === '/portal/business/occupational' ? 'occupational_permit' :
            location.pathname === '/portal/business/info' ? 'ctc_pulling' :
            location.pathname === '/portal/business/verify' ? 'verification' :
            location.pathname === '/portal/business/renew' ? 'renewal_overview' :
            location.pathname === '/portal/business/apply' ? 'select_type' :
            activeTab === 'Renewal' ? 'renewal_overview' : 
            (activeTab === 'New Registration' || activeTab === 'Business Permit Application') ? 'select_type' : 
            'preview'
          }
        />
        {/* Global Floating AI Permit Assistant Widget */}
        <AIChatWidget onNavigateToTab={handleNavigateToTab} />
      </div>
    );
  }

  // Dedicated Standalone Building Permit View for Citizen (No Sidebar)
  if (user?.role === 'user' && (
    activeTab === 'Building & Construction Permits' || 
    activeTab === 'Building Permit Filing' || 
    activeTab === 'Plan & Blueprint Upload' || 
    activeTab === 'Building Permit Reviews'
  )) {
    return (
      <div className="min-h-screen bg-white dark:bg-[#0B1220] text-slate-800 dark:text-slate-100 font-sans antialiased flex flex-col transition-colors duration-200">
        <BuildingPermitFiling 
          onNavigateToTab={handleNavigateToTab}
          onAddNewApplication={handleAddNewApplication}
          onNavigateToDashboard={handleNavigateToDashboard}
        />
        {/* Global Floating AI Permit Assistant Widget */}
        <AIChatWidget onNavigateToTab={handleNavigateToTab} />
      </div>
    );
  }

  // Dedicated Standalone Franchise & Transport View for Citizen (No Sidebar)
  if (user?.role === 'user' && (
    activeTab === 'Franchise & Transport Permits' || 
    activeTab === 'Franchise Permit Filing' || 
    activeTab === 'Franchise Fee Computation' || 
    activeTab === 'Fleet Progress Monitoring'
  )) {
    return (
      <div className="min-h-screen bg-white dark:bg-[#0B1220] text-slate-800 dark:text-slate-100 font-sans antialiased flex flex-col transition-colors duration-200">
        <FranchiseTransportPermitModule 
          currentTab={activeTab}
          onNavigateToTab={handleNavigateToTab}
          onAddNewApplication={handleAddNewApplication}
          onNavigateToDashboard={handleNavigateToDashboard}
        />
        {/* Global Floating AI Permit Assistant Widget */}
        <AIChatWidget onNavigateToTab={handleNavigateToTab} />
      </div>
    );
  }

  // Dedicated Standalone Barangay Clearance View for Citizen (No Sidebar)
  if (user?.role === 'user' && (
    activeTab === 'Barangay Permit Integration' ||
    activeTab === 'Barangay Clearance Registry' ||
    activeTab === '24-Barangay Network Grid' ||
    activeTab === '24-Barangay Clearance Network' ||
    activeTab === 'Barangay Clearance Filing' ||
    activeTab === 'Community Clearance Validation' ||
    activeTab === 'Community Clearance Verification' ||
    activeTab === 'Barangay Permit Release' ||
    activeTab === 'Integration Status Tracking'
  )) {
    return (
      <div className="min-h-screen bg-white dark:bg-[#0B1220] text-slate-800 dark:text-slate-100 font-sans antialiased flex flex-col transition-colors duration-200">
        <BarangayPermitIntegration 
          currentTab={activeTab}
          onNavigateToTab={handleNavigateToTab}
          onAddNewApplication={handleAddNewApplication}
          onNavigateToDashboard={handleNavigateToDashboard}
        />
        {/* Global Floating AI Permit Assistant Widget */}
        <AIChatWidget onNavigateToTab={handleNavigateToTab} />
      </div>
    );
  }

  // Dedicated Standalone E-Permit Tracker & QR Verification View for Citizen (No Sidebar)
  if (user?.role === 'user' && (
    activeTab === 'E-Permit Tracker' ||
    activeTab === 'Public Reference Code Tracker' ||
    activeTab === 'QR Code Authenticity Verification' ||
    activeTab === 'QR Cryptographic Verification' ||
    activeTab === 'Live Application Milestone Status' ||
    activeTab === 'Digital Permit Download'
  )) {
    return (
      <div className="min-h-screen bg-white dark:bg-[#0B1220] text-slate-800 dark:text-slate-100 font-sans antialiased flex flex-col transition-colors duration-200">
        <EPermitTrackerModule 
          currentTab={activeTab}
          applications={applications}
          onNavigateToTab={handleNavigateToTab}
          onAddNewApplication={handleAddNewApplication}
          onNavigateToDashboard={handleNavigateToDashboard}
          onUpdateApplicationStatus={(appId, newStatus) => {
            setApplications(prev => prev.map(a => a.id === appId ? { ...a, status: newStatus } : a));
          }}
        />
        {/* Global Floating AI Permit Assistant Widget */}
        <AIChatWidget onNavigateToTab={handleNavigateToTab} />
      </div>
    );
  }

  // Dedicated Standalone Track & Verify Permits View for Citizen (No Sidebar)
  if (user?.role === 'user' && (
    activeTab === 'Track & Verify Permits' ||
    activeTab === 'Track Permit Application' ||
    activeTab === 'Live Milestone Tracker' ||
    activeTab === 'Cryptographic Verification' ||
    activeTab === 'Report Fraudulent Permit'
  )) {
    return (
      <div className="min-h-screen bg-white dark:bg-[#0B1220] text-slate-800 dark:text-slate-100 font-sans antialiased flex flex-col transition-colors duration-200">
        <TrackVerifyPermitModule 
          currentTab={activeTab}
          onNavigateToTab={handleNavigateToTab}
          onNavigateToDashboard={handleNavigateToDashboard}
        />
        {/* Global Floating AI Permit Assistant Widget */}
        <AIChatWidget onNavigateToTab={handleNavigateToTab} />
      </div>
    );
  }

  const isAdmin = user?.role === 'admin';

  return (
    <div className={`flex h-screen ${isAdmin ? 'bg-[#0B132B] dark:bg-[#080D1A]' : 'bg-slate-50 dark:bg-slate-950'} text-slate-800 dark:text-slate-100 font-sans antialiased overflow-hidden transition-colors duration-200`}>
      <Sidebar
        activeTab={activeTab}
        setActiveTab={handleNavigateToTab}
        sidebarOpen={sidebarOpen}
        setSidebarOpen={setSidebarOpen}
      />
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden relative">
        <Header 
          activeTab={activeTab} 
          sidebarOpen={sidebarOpen} 
          setSidebarOpen={setSidebarOpen} 
          onNavigateToTab={handleNavigateToTab}
          notifications={notifications}
          applications={applications}
          onMarkNotificationAsRead={handleMarkNotificationAsRead}
          onMarkAllNotificationsAsRead={handleMarkAllNotificationsAsRead}
          onClearNotifications={handleClearNotifications}
          onSelectNotification={handleSelectNotification}
          onDeleteApplication={handleDeleteApplication}
          onDeleteAllApplications={handleDeleteAllApplications}
        />
        <main 
          className={`flex-1 overflow-y-auto ${isAdmin ? 'p-3 sm:p-5 bg-[#0B132B] dark:bg-[#080D1A]' : 'p-4 lg:p-6 bg-slate-50 dark:bg-slate-950'} scroll-gpu`}
        >
          {renderContent()}
        </main>

        {/* Global Floating AI Permit Assistant Widget */}
        <AIChatWidget onNavigateToTab={handleNavigateToTab} />
      </div>
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <AuthProvider>
          <GovServePortal />
        </AuthProvider>
      </LanguageProvider>
    </ThemeProvider>
  );
}
