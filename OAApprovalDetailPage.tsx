import React, { useState } from 'react';
import {
    BackIcon, MoreIcon, MinusIcon, BullseyeIcon,
    ChevronRightIcon, BriefcaseIcon, PillIcon, UmbrellaIcon,
    ReceiptTaxIcon, CheckIcon, UserCircleIcon, ImageIcon, WalletIcon
} from './icons';
import type { ApprovalItem, BankAccountInfo, ParsedInvoice } from './types';

interface OAApprovalDetailPageProps {
    onBack: () => void;
    approval?: ApprovalItem;
    onAction: (id: string, action: 'approve' | 'reject') => void;
}

const CashierBankCardSection: React.FC<{
    bankAccount: BankAccountInfo;
    amount: string;
    isPaid: boolean;
}> = ({ bankAccount, amount, isPaid }) => {
    const [copiedKey, setCopiedKey] = useState<string | null>(null);

    const copyText = (text: string, key: string) => {
        if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(text).catch(() => {});
        }
        setCopiedKey(key);
        setTimeout(() => {
            setCopiedKey(prev => (prev === key ? null : prev));
        }, 1800);
    };

    const handleCopyAll = () => {
        const summary = [
            `收款户名：${bankAccount.accountName}`,
            `开户银行：${bankAccount.bankName}`,
            `开户支行：${bankAccount.branchName}`,
            `银行卡号：${bankAccount.cardNumber.replace(/\s+/g, '')}`,
            `转账金额：${amount}元`,
        ].join('\n');
        copyText(summary, 'all');
    };

    return (
        <section className="bg-white p-6 shadow-sm space-y-4">
            <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                    <div className="w-7 h-7 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center">
                        <WalletIcon className="w-4 h-4" />
                    </div>
                    <h3 className="text-base font-bold text-slate-900">出纳转账 · 收款银行卡</h3>
                </div>
                <span className={`text-[11px] font-bold px-2.5 py-1 rounded-full ${
                    isPaid
                        ? 'bg-emerald-50 text-emerald-600'
                        : 'bg-indigo-50 text-indigo-600'
                }`}>
                    {isPaid ? '已完成转账' : '员工默认工资卡'}
                </span>
            </div>

            {/* 银行卡视觉卡片 */}
            <div className="rounded-2xl bg-gradient-to-br from-slate-800 to-slate-900 text-white p-5 shadow-sm space-y-4">
                <div className="flex items-start justify-between">
                    <div>
                        <p className="text-xs text-slate-300 font-medium">{bankAccount.bankName}</p>
                        <p className="text-[11px] text-slate-400 mt-0.5">{bankAccount.branchName}</p>
                    </div>
                    <div className="text-right">
                        <p className="text-[10px] text-slate-400">本次应付金额</p>
                        <p className="text-xl font-bold text-emerald-400 tabular-nums leading-tight mt-0.5">
                            ¥{amount}
                        </p>
                    </div>
                </div>

                <div className="pt-1">
                    <p className="text-[10px] text-slate-400 mb-1">银行卡号</p>
                    <div className="flex items-center justify-between gap-2">
                        <p className="text-lg font-mono font-bold tracking-wider text-white">
                            {bankAccount.cardNumber}
                        </p>
                        <button
                            type="button"
                            onClick={() => copyText(bankAccount.cardNumber.replace(/\s+/g, ''), 'card')}
                            className="text-[11px] font-semibold px-2.5 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors whitespace-nowrap"
                        >
                            {copiedKey === 'card' ? '已复制' : '复制卡号'}
                        </button>
                    </div>
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-white/10 text-xs">
                    <div>
                        <span className="text-slate-400 mr-2">收款户名</span>
                        <span className="font-bold text-white">{bankAccount.accountName}</span>
                    </div>
                    <button
                        type="button"
                        onClick={() => copyText(amount, 'amount')}
                        className="text-[11px] font-semibold text-emerald-300 hover:text-emerald-200"
                    >
                        {copiedKey === 'amount' ? '金额已复制' : '复制金额'}
                    </button>
                </div>
            </div>

            {/* 一键复制完整转账信息 */}
            <button
                type="button"
                onClick={handleCopyAll}
                className="w-full py-2.5 rounded-xl border border-indigo-200 bg-indigo-50/50 text-indigo-700 font-bold text-xs active:scale-[0.99] transition-all"
            >
                {copiedKey === 'all' ? '✓ 已复制户名、卡号、开户行及转账金额' : '一键复制全部转账信息（便于网银打款）'}
            </button>
        </section>
    );
};

