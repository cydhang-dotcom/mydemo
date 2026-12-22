import React, { useState } from 'react';
import { Header } from './Header';
import { CalendarIcon, PlusIcon, CheckIcon } from './icons';
import { ApprovalFlow } from './ApprovalFlow';
import type { ApprovalItem, ParsedInvoice } from './types';

const EXPENSE_TYPES = ['差旅交通', '餐饮招待', '办公采购', '其他费用'];

const SAMPLE_INVOICE_PRESETS: Record<string, Omit<ParsedInvoice, 'id' | 'fileName'>[]> = {
    '差旅交通': [
        {
            invoiceType: '电子普通发票',
            issueDate: '2025-12-19',
            sellerName: '滴滴出行科技有限公司',
            buyerName: '上海云才网络技术有限公司',
            category: '*运输服务*客运服务费',
            amount: 68.00,
            buyerMatched: true,
        },
        {
            invoiceType: '铁路电子客票',
            issueDate: '2025-12-19',
            sellerName: '中国铁路上海局集团有限公司',
            buyerName: '上海云才网络技术有限公司',
            category: '铁路旅客运输服务（上海虹桥-杭州东）',
            amount: 146.00,
            buyerMatched: true,
        },
    ],
    '餐饮招待': [
        {
            invoiceType: '电子普通发票',
            issueDate: '2025-12-19',
            sellerName: '上海新荣记餐饮管理有限公司',
            buyerName: '上海云才网络技术有限公司',
            category: '*餐饮服务*餐费',
            amount: 428.00,
            buyerMatched: true,
        },
    ],
    '办公采购': [
        {
            invoiceType: '增值税专用发票',
            issueDate: '2025-12-19',
            sellerName: '上海京东世纪贸易有限公司',
            buyerName: '上海云才网络技术有限公司',
            category: '*办公用品*打印纸及文具耗材',
            amount: 299.00,
            buyerMatched: true,
        },
    ],
    '其他费用': [
        {
            invoiceType: '电子普通发票',
            issueDate: '2025-12-19',
            sellerName: '顺丰速运集团（上海）速运有限公司',
            buyerName: '上海云才网络技术有限公司',
            category: '*物流辅助服务*快递服务费',
            amount: 36.00,
            buyerMatched: true,
        },
    ],
};

interface ExpenseReimbursementPageProps {
    onBack: () => void;
    onSubmitApproval?: (item: ApprovalItem) => void;
    onViewApprovals?: () => void;
}

