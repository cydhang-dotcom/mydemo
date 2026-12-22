import React, { useState } from 'react';
import {
    PillIcon,
    UmbrellaIcon,
    BriefcaseIcon,
    ReceiptTaxIcon,
    ChevronRightIcon,
    ClockIcon,
    BackIcon,
    MoreIcon,
    MinusIcon,
    BullseyeIcon
} from './icons';
import type { ApprovalItem } from './types';

interface OAApprovalPageProps {
    onBack: () => void;
    navigateTo: (page: string, params?: any) => void;
    approvals: ApprovalItem[];
}

export const OAApprovalPage: React.FC<OAApprovalPageProps> = ({ onBack, navigateTo, approvals }) => {
    const [activeMainTab, setActiveMainTab] = useState<'待处理' | '已处理'>('待处理');
    const [activeSubTab, setActiveSubTab] = useState<'全部' | '报销' | '合同' | '考勤'>('全部');

    const pendingCount = approvals.filter(item => item.status === '待处理').length;

    const mainTabs: { name: '待处理' | '已处理'; badge?: number }[] = [
        { name: '待处理', badge: pendingCount > 0 ? pendingCount : undefined },
        { name: '已处理' }
    ];

    const subTabs: ('全部' | '报销' | '合同' | '考勤')[] = ['全部', '报销', '合同', '考勤'];

    const filteredApprovals = approvals.filter(item => {
        const matchMain = activeMainTab === '待处理'
            ? item.status === '待处理'
            : item.status !== '待处理';
        const matchSub = activeSubTab === '全部' || item.category === activeSubTab;
        return matchMain && matchSub;
    });

    const getIcon = (type: ApprovalItem['iconType']) => {
        const props = { className: "w-5 h-5" };
        switch (type) {
            case 'reimbursement':
                return <div className="p-2 rounded-xl bg-amber-50 text-amber-500 flex-shrink-0"><ReceiptTaxIcon {...props} /></div>;
            case 'briefcase':
                return <div className="p-2 rounded-xl bg-emerald-50 text-emerald-500 flex-shrink-0"><BriefcaseIcon {...props} /></div>;
            case 'pill':
                return <div className="p-2 rounded-xl bg-orange-50 text-orange-500 flex-shrink-0"><PillIcon {...props} /></div>;
            case 'umbrella':
                return <div className="p-2 rounded-xl bg-blue-50 text-blue-500 flex-shrink-0"><UmbrellaIcon {...props} /></div>;
            default:
                return <div className="p-2 rounded-xl bg-slate-50 text-slate-500 flex-shrink-0"><BriefcaseIcon {...props} /></div>;
        }
    };

    const getStatusBadge = (item: ApprovalItem) => {
        if (item.status === '待处理') {
            const pendingStep = item.flow.find(s => s.status === 'pending');
            if (pendingStep?.role === '出纳支付') {
                return {
                    label: '待出纳支付',
                    className: 'text-indigo-600 bg-indigo-50 border-indigo-100/80',
                };
            }
            return {
                label: '待处理',
                className: 'text-[#5fc38f] bg-emerald-50 border-emerald-100/50',
            };
        }
        if (item.status === '已支付') {
            return {
                label: '已支付',
                className: 'text-emerald-700 bg-emerald-50 border-emerald-200/70',
            };
        }
        if (item.status === '已同意') {
            return {
                label: '已同意',
                className: 'text-blue-600 bg-blue-50 border-blue-100/50',
            };
        }
        return {
            label: '已驳回',
            className: 'text-red-500 bg-red-50 border-red-100/50',
        };
    };

    return (
        <div className="w-full bg-[#f8fbfd] h-screen flex flex-col relative">
            <header className="bg-white px-4 pt-6 pb-2 border-b border-slate-50 sticky top-0 z-30">
                <div className="grid grid-cols-3 items-center h-10 mb-2">
                    <button onClick={onBack} className="justify-self-start p-1 -ml-1">
                        <BackIcon className="w-6 h-6 text-slate-800" />
                    </button>
                    <h1 className="justify-self-center text-lg font-bold text-slate-800">审批列表</h1>
                    <div className="justify-self-end flex items-center space-x-2 border border-slate-200 rounded-full px-2 py-1">
                        <MoreIcon className="w-4 h-4 text-slate-800" />
                        <div className="w-4 h-4 text-slate-300 flex items-center justify-center"><MinusIcon className="w-3 h-3" /></div>
                        <BullseyeIcon className="w-4 h-4 text-slate-800" />
                    </div>
                </div>

                <div className="flex justify-between items-end px-2 mt-4">
                    <div className="flex space-x-5">
                        {mainTabs.map(tab => (
                            <button
                                key={tab.name}
                                onClick={() => setActiveMainTab(tab.name)}
                                className={`flex items-center pb-2 px-1 font-bold text-[15px] relative transition-all whitespace-nowrap ${
                                    activeMainTab === tab.name ? 'text-slate-900' : 'text-slate-400'
                                }`}
                            >
                                {tab.name}
                                {tab.badge && (
                                    <span className="ml-1 text-[11px] font-bold bg-red-500 text-white rounded-full px-1.5 py-0.5 min-w-[18px] text-center shadow-sm">
                                        {tab.badge}
                                    </span>
                                )}
                                {activeMainTab === tab.name && (
                                    <div className="absolute bottom-0 left-0 right-0 h-[2.5px] bg-[#5fc38f] rounded-full"></div>
                                )}
                            </button>
                        ))}
                    </div>
                    <div className="flex items-center space-x-1.5 mb-2">
                        {subTabs.map(tab => (
                            <button
                                key={tab}
                                onClick={() => setActiveSubTab(tab)}
                                className={`px-2.5 py-1 rounded-full text-[11px] font-semibold transition-all whitespace-nowrap ${
                                    activeSubTab === tab ? 'bg-slate-800 text-white' : 'text-slate-400 border border-slate-100'
                                }`}
                            >
                                {tab}
                            </button>
                        ))}
                    </div>
                </div>
            </header>

            <main className="flex-grow overflow-y-auto p-4 space-y-3 pb-24">
                {filteredApprovals.length > 0 ? (
                    filteredApprovals.map(item => (
                        <div
                            key={item.id}
                            onClick={() => navigateTo('oa-approval-detail', { approvalId: item.id })}
                            className="bg-white rounded-2xl p-4 shadow-sm border border-slate-50 active:bg-slate-50 transition-colors cursor-pointer"
                        >
                            <div className="flex justify-between items-start mb-3">
                                <div className="flex items-center">
                                    <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center font-semibold text-blue-500 border-2 border-white shadow-sm">
                                        <span className="text-sm">{item.submitter.slice(-2)}</span>
                                    </div>
                                    <div className="ml-3">
                                        <h4 className="font-bold text-slate-800 text-base">{item.submitter}</h4>
                                        <div className="flex items-center text-[12px] text-slate-400 mt-0.5 font-medium">
                                            <ClockIcon className="w-3.5 h-3.5 mr-1" />
                                            <span>{item.submitTime}</span>
                                        </div>
                                    </div>
                                </div>
                                {(() => {
                                    const badge = getStatusBadge(item);
                                    return (
                                        <span className={`text-[11px] font-bold px-2.5 py-1 rounded-full border ${badge.className}`}>
                                            {badge.label}
                                        </span>
                                    );
                                })()}
                            </div>

                            <div className="flex items-center space-x-3.5 bg-slate-50/50 rounded-xl p-3 border border-slate-50">
                                {getIcon(item.iconType)}
                                <div className="flex-grow min-w-0">
                                    {item.category === '报销' ? (
                                        <>
                                            <div className="flex items-center justify-between gap-2">
                                                <p className="text-sm font-bold text-slate-800 truncate">
                                                    {item.title} · {item.expenseType}
                                                </p>
                                                <span className="text-sm font-bold text-amber-600 whitespace-nowrap tabular-nums">
                                                    ¥{item.amount}
                                                </span>
                                            </div>
                                            <p className="text-[12px] text-slate-500 mt-1 font-medium line-clamp-1">
                                                {item.date} · {item.description}
                                            </p>
                                            {(() => {
                                                const invs = item.invoices || [];
                                                if (invs.length === 0) return null;
                                                const invTotal = invs.reduce((sum, i) => sum + i.amount, 0);
                                                const matched = Math.abs(invTotal - Number(item.amount || 0)) < 0.01;
                                                return (
                                                    <p className="text-[11px] text-slate-400 mt-1 font-medium">
                                                        附 {invs.length} 张发票 ·{' '}
                                                        <span className={matched ? 'text-emerald-600' : 'text-amber-600'}>
                                                            {matched ? 'OCR识别金额一致' : `OCR识别合计 ¥${invTotal.toFixed(2)}`}
                                                        </span>
                                                    </p>
                                                );
                                            })()}
                                        </>
                                    ) : (
                                        <>
                                            <p className="text-sm font-bold text-slate-800">{item.title}</p>
                                            <p className="text-[12px] text-slate-500 mt-1 font-medium line-clamp-1">
                                                {item.entity || item.period}
                                            </p>
                                        </>
                                    )}
                                </div>
                                <ChevronRightIcon className="w-4 h-4 text-slate-300 flex-shrink-0" />
                            </div>
                        </div>
                    ))
                ) : (
                    <div className="bg-white rounded-2xl p-12 text-center shadow-sm border border-slate-50 mt-4">
                        <p className="text-sm text-slate-400 font-medium">暂无{activeMainTab}的审批记录</p>
                    </div>
                )}
            </main>
        </div>
    );
};