const InvoiceVerificationSection: React.FC<{
    claimedAmount: number;
    invoices: ParsedInvoice[];
}> = ({ claimedAmount, invoices }) => {
    const [previewInvoice, setPreviewInvoice] = useState<ParsedInvoice | null>(null);
    const invoiceTotal = invoices.reduce((sum, inv) => sum + inv.amount, 0);
    const diff = Number((claimedAmount - invoiceTotal).toFixed(2));
    const isAmountMatched = Math.abs(diff) < 0.01 && invoices.length > 0;

    return (
        <section className="bg-white p-6 shadow-sm space-y-3.5">
            <div className="flex items-center justify-between">
                <h3 className="text-base font-bold text-slate-900">
                    发票凭证 <span className="text-sm font-medium text-slate-400">({invoices.length}张)</span>
                </h3>
                {invoices.length > 0 && (
                    <div className="flex items-center space-x-2 text-xs">
                        <span className="text-slate-500 tabular-nums">
                            识别合计 <strong className="text-slate-800">¥{invoiceTotal.toFixed(2)}</strong>
                        </span>
                        <span className={`font-semibold px-2 py-0.5 rounded ${
                            isAmountMatched
                                ? 'bg-emerald-50 text-emerald-600'
                                : 'bg-amber-50 text-amber-600'
                        }`}>
                            {isAmountMatched ? '与申请一致' : (diff > 0 ? `少票¥${diff.toFixed(2)}` : `超票¥${Math.abs(diff).toFixed(2)}`)}
                        </span>
                    </div>
                )}
            </div>

            {invoices.length === 0 ? (
                <p className="text-xs text-slate-400 bg-slate-50 rounded-xl px-3.5 py-3">
                    申请人未上传发票凭证
                </p>
            ) : (
                <>
                    <p className="text-[11px] text-slate-400">
                        以下摘要由 OCR 自动提取，审批时可点击原图核对
                    </p>
                    <div className="space-y-2.5">
                        {invoices.map((inv) => (
                            <div
                                key={inv.id}
                                className="rounded-xl bg-slate-50/70 border border-slate-100 px-3.5 py-3 space-y-1.5"
                            >
                                <div className="flex items-center justify-between gap-2">
                                    <div className="flex items-center space-x-2 min-w-0">
                                        <span className="text-[11px] font-semibold text-slate-600 bg-white border border-slate-100 px-2 py-0.5 rounded">
                                            {inv.invoiceType}
                                        </span>
                                        <span className="text-[11px] text-slate-400">
                                            {inv.issueDate}
                                        </span>
                                    </div>
                                    <span className="text-sm font-bold text-slate-900 tabular-nums flex-shrink-0">
                                        ¥{inv.amount.toFixed(2)}
                                    </span>
                                </div>

                                <p className="text-xs text-slate-800 font-medium truncate">
                                    {inv.sellerName}
                                </p>
                                <p className="text-[11px] text-slate-500 truncate">
                                    项目：{inv.category}
                                </p>

                                <div className="flex items-center justify-between pt-1.5 border-t border-slate-100/80 text-[11px]">
                                    <span className={`truncate pr-2 ${inv.buyerMatched ? 'text-slate-400' : 'text-amber-600 font-medium'}`}>
                                        抬头：{inv.buyerName}{!inv.buyerMatched ? '（不符）' : ''}
                                    </span>
                                    <button
                                        type="button"
                                        onClick={() => setPreviewInvoice(inv)}
                                        className="inline-flex items-center text-emerald-600 font-semibold flex-shrink-0 hover:text-emerald-700"
                                    >
                                        <ImageIcon className="w-3.5 h-3.5 mr-1" />
                                        <span>查看原图</span>
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </>
            )}

            {previewInvoice && (
                <div
                    onClick={() => setPreviewInvoice(null)}
                    className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-5"
                >
                    <div
                        onClick={e => e.stopPropagation()}
                        className="bg-white rounded-2xl w-full max-w-sm overflow-hidden shadow-xl"
                    >
                        <div className="px-4 py-3 border-b border-slate-100 flex items-center justify-between">
                            <span className="text-sm font-bold text-slate-800 truncate pr-2">
                                {previewInvoice.fileName}
                            </span>
                            <button
                                type="button"
                                onClick={() => setPreviewInvoice(null)}
                                className="text-slate-400 hover:text-slate-600 text-lg leading-none px-1"
                            >
                                ×
                            </button>
                        </div>
                        <div className="p-5 bg-slate-50">
                            <div className="bg-white border border-amber-200/80 rounded-xl p-4 space-y-3 shadow-sm">
                                <div className="text-center border-b border-dashed border-slate-200 pb-2.5">
                                    <p className="text-sm font-bold text-amber-700">{previewInvoice.invoiceType}</p>
                                    <p className="text-[11px] text-slate-400 mt-0.5">开票日期：{previewInvoice.issueDate}</p>
                                </div>
                                <div className="space-y-1.5 text-xs">
                                    <p><span className="text-slate-400">购买方：</span><span className="text-slate-800 font-medium">{previewInvoice.buyerName}</span></p>
                                    <p><span className="text-slate-400">销售方：</span><span className="text-slate-800 font-medium">{previewInvoice.sellerName}</span></p>
                                    <p><span className="text-slate-400">项目名称：</span><span className="text-slate-800">{previewInvoice.category}</span></p>
                                </div>
                                <div className="pt-2.5 border-t border-dashed border-slate-200 flex items-center justify-between">
                                    <span className="text-xs text-slate-500">价税合计</span>
                                    <span className="text-base font-bold text-slate-900 tabular-nums">
                                        ¥{previewInvoice.amount.toFixed(2)}
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </section>
    );
};

export const OAApprovalDetailPage: React.FC<OAApprovalDetailPageProps> = ({ onBack, approval, onAction }) => {
    if (!approval) {
        return (
            <div className="w-full h-screen bg-slate-50 flex flex-col">
                <header className="bg-white px-4 pt-6 pb-4">
                    <button onClick={onBack} className="p-1 -ml-1">
                        <BackIcon className="w-6 h-6 text-slate-800" />
                    </button>
                </header>
                <div className="flex-grow flex items-center justify-center text-slate-400 text-sm">
                    未找到审批详情
                </div>
            </div>
        );
    }

    const isReimbursement = approval.category === '报销';
    const currentPendingStep = approval.flow.find(s => s.status === 'pending');
    const isCashierStep = isReimbursement && currentPendingStep?.role === '出纳支付';
    const isCashierPaid = isReimbursement && approval.flow.some(s => s.role === '出纳支付' && s.status === 'completed');
    const showBankCard = (isCashierStep || isCashierPaid) && !!approval.bankAccount;

    const renderTypeIcon = () => {
        switch (approval.iconType) {
            case 'reimbursement':
                return (
                    <div className="w-10 h-10 bg-amber-500 rounded-full flex items-center justify-center text-white">
                        <ReceiptTaxIcon className="w-6 h-6" />
                    </div>
                );
            case 'pill':
                return (
                    <div className="w-10 h-10 bg-orange-500 rounded-full flex items-center justify-center text-white">
                        <PillIcon className="w-6 h-6" />
                    </div>
                );
            case 'umbrella':
                return (
                    <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center text-white">
                        <UmbrellaIcon className="w-6 h-6" />
                    </div>
                );
            default:
                return (
                    <div className="w-10 h-10 bg-[#5fc38f] rounded-full flex items-center justify-center text-white">
                        <BriefcaseIcon className="w-6 h-6" />
                    </div>
                );
        }
    };

    const handleDecision = (action: 'approve' | 'reject') => {
        onAction(approval.id, action);
        onBack();
    };

    return (
        <div className="w-full h-screen bg-slate-50 flex flex-col font-sans">
            <header className="bg-white px-4 pt-6 pb-4 flex-shrink-0">
                <div className="grid grid-cols-3 items-center h-10 mb-6">
                    <button onClick={onBack} className="justify-self-start p-1 -ml-1">
                        <BackIcon className="w-6 h-6 text-slate-800" />
                    </button>
                    <h1 className="justify-self-center text-lg font-bold text-slate-800">
                        {isCashierStep ? '出纳支付' : '审批详情'}
                    </h1>
                    <div className="justify-self-end flex items-center space-x-2 border border-slate-200 rounded-full px-2 py-1">
                        <MoreIcon className="w-4 h-4 text-slate-800" />
                        <div className="w-4 h-4 text-slate-300 flex items-center justify-center"><MinusIcon className="w-3 h-3" /></div>
                        <BullseyeIcon className="w-4 h-4 text-slate-800" />
                    </div>
                </div>

                <div className="flex items-center justify-center px-4 mb-4">
                    <div className="flex flex-col items-center">
                        <div className="w-14 h-14 bg-[#7dbce3] rounded-full flex items-center justify-center text-white font-semibold text-lg border-4 border-white shadow-sm mb-2">
                            {approval.submitter.slice(-2)}
                        </div>
                        <p className="text-sm font-bold text-slate-800">{approval.submitter}</p>
                        <p className="text-[11px] text-slate-400 font-semibold">{approval.dept}</p>
                    </div>

                    <div className="flex-grow mx-4 relative">
                        <div className="h-px bg-slate-100 w-full"></div>
                    </div>

                    <div className="flex flex-col items-center">
                        <div className={`w-14 h-14 bg-white rounded-full flex items-center justify-center border-4 shadow-sm mb-2 ${
                            isReimbursement ? 'border-amber-50' : 'border-[#effbf6]'
                        }`}>
                            {renderTypeIcon()}
                        </div>
                        <p className="text-sm font-bold text-slate-800">
                            {isReimbursement ? approval.title : approval.type}
                        </p>
                        <p className={`text-[11px] font-bold ${isReimbursement ? 'text-amber-600 tabular-nums' : 'text-slate-400 font-semibold'}`}>
                            {isReimbursement ? `¥${approval.amount}` : (approval.duration || '1天')}
                        </p>
                    </div>
                </div>
            </header>

            <main className="flex-grow overflow-y-auto pt-4 space-y-4 pb-32">
                {showBankCard && approval.bankAccount && (
                    <CashierBankCardSection
                        bankAccount={approval.bankAccount}
                        amount={approval.amount || '0.00'}
                        isPaid={isCashierPaid}
                    />
                )}

                <section className="bg-white p-6 shadow-sm border-b border-slate-50">
                    <h3 className="text-base font-bold text-slate-900 mb-6">
                        {isReimbursement ? '报销信息' : '申请信息'}
                    </h3>

                    {isReimbursement ? (
                        <div className="space-y-4">
                            <div className="flex items-center justify-between">
                                <p className="text-sm text-slate-400 font-semibold">报销类型</p>
                                <span className="text-sm font-bold bg-amber-50 text-amber-700 px-3 py-1 rounded-lg">
                                    {approval.expenseType}
                                </span>
                            </div>
                            <div className="flex items-center justify-between">
                                <p className="text-sm text-slate-400 font-semibold">报销金额</p>
                                <p className="text-lg font-bold text-slate-900 tabular-nums">
                                    ¥{approval.amount} <span className="text-xs font-medium text-slate-400">元</span>
                                </p>
                            </div>
                            <div className="flex items-center justify-between">
                                <p className="text-sm text-slate-400 font-semibold">发生日期</p>
                                <p className="text-sm font-bold text-slate-800">{approval.date}</p>
                            </div>
                            <div className="space-y-1.5 pt-2 border-t border-slate-50">
                                <p className="text-sm text-slate-400 font-semibold">费用说明</p>
                                <p className="text-sm font-bold text-slate-800 leading-relaxed">
                                    {approval.description}
                                </p>
                            </div>
                        </div>
                    ) : (
                        <div className="space-y-5">
                            <div className="space-y-1">
                                <p className="text-sm text-slate-400 font-semibold">{approval.type}时间</p>
                                <p className="text-base font-bold text-slate-800">{approval.period}</p>
                            </div>
                            {approval.entity && (
                                <div className="space-y-1">
                                    <p className="text-sm text-slate-400 font-semibold">
                                        {approval.type === '公出' ? '单位' : '事由'}
                                    </p>
                                    <p className="text-base font-bold text-slate-800 leading-relaxed">{approval.entity}</p>
                                </div>
                            )}
                        </div>
                    )}
                </section>

                {isReimbursement && (
                    <InvoiceVerificationSection
                        claimedAmount={Number(approval.amount || 0)}
                        invoices={approval.invoices || []}
                    />
                )}

                {!isReimbursement && (
                    <section className="bg-white py-4 px-6 flex justify-between items-center shadow-sm">
                        <span className="text-base font-bold text-slate-600">查看考勤信息</span>
                        <ChevronRightIcon className="text-slate-300 w-5 h-5" />
                    </section>
                )}

                <section className="bg-white p-6 shadow-sm">
                    <h3 className="text-base font-bold text-slate-900 mb-8">审批流程</h3>

                    <div className="relative pl-2">
                        <div className="absolute left-[13px] top-4 bottom-4 w-px bg-slate-100"></div>

                        <div className="space-y-8">
                            {approval.flow.map((step) => {
                                const isCompleted = step.status === 'completed';
                                const isRejected = step.status === 'rejected';
                                const isCurrentPending = step.status === 'pending';
                                const isCashierRole = step.role === '出纳支付';
                                const labelPrefix = step.role === '发起'
                                    ? '发起人：'
                                    : isCashierRole
                                        ? (isCompleted ? '支付出纳：' : '经办出纳：')
                                        : (isCompleted || isRejected ? '审批人：' : '可审批人：');

                                return (
                                    <div key={step.id} className="relative flex items-start pl-8">
                                        <div className="absolute left-0 top-0.5">
                                            {isCompleted ? (
                                                <div className="w-7 h-7 bg-white rounded-full flex items-center justify-center">
                                                    <div className="w-6 h-6 bg-[#5fc38f] rounded-full flex items-center justify-center text-white border-4 border-[#effbf6]">
                                                        <CheckIcon className="w-3 h-3" />
                                                    </div>
                                                </div>
                                            ) : isRejected ? (
                                                <div className="w-7 h-7 bg-white rounded-full flex items-center justify-center">
                                                    <div className="w-6 h-6 bg-red-500 rounded-full flex items-center justify-center text-white border-4 border-red-50 text-xs font-bold">
                                                        ×
                                                    </div>
                                                </div>
                                            ) : isCurrentPending ? (
                                                <div className="w-7 h-7 bg-white rounded-full flex items-center justify-center">
                                                    <div className={`w-6 h-6 rounded-full flex items-center justify-center border-4 ${
                                                        isCashierRole
                                                            ? 'bg-indigo-500 border-indigo-50 text-white'
                                                            : 'bg-amber-400 border-amber-50 text-white'
                                                    }`}>
                                                        <div className="w-2 h-2 rounded-full bg-white"></div>
                                                    </div>
                                                </div>
                                            ) : (
                                                <div className="w-7 h-7 bg-white rounded-full flex items-center justify-center">
                                                    <div className="w-6 h-6 border-2 border-slate-200 rounded-full flex items-center justify-center bg-white">
                                                        <UserCircleIcon className="w-4 h-4 text-slate-300" />
                                                    </div>
                                                </div>
                                            )}
                                        </div>

                                        <div className="flex-grow">
                                            <div className="flex items-center justify-between mb-3">
                                                <h4 className={`text-sm font-bold ${
                                                    isCompleted
                                                        ? 'text-[#5fc38f]'
                                                        : isRejected
                                                            ? 'text-red-500'
                                                            : isCurrentPending
                                                                ? (isCashierRole ? 'text-indigo-600' : 'text-amber-600')
                                                                : 'text-slate-400'
                                                }`}>
                                                    {step.role}
                                                </h4>
                                                {isRejected && (
                                                    <span className="text-[11px] font-bold text-red-500">已驳回</span>
                                                )}
                                                {isCurrentPending && (
                                                    <span className={`text-[11px] font-bold ${isCashierRole ? 'text-indigo-600' : 'text-amber-600'}`}>
                                                        {isCashierRole ? '待转账支付' : '当前节点'}
                                                    </span>
                                                )}
                                                {isCompleted && isCashierRole && (
                                                    <span className="text-[11px] font-bold text-[#5fc38f]">已转账</span>
                                                )}
                                            </div>

                                            <div className={`rounded-xl p-4 ${
                                                isCompleted
                                                    ? 'bg-[#effbf6]'
                                                    : isRejected
                                                        ? 'bg-red-50/70'
                                                        : isCurrentPending && isCashierRole
                                                            ? 'bg-indigo-50/60 border border-indigo-100'
                                                            : 'bg-slate-50'
                                            }`}>
                                                <div className="flex justify-between items-start">
                                                    <p className="text-sm text-slate-800 font-semibold leading-relaxed">
                                                        <span className="text-slate-400 font-medium">{labelPrefix}</span>
                                                        {step.user || step.users}
                                                    </p>
                                                    {step.time && (
                                                        <span className="text-[11px] text-slate-400 font-bold ml-2 whitespace-nowrap">
                                                            {step.time}
                                                        </span>
                                                    )}
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </section>
            </main>

            {approval.status === '待处理' ? (
                isCashierStep ? (
                    <footer className="fixed bottom-0 left-0 right-0 bg-white/95 backdrop-blur-md border-t border-slate-100 p-4 flex space-x-4 z-40 max-w-md mx-auto">
                        <button
                            onClick={() => handleDecision('reject')}
                            className="flex-1 py-3.5 rounded-full font-bold text-base text-[#f44336] border border-[#f44336] active:bg-red-50 transition-colors"
                        >
                            退回
                        </button>
                        <button
                            onClick={() => handleDecision('approve')}
                            className="flex-grow-[2] py-3.5 rounded-full font-bold text-base text-white bg-indigo-600 shadow-lg shadow-indigo-600/20 active:scale-95 transition-all"
                        >
                            确认已完成转账
                        </button>
                    </footer>
                ) : (
                    <footer className="fixed bottom-0 left-0 right-0 bg-white/90 backdrop-blur-md border-t border-slate-100 p-4 flex space-x-4 z-40 max-w-md mx-auto">
                        <button
                            onClick={() => handleDecision('reject')}
                            className="flex-1 py-3.5 rounded-full font-bold text-lg text-[#f44336] border border-[#f44336] active:bg-red-50 transition-colors"
                        >
                            驳回
                        </button>
                        <button
                            onClick={() => handleDecision('approve')}
                            className="flex-grow-[2] py-3.5 rounded-full font-bold text-lg text-white bg-[#5fc38f] shadow-lg shadow-[#5fc38f]/20 active:scale-95 transition-all"
                        >
                            同意
                        </button>
                    </footer>
                )
            ) : (
                <footer className="fixed bottom-0 left-0 right-0 bg-white/95 backdrop-blur-md border-t border-slate-100 p-4 z-40 max-w-md mx-auto">
                    <div className={`w-full py-3 rounded-full text-center font-bold text-base ${
                        approval.status === '已支付' || approval.status === '已同意'
                            ? 'bg-emerald-50 text-emerald-600'
                            : 'bg-red-50 text-red-500'
                    }`}>
                        {approval.status === '已支付' ? '出纳已完成转账支付' : `该审批${approval.status}`}
                    </div>
                </footer>
            )}
        </div>
    );
};
