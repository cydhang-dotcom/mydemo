
import React, { useState } from 'react';
import { HomePage } from './HomePage';
import { PayslipPage } from './PayslipPage';
import { TaxPage } from './TaxPage';
import { InsurancePage } from './InsurancePage';
import { ContractsPage } from './ContractsPage';
import { ContractDetailPage } from './ContractDetailPage';
import { AttendancePage } from './AttendancePage';
import { AttendanceQueryPage } from './AttendanceQueryPage';
import { AttendanceCalendarPage } from './AttendanceCalendarPage';
import { OAApprovalPage } from './OAApprovalPage';
import { OAApprovalDetailPage } from './OAApprovalDetailPage';
import { DocumentsPage } from './DocumentsPage';
import { CouponsPage } from './CouponsPage';
import { EmployeeInfoPage } from './EmployeeInfoPage';
import { SharePage } from './SharePage';
import { ServicesPage } from './ServicesPage';
import { ServiceDetailsPage } from './ServiceDetailsPage';
import { PersonalInfoPage } from './PersonalInfoPage';
import { WorkHistoryPage } from './WorkHistoryPage';
import { ContactsPage } from './ContactsPage';
import { DepartmentDetailPage } from './DepartmentDetailPage';
import { ContactDetailPage } from './ContactDetailPage';
import { DailyPage } from './DailyPage';
import { ApplySelectionPage } from './ApplySelectionPage';
import { ManualCheckInPage } from './ManualCheckInPage';
import { BusinessTripPage } from './BusinessTripPage';
import { LeaveRequestPage } from './LeaveRequestPage';
import { ExpenseReimbursementPage } from './ExpenseReimbursementPage';
import { ChannelBindingPage } from './ChannelBindingPage';
import { BottomNav, Tab } from './BottomNav';
import { approvalsData } from './mockdata/approvals';
import type { ApprovalItem } from './types';

interface HistoryItem {
    page: string;
    params?: any;
}

