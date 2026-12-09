import React, { useState } from 'react';
import { Header } from './Header';
import { CalendarIcon, PlusIcon, CheckIcon } from './icons';
import { ApprovalFlow } from './ApprovalFlow';

const EXPENSE_TYPES = ['差旅交通', '餐饮招待', '办公采购', '其他费用'];

export const ExpenseReimbursementPage = ({ onBack }: { onBack: () => void }) => {
    const [expenseType, setExpenseType] = useState('差旅交通');
    const [amount, setAmount] = useState('');
    const [date, setDate] = useState('2025-12-19');
    const [description, setDescription] = useState('');
    const [attachments, setAttachments] = useState<string[]>([]);
    const [submitted, setSubmitted] = useState(false);
    const [error, setError] = useState('');

    const handleAddAttachment = () => {
        const nextIndex = attachments.length + 1;
        setAttachments(prev => [...prev, `发票凭证_${nextIndex}.jpg`]);
    };

    const handleRemoveAttachment = (index: number) => {
        setAttachments(prev => prev.filter((_, i) => i !== index));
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
                        您的{expenseType}报销申请（¥{Number(amount).toFixed(2)}）已提交，正在等待部门审批。
                    </p>
                    <button
                        onClick={onBack}
                        className="w-full max-w-[260px] bg-emerald-500 text-white py-3.5 rounded-full font-bold text-base shadow-lg shadow-emerald-500/20 active:scale-95 transition-transform"
                    >
                        返回
                    </button>
                </div>
            </div>
        );
    }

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
                    <div className="flex items-center justify-between py-2.5 border-b border-slate-50">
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

                    {/* 发票/凭证上传 */}
                    <div className="space-y-2.5 pt-2">
                        <div className="flex items-center justify-between">
                            <label className="block text-slate-800 font-medium text-sm">
                                发票/凭证
                            </label>
                            <span className="text-xs text-slate-400">支持上传发票照片或消费截图</span>
                        </div>
                        <div className="flex flex-wrap gap-3">
                            {attachments.map((file, idx) => (
                                <div
                                    key={idx}
                                    className="w-20 h-20 bg-emerald-50/60 border border-emerald-200 rounded-lg flex flex-col items-center justify-center p-1.5 relative"
                                >
                                    <button
                                        type="button"
                                        onClick={() => handleRemoveAttachment(idx)}
                                        className="absolute -top-1.5 -right-1.5 w-5 h-5 bg-slate-700 text-white rounded-full text-xs flex items-center justify-center shadow"
                                    >
                                        ×
                                    </button>
                                    <span className="text-[10px] font-bold text-emerald-700 text-center break-all line-clamp-2">
                                        {file}
                                    </span>
                                </div>
                            ))}
                            <button
                                type="button"
                                onClick={handleAddAttachment}
                                className="w-20 h-20 border-2 border-dashed border-slate-200 rounded-lg flex flex-col items-center justify-center group cursor-pointer hover:border-emerald-500 hover:bg-emerald-50/30 transition-all"
                            >
                                <PlusIcon className="w-6 h-6 text-slate-300 group-hover:text-emerald-500" />
                                <span className="text-[10px] text-slate-400 group-hover:text-emerald-600 mt-1">添加凭证</span>
                            </button>
                        </div>
                    </div>
                </div>

                <ApprovalFlow secondStageTitle="财务审批" />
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
