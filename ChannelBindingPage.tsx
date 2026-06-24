import React, { useState } from 'react';
import { Header } from './Header';
import { PhoneIcon } from './icons';

export const ChannelBindingPage = ({ onBack }: { onBack: () => void }) => {
    const [isBound, setIsBound] = useState(false);
    const boundPhone = "138 **** 8888";

    return (
        <div className="w-full h-full flex flex-col bg-slate-50">
            <Header title="班步渠道绑定" onBack={onBack} />
            <div className="flex-grow flex flex-col items-center pt-8 px-5">
                {isBound ? (
                    <div className="w-full flex flex-col items-center mt-6">
                         <div className="w-20 h-20 bg-emerald-50 rounded-full flex items-center justify-center text-emerald-500 mb-4 shadow-sm border border-emerald-100">
                             <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                             </svg>
                         </div>
                         
                         <h3 className="text-xl font-bold text-slate-800 tracking-tight mb-8">已成功绑定</h3>
                         
                         <div className="bg-white rounded-2xl w-full p-6 shadow-sm border border-slate-100 space-y-6 relative overflow-hidden">
                             {/* Decorative top border */}
                             <div className="absolute top-0 left-0 w-full h-1 bg-[#5fc38f]"></div>
                             
                             <div className="flex flex-col items-center justify-center space-y-1.5 pb-6 border-b border-slate-50">
                                 <span className="text-xs font-medium text-slate-400 uppercase tracking-wider">当前绑定手机号</span>
                                 <span className="text-2xl font-bold text-slate-700 tracking-wider font-mono">{boundPhone}</span>
                             </div>

                             <div className="space-y-2.5">
                                 <div className="flex items-center space-x-2">
                                    <svg className="w-4 h-4 text-[#5fc38f]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                    </svg>
                                    <h4 className="text-sm font-semibold text-slate-700">温馨提示</h4>
                                 </div>
                                 <div className="bg-slate-50 rounded-xl p-4 text-sm text-slate-600 leading-relaxed text-justify">
                                     后续客户提交注册申请时，微信公众号会给您发送消息通知。如需查看客户的具体资料，可前往分销商平台查看。
                                 </div>
                             </div>
                         </div>

                         <div className="w-full mt-10">
                             <button 
                                onClick={() => setIsBound(false)}
                                className="w-full flex items-center justify-center space-x-2 bg-white text-slate-500 border border-slate-200 hover:bg-slate-50 hover:text-red-500 hover:border-red-200 rounded-xl py-3.5 font-bold active:scale-[0.98] transition-all"
                            >
                                 <span>解除绑定</span>
                             </button>
                         </div>
                    </div>
                ) : (
                    <div className="w-full flex flex-col items-center mt-12 space-y-6">
                         {/* Icon container */}
                         <div className="w-20 h-20 bg-emerald-50 rounded-2xl flex items-center justify-center text-[#5fc38f] mb-2 shadow-sm border border-emerald-100/50">
                             <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 8h2a2 2 0 012 2v6a2 2 0 01-2 2h-2v4l-4-4H9a1.994 1.994 0 01-1.414-.586m0 0L11 14h4a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2v4l.586-.586z" />
                             </svg>
                         </div>
                         
                         <div className="text-center space-y-3 pb-8">
                             <h3 className="text-xl font-bold text-slate-800 tracking-tight">微信渠道绑定</h3>
                             <p className="text-sm text-slate-500 max-w-[280px] mx-auto leading-relaxed">
                                 绑定手机号后，当客户提交注册申请时，您将通过微信公众号第一时间收到消息通知。
                             </p>
                         </div>

                         <button 
                            onClick={() => setIsBound(true)}
                            className="w-full max-w-[300px] flex items-center justify-center space-x-2 bg-[#5fc38f] text-white rounded-xl py-3.5 font-bold shadow-md shadow-emerald-500/20 active:scale-[0.98] transition-all"
                        >
                             <PhoneIcon className="w-5 h-5" />
                             <span>点击登陆绑定手机号</span>
                         </button>
                    </div>
                )}
            </div>
        </div>
    );
};