export const App = () => {
    const [myHistory, setMyHistory] = useState<HistoryItem[]>([{ page: 'home' }]);
    const [contactsHistory, setContactsHistory] = useState<HistoryItem[]>([{ page: 'contacts' }]);
    const [dailyHistory, setDailyHistory] = useState<HistoryItem[]>([{ page: 'daily' }]);
    const [activeTab, setActiveTab] = useState<Tab>('my');
    const [approvals, setApprovals] = useState<ApprovalItem[]>(approvalsData);

    const histories = {
        my: myHistory,
        contacts: contactsHistory,
        daily: dailyHistory,
    };

    const setHistories = {
        my: setMyHistory,
        contacts: setContactsHistory,
        daily: setDailyHistory,
    };

    const history = histories[activeTab];
    const setHistory = setHistories[activeTab];
    const currentView = history[history.length - 1];

    const navigateTo = (page: string, params: any = {}) => {
        setHistory(prev => [...prev, { page, params }]);
    };

    const onBack = () => {
        if (history.length > 1) {
            setHistory(prev => prev.slice(0, -1));
        }
    };
    
    const handleTabChange = (tab: Tab) => {
        setActiveTab(tab);
    };

    const handleAddApproval = (item: ApprovalItem) => {
        setApprovals(prev => [item, ...prev]);
    };

    const handleApprovalAction = (id: string, action: 'approve' | 'reject') => {
        const now = new Date();
        const pad = (n: number) => String(n).padStart(2, '0');
        const timestamp = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())} ${pad(now.getHours())}:${pad(now.getMinutes())}`;

        setApprovals(prev =>
            prev.map(item => {
                if (item.id !== id) return item;

                const pendingIndex = item.flow.findIndex(step => step.status === 'pending');
                const updatedFlow = item.flow.map((step, idx) => {
                    if (idx === pendingIndex) {
                        return {
                            ...step,
                            user: '杭志平',
                            time: timestamp,
                            status: action === 'approve' ? ('completed' as const) : ('rejected' as const),
                        };
                    }
                    if (action === 'approve' && idx === pendingIndex + 1 && step.status === 'waiting') {
                        return { ...step, status: 'pending' as const };
                    }
                    return step;
                });

                const pendingStep = pendingIndex >= 0 ? item.flow[pendingIndex] : undefined;
                const hasRemainingPending = updatedFlow.some(step => step.status === 'pending');
                const nextStatus: ApprovalItem['status'] =
                    action === 'reject'
                        ? '已驳回'
                        : hasRemainingPending
                            ? '待处理'
                            : pendingStep?.role === '出纳支付'
                                ? '已支付'
                                : '已同意';

                return {
                    ...item,
                    status: nextStatus,
                    flow: updatedFlow,
                };
            })
        );
    };
    
    const renderPage = () => {
        switch (currentView.page) {
            case 'home':
                return <HomePage navigateTo={navigateTo} />;
            case 'daily':
                return <DailyPage navigateTo={navigateTo} />;
            case 'contacts':
                return <ContactsPage navigateTo={navigateTo} />;
            case 'payslip':
                return <PayslipPage onBack={onBack} />;
            case 'tax':
                return <TaxPage onBack={onBack} />;
            case 'insurance':
                return <InsurancePage onBack={onBack} />;
            case 'contracts':
                return <ContractsPage onBack={onBack} navigateTo={navigateTo} />;
            case 'contract-detail':
                return <ContractDetailPage onBack={onBack} contractId={currentView.params.contractId} />;
            case 'attendance':
                return <AttendancePage onBack={onBack} />;
            case 'attendance-calendar':
                return <AttendanceCalendarPage onBack={onBack} />;
            case 'attendance-query':
                return <AttendanceQueryPage onBack={onBack} />;
            case 'oa-approval':
                return <OAApprovalPage onBack={onBack} navigateTo={navigateTo} approvals={approvals} />;
            case 'oa-approval-detail':
                return (
                    <OAApprovalDetailPage
                        onBack={onBack}
                        approval={approvals.find(a => a.id === currentView.params.approvalId)}
                        onAction={handleApprovalAction}
                    />
                );
            case 'apply-selection':
                return <ApplySelectionPage onBack={onBack} navigateTo={navigateTo} />;
            case 'manual-checkin':
                return <ManualCheckInPage onBack={onBack} />;
            case 'business-trip':
                return <BusinessTripPage onBack={onBack} />;
            case 'leave-request':
                return <LeaveRequestPage onBack={onBack} />;
            case 'expense-reimbursement':
                return (
                    <ExpenseReimbursementPage
                        onBack={onBack}
                        onSubmitApproval={handleAddApproval}
                        onViewApprovals={() => {
                            setHistory(prev => [...prev.slice(0, -1), { page: 'oa-approval' }]);
                        }}
                    />
                );
            case 'services':
                return <ServicesPage onBack={onBack} navigateTo={navigateTo} />;
            case 'service-details':
                return <ServiceDetailsPage onBack={onBack} serviceId={currentView.params.serviceId} />;
            case 'employee-info':
                return <EmployeeInfoPage onBack={onBack} navigateTo={navigateTo} />;
            case 'coupons':
                return <CouponsPage onBack={onBack} />;
            case 'documents':
                return <DocumentsPage onBack={onBack} />;
            case 'share':
                return <SharePage onBack={onBack} />;
            case 'channel-binding':
                return <ChannelBindingPage onBack={onBack} />;
            case 'personal-info':
                 return <PersonalInfoPage onBack={onBack} />;
            case 'work-history':
                return <WorkHistoryPage onBack={onBack} />;
            case 'department-details':
                return <DepartmentDetailPage onBack={onBack} navigateTo={navigateTo} departmentId={currentView.params.departmentId} />;
            case 'contact-details':
                return <ContactDetailPage onBack={onBack} contactId={currentView.params.contactId} />;
            default:
                return <HomePage navigateTo={navigateTo} />;
        }
    };

    const showBottomNav = history.length === 1;

    return (
        <div className="w-full max-w-md mx-auto h-screen flex flex-col bg-slate-100 shadow-2xl">
            <div className="flex-grow overflow-y-auto">
                {renderPage()}
            </div>
            {showBottomNav && <BottomNav activeTab={activeTab} setActiveTab={handleTabChange} />}
        </div>
    );
};