export const ExpenseReimbursementPage: React.FC<ExpenseReimbursementPageProps> = ({
    onBack,
    onSubmitApproval,
    onViewApprovals,
}) => {
    const [expenseType, setExpenseType] = useState('差旅交通');
    const [amount, setAmount] = useState('');
    const [date, setDate] = useState('2025-12-19');
    const [description, setDescription] = useState('');
    const [invoices, setInvoices] = useState<ParsedInvoice[]>([]);
    const [isParsing, setIsParsing] = useState(false);
    const [submitted, setSubmitted] = useState(false);
    const [error, setError] = useState('');

    const invoiceTotal = invoices.reduce((sum, inv) => sum + inv.amount, 0);

    const handleUploadAndParseInvoice = () => {
        if (isParsing) return;
        setIsParsing(true);
        setError('');

        setTimeout(() => {
            const presets = SAMPLE_INVOICE_PRESETS[expenseType] || SAMPLE_INVOICE_PRESETS['其他费用'];
            const preset = presets[invoices.length % presets.length];
            const nextIndex = invoices.length + 1;
            const parsed: ParsedInvoice = {
                ...preset,
                id: `inv-${Date.now()}-${nextIndex}`,
                fileName: `${preset.invoiceType}_${nextIndex}.jpg`,
                issueDate: date || preset.issueDate,
            };

            const nextInvoices = [...invoices, parsed];
            setInvoices(nextInvoices);

            // 自动汇总并填充报销金额，减少手动输入
            const newTotal = nextInvoices.reduce((sum, inv) => sum + inv.amount, 0);
            setAmount(newTotal.toFixed(2));
            if (!description.trim()) {
                setDescription(`${parsed.sellerName} - ${parsed.category}`);
            }
            setIsParsing(false);
        }, 350);
    };

    const handleRemoveInvoice = (id: string) => {
        const nextInvoices = invoices.filter(inv => inv.id !== id);
        setInvoices(nextInvoices);
        if (nextInvoices.length > 0) {
            const newTotal = nextInvoices.reduce((sum, inv) => sum + inv.amount, 0);
            setAmount(newTotal.toFixed(2));
        }
    };

    const handleSyncAmountFromInvoices = () => {
        if (invoices.length > 0) {
            setAmount(invoiceTotal.toFixed(2));
        }
    };

    const handleSubmit = () => {
        if (!amount || Number(amount) <= 0) {
            setError('请输入有效的报销金额');
            return;
        }
        if (!description.trim()) {
            setError('请填写费用说明');
            return;
        }
        setError('');

        const now = new Date();
        const pad = (n: number) => String(n).padStart(2, '0');
        const shortTime = `${pad(now.getMonth() + 1)}-${pad(now.getDate())} ${pad(now.getHours())}:${pad(now.getMinutes())}`;
        const fullTime = `${now.getFullYear()}-${shortTime}`;

        const newApproval: ApprovalItem = {
            id: `reimb-${Date.now()}`,
            category: '报销',
            type: '报销',
            title: '报销审批',
            status: '待处理',
            submitter: '杭志平',
            dept: '研发部',
            submitTime: shortTime,
            iconType: 'reimbursement',
            expenseType,
            amount: Number(amount).toFixed(2),
            date,
            description: description.trim(),
            attachments: invoices.map(inv => inv.fileName),
            invoices,
            bankAccount: {
                accountName: '杭志平',
                bankName: '招商银行',
                branchName: '招商银行上海陆家嘴支行',
                cardNumber: '6225 8801 5204 7789',
            },
            flow: [
                { id: 'f1', role: '发起', user: '杭志平', time: fullTime, status: 'completed' },
                { id: 'f2', role: '部门审批', users: '杭志平', status: 'pending' },
                { id: 'f3', role: '财务审批', users: '杭志平, 云才网络, 王振东, 傅小燕', status: 'waiting' },
                { id: 'f4', role: '出纳支付', users: '陆静, 杭志平', status: 'waiting' },
            ],
        };

        onSubmitApproval?.(newApproval);
        setSubmitted(true);
    };

    if (submitted) {
        return (
            <div className="w-full bg-white min-h-screen flex flex-col">
                <Header title="报销审批" onBack={onBack} />
                <div className="flex-grow flex flex-col items-center justify-center px-6 pb-16">
                    <div className="w-20 h-20 bg-emerald-50 rounded-full flex items-center justify-center text-emerald-500 mb-5 border border-emerald-100 shadow-sm">
                        <CheckIcon className="w-10 h-10" />
                    </div>
                    <h3 className="text-xl font-bold text-slate-800 mb-2">报销审批已发起</h3>
                    <p className="text-sm text-slate-500 text-center max-w-[260px] leading-relaxed mb-8">
                        您的{expenseType}报销申请（¥{Number(amount).toFixed(2)}
                        {invoices.length > 0 ? `，附 ${invoices.length} 张发票` : ''}
                        ）已提交，正在等待部门审批。
                    </p>
                    <div className="w-full max-w-[260px] space-y-3">
                        {onViewApprovals && (
                            <button
                                onClick={onViewApprovals}
                                className="w-full bg-emerald-500 text-white py-3.5 rounded-full font-bold text-base shadow-lg shadow-emerald-500/20 active:scale-95 transition-transform"
                            >
                                查看审批列表
                            </button>
                        )}
                        <button
                            onClick={onBack}
                            className={`w-full py-3.5 rounded-full font-bold text-base active:scale-95 transition-transform ${
                                onViewApprovals
                                    ? 'bg-slate-100 text-slate-700'
                                    : 'bg-emerald-500 text-white shadow-lg shadow-emerald-500/20'
                            }`}
                        >
                            返回
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    const amountDiffersFromInvoices = invoices.length > 0 && Math.abs(Number(amount || 0) - invoiceTotal) >= 0.01;

    return (
        <div className="w-full bg-white min-h-screen flex flex-col">
            <Header title="报销审批" onBack={onBack} />
            <main className="flex-grow overflow-y-auto p-4 space-y-6">
                {error && (
                    <div className="bg-red-50 text-red-600 text-xs font-medium px-3.5 py-2.5 rounded-lg border border-red-100">
                        {error}
                    </div>
                )}

                <div className="space-y-4">
                    {/* 报销类型 */}
                    <div className="py-2 border-b border-slate-50 space-y-3">
                        <span className="text-slate-800 font-medium block">
                            <span className="text-red-500 mr-1">*</span>报销类型
                        </span>
                        <div className="grid grid-cols-4 gap-2">
                            {EXPENSE_TYPES.map(type => (
                                <button
                                    key={type}
                                    type="button"
                                    onClick={() => setExpenseType(type)}
                                    className={`py-2 px-2 rounded-lg text-xs font-bold transition-all ${
                                        expenseType === type
                                            ? 'bg-emerald-500 text-white shadow-sm'
                                            : 'bg-slate-50 text-slate-600 hover:bg-slate-100'
                                    }`}
                                >
                                    {type}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* 报销金额 */}
                    <div className="py-2.5 border-b border-slate-50 space-y-1.5">
                        <div className="flex items-center justify-between">
                            <span className="text-slate-800 font-medium">
                                <span className="text-red-500 mr-1">*</span>报销金额
                            </span>
                            <div className="flex items-center">
                                <span className="text-slate-800 font-bold mr-1">¥</span>
                                <input
                                    type="number"
                                    inputMode="decimal"
                                    step="0.01"
                                    placeholder="0.00"
                                    value={amount}
                                    onChange={e => setAmount(e.target.value)}
                                    className="w-32 text-right font-bold text-slate-800 bg-transparent border-none p-0 focus:ring-0 focus:outline-none text-base placeholder:text-slate-300"
                                />
                                <span className="text-slate-400 text-sm ml-1.5">元</span>
                            </div>
                        </div>
                        {amountDiffersFromInvoices && (
                            <div className="flex items-center justify-between text-[11px] text-amber-600 bg-amber-50 px-2.5 py-1.5 rounded-lg">
                                <span>当前报销金额与发票合计（¥{invoiceTotal.toFixed(2)}）不一致</span>
                                <button
                                    type="button"
                                    onClick={handleSyncAmountFromInvoices}
                                    className="font-bold underline ml-2 whitespace-nowrap"
                                >
                                    同步票面金额
                                </button>
                            </div>
                        )}
                    </div>

                    {/* 发生日期 */}
                    <div className="flex items-center justify-between py-2.5 border-b border-slate-50">
                        <span className="text-slate-800 font-medium">
                            <span className="text-red-500 mr-1">*</span>发生日期
                        </span>
                        <label className="flex items-center text-slate-800 font-medium cursor-pointer">
                            <input
                                type="date"
                                value={date}
                                onChange={e => setDate(e.target.value)}
                                className="text-right bg-transparent border-none p-0 focus:ring-0 focus:outline-none text-sm text-slate-800 font-medium cursor-pointer"
                            />
                            <CalendarIcon className="w-5 h-5 ml-2 text-slate-400 pointer-events-none" />
                        </label>
                    </div>

                    {/* 费用说明（合并事由与明细） */}
                    <div className="space-y-3 pt-2">
                        <label className="block text-slate-800 font-medium">
                            <span className="text-red-500 mr-1">*</span>费用说明
                        </label>
                        <textarea
                            value={description}
                            onChange={e => setDescription(e.target.value)}
                            placeholder="请简述报销事由及费用明细（如：市内拜访客户打车费 68 元）..."
                            className="w-full min-h-[100px] bg-slate-50/70 border border-slate-100 rounded-lg p-3 text-sm text-slate-800 focus:outline-none focus:ring-1 focus:ring-emerald-500"
                        />
                    </div>

                    {/* 发票/凭证上传与解析 */}
                    <div className="space-y-3 pt-2">
                        <div className="flex items-center justify-between">
                            <label className="block text-slate-800 font-medium text-sm">
                                发票/凭证
                            </label>
                            {invoices.length > 0 && (
                                <span className="text-xs font-semibold text-emerald-600 tabular-nums">
                                    已识别合计 ¥{invoiceTotal.toFixed(2)}
                                </span>
                            )}
                        </div>

                        {invoices.length > 0 && (
                            <div className="space-y-2">
                                {invoices.map((inv) => (
                                    <div
                                        key={inv.id}
                                        className="bg-slate-50/80 border border-slate-100 rounded-xl px-3.5 py-2.5 flex items-center justify-between gap-3"
                                    >
                                        <div className="min-w-0">
                                            <div className="flex items-center gap-1.5">
                                                <span className="text-[11px] font-semibold text-slate-600 bg-white border border-slate-100 px-1.5 py-0.5 rounded">
                                                    {inv.invoiceType}
                                                </span>
                                                <span className="text-[11px] text-slate-400">
                                                    OCR识别 · {inv.issueDate}
                                                </span>
                                            </div>
                                            <p className="text-xs text-slate-600 truncate mt-1">
                                                {inv.sellerName} · {inv.category}
                                            </p>
                                        </div>
                                        <div className="flex items-center space-x-2.5 flex-shrink-0">
                                            <span className="text-sm font-bold text-slate-900 tabular-nums">
                                                ¥{inv.amount.toFixed(2)}
                                            </span>
                                            <button
                                                type="button"
                                                onClick={() => handleRemoveInvoice(inv.id)}
                                                className="w-5 h-5 bg-slate-200 hover:bg-slate-300 text-slate-600 rounded-full text-xs flex items-center justify-center"
                                            >
                                                ×
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}

                        <button
                            type="button"
                            onClick={handleUploadAndParseInvoice}
                            disabled={isParsing}
                            className="w-full py-3 border-2 border-dashed border-slate-200 rounded-xl flex items-center justify-center space-x-2 group cursor-pointer hover:border-emerald-500 hover:bg-emerald-50/30 transition-all disabled:opacity-60"
                        >
                            <PlusIcon className="w-5 h-5 text-slate-400 group-hover:text-emerald-500" />
                            <span className="text-xs font-semibold text-slate-500 group-hover:text-emerald-600">
                                {isParsing ? '正在识别发票...' : '上传发票（自动识别金额与信息）'}
                            </span>
                        </button>
                    </div>
                </div>

                <ApprovalFlow
                    customSteps={[
                        {
                            title: '部门审批',
                            approvers: '杭志平',
                        },
                        {
                            title: '财务审批',
                            approvers: '杭志平, 云才网络, 王振东, 傅小燕',
                        },
                        {
                            title: '出纳支付',
                            approvers: '陆静, 杭志平',
                            hint: '财务审批通过后由出纳核对并转账至您的默认工资卡',
                        },
                    ]}
                />
            </main>
            <footer className="p-4 border-t border-slate-100 bg-white">
                <button
                    type="button"
                    onClick={handleSubmit}
                    className="w-full bg-emerald-500 text-white py-3.5 rounded-full font-bold text-lg shadow-lg shadow-emerald-500/20 active:scale-95 transition-transform"
                >
                    提交审批
                </button>
            </footer>
        </div>
    );
};
