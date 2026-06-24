
import React from 'react';
import { 
    WalletIcon, ReceiptTaxIcon, ShieldCheckIcon, DocumentTextIcon, CalendarIcon, CogIcon,
    UserCircleIcon, TicketIcon, FolderIcon, ShareIcon, BuildingOfficeIcon,
    ChevronRightIcon,
    ChevronDownIcon 
} from './icons';
import { servicesData } from './mockdata';
import type { Service } from './types';

// FIX: Define props with an interface and use React.FC to correctly type the component,
// which resolves issues with special props like 'key'.
interface ProfileCardProps {
    navigateTo: (page: string, params?: any) => void;
}

const ProfileCard: React.FC<ProfileCardProps> = ({ navigateTo }) => (
    <div 
        onClick={() => navigateTo('employee-info')}
        className="mx-4 mt-4 mb-6 bg-white rounded-2xl p-6 shadow-sm border border-slate-50 flex items-center justify-between group cursor-pointer active:scale-[0.98] transition-all"
    >
        <div className="flex items-center space-x-4">
            <div className="relative">
                <div className="w-16 h-16 bg-emerald-50 rounded-full flex items-center justify-center text-emerald-500 border border-emerald-100 shadow-sm overflow-hidden">
                    <UserCircleIcon className="w-12 h-12" />
                </div>
                <div className="absolute -bottom-1 -right-1 bg-[#5fc38f] p-1.5 rounded-full border-2 border-white shadow-sm">
                    <BuildingOfficeIcon className="w-3 h-3 text-white" />
                </div>
            </div>

            <div className="flex flex-col">
                <div className="flex items-center">
                    <h2 className="font-bold text-xl text-slate-900 leading-none">杭志平</h2>
                    <span className="ml-2 bg-slate-100 text-slate-500 text-[11px] px-1.5 py-0.5 rounded font-semibold">研发总监</span>
                </div>
                
                <div 
                    className="flex items-center mt-2 group/company"
                    onClick={(e) => { e.stopPropagation(); alert('切换公司'); }}
                >
                    <span className="text-xs text-slate-400 font-medium group-hover/company:text-[#5fc38f] transition-colors truncate max-w-[180px]">
                        上海云才网络技术有限公司
                    </span>
                    <ChevronDownIcon className="w-3.5 h-3.5 ml-1 text-slate-300 group-hover/company:text-[#5fc38f]" />
                </div>
            </div>
        </div>

        <div className="w-8 h-8 flex items-center justify-center text-slate-300 group-hover:text-slate-500 transition-colors">
            <ChevronRightIcon className="w-6 h-6" />
        </div>
    </div>
);

// FIX: Define props with an interface and use React.FC to correctly type the component,
// which resolves issues with special props like 'key'.
interface ServiceItemProps {
    service: Service;
    onClick: () => void;
}

const ServiceItem: React.FC<ServiceItemProps> = ({ service, onClick }) => {
    const isCompleted = service.status === '完成';
    const isAbnormal = service.status === '未处理';
    
    // Determine time text (mocking time based on status for visual fidelity to screenshot)
    const timeText = isCompleted ? '1 天前' : '3 年前';
    const title = service.type === '其他' ? '个人服务' : `${service.type} ${service.target}`;

    return (
        <div 
            onClick={onClick} 
            className="flex items-start justify-between py-4 group cursor-pointer active:bg-slate-50/50 transition-colors"
        >
            <div className="flex items-start">
                {/* Status Dot */}
                <div className={`w-2 h-2 rounded-full mt-2 mr-4 flex-shrink-0 ${
                    isCompleted ? 'bg-slate-300' : 'bg-orange-400'
                }`}></div>
                
                <div className="flex flex-col">
                    <h4 className="text-[15px] font-bold text-slate-800 leading-tight group-hover:text-[#5fc38f] transition-colors">
                        {title}
                    </h4>
                    <p className="text-[12px] text-slate-400 mt-1 font-medium">
                        新增任务 {timeText}
                    </p>
                    
                    {/* Specific Tags for 'Add Staff' type as seen in the screenshot */}
                    {service.type === '增员' && (
                        <div className="flex flex-wrap gap-2 mt-2">
                            {['社保', '公积金', '工资', '个税'].map(tag => (
                                <span key={tag} className="text-[10px] text-slate-400 font-bold px-1.5 py-0.5 bg-slate-50 rounded border border-slate-100/50">
                                    {tag}
                                </span>
                            ))}
                        </div>
                    )}
                </div>
            </div>
            <ChevronRightIcon className="w-5 h-5 text-slate-200 mt-0.5 group-hover:text-slate-400 transition-colors" />
        </div>
    );
};

// FIX: Define props with an interface and use React.FC to correctly type the component,
// which resolves issues with special props like 'key'.
interface MenuListItemProps {
    icon: React.ReactNode;
    label: string;
    onClick: () => void;
    isLast?: boolean;
}

const MenuListItem: React.FC<MenuListItemProps> = ({ icon, label, onClick, isLast }) => (
    <div 
        onClick={onClick} 
        className={`flex items-center justify-between p-5 hover:bg-slate-50 cursor-pointer active:bg-slate-100 transition-colors ${!isLast ? 'border-b border-slate-50' : ''}`}
    >
        <div className="flex items-center space-x-4">
            <div className="text-slate-600">
                {React.cloneElement(icon as React.ReactElement, { className: 'w-6 h-6 stroke-[1.5]' })}
            </div>
            <span className="text-base font-bold text-slate-700">{label}</span>
        </div>
        <ChevronRightIcon className="text-slate-200 w-5 h-5" />
    </div>
);

export const HomePage = ({ navigateTo }: { navigateTo: (page: string, params?: any) => void; }) => {
    const mainActions = [
        { name: '工资单', icon: <WalletIcon />, action: () => navigateTo('payslip') },
        { name: '个税', icon: <ReceiptTaxIcon />, action: () => navigateTo('tax') },
        { name: '五险一金', icon: <ShieldCheckIcon />, action: () => navigateTo('insurance') },
        { name: '合同协议', icon: <DocumentTextIcon />, action: () => navigateTo('contracts') },
        { name: '考勤汇总', icon: <CalendarIcon />, action: () => navigateTo('attendance') },
    ];
    
    // Sort services to show pending/incomplete ones first for 'Todo' feel
    const sortedServices = [...servicesData].sort((a, b) => {
        if (a.status === '完成' && b.status !== '完成') return 1;
        if (a.status !== '完成' && b.status === '完成') return -1;
        return 0;
    }).slice(0, 3);

    const inProgressCount = servicesData.filter(s => s.status === '处理中' || s.status === '未处理').length;

    return (
         <div className="w-full flex flex-col min-h-full bg-[#f8fbfd]">
            <header className="bg-white px-4 h-12 flex items-center justify-center border-b border-slate-50 sticky top-0 z-20">
                <h2 className="text-slate-800 font-bold text-base">我的</h2>
                <div className="absolute right-4 flex items-center space-x-3 bg-slate-50 rounded-full px-2 py-1 border border-slate-100">
                    <div className="w-1.5 h-1.5 rounded-full bg-slate-900"></div>
                    <div className="w-1 h-1 rounded-full bg-slate-900"></div>
                    <div className="w-4 h-4 rounded-full border border-slate-900 flex items-center justify-center ml-1">
                        <div className="w-2 h-2 rounded-full border-2 border-slate-900"></div>
                    </div>
                </div>
            </header>
                
            <main className="flex-grow pb-24 space-y-6">
                <ProfileCard navigateTo={navigateTo} />
                
                <div className="px-4 space-y-6">
                    {/* 我的服务入口 - Grid icons */}
                    <div className="p-5 bg-white rounded-2xl shadow-sm border border-slate-50">
                        <h3 className="font-bold text-slate-900 mb-6 text-base px-1">我的服务入口</h3>
                        <div className="grid grid-cols-4 gap-y-6 text-center">
                            {mainActions.map(action => (
                                <div key={action.name} onClick={action.action} className="cursor-pointer group flex flex-col items-center">
                                    <div className="w-14 h-14 bg-slate-50 text-[#5fc38f] rounded-2xl flex items-center justify-center mb-2.5 transition-all group-active:scale-95 border border-slate-100/50">
                                      {React.cloneElement(action.icon, { className: 'w-7 h-7 stroke-[1.5]' })}
                                    </div>
                                    <p className="text-[12px] text-slate-600 font-semibold">{action.name}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                
                    {/* 我的服务 - Todo/Status List Section */}
                    <div className="p-6 bg-white rounded-2xl shadow-sm border border-slate-50">
                        <div className="flex justify-between items-center mb-4">
                            <div className="flex items-center">
                                <h3 className="font-bold text-slate-900 text-lg">我的服务</h3>
                                {inProgressCount > 0 && (
                                    <span className="ml-2 bg-red-500 text-white text-[11px] font-bold w-5 h-5 rounded-full flex items-center justify-center shadow-sm">
                                        {inProgressCount}
                                    </span>
                                )}
                            </div>
                            <button 
                                onClick={() => navigateTo('services')} 
                                className="text-sm font-bold text-slate-400 hover:text-[#5fc38f] transition-colors flex items-center"
                            >
                                详情 <ChevronRightIcon className="w-4 h-4 ml-0.5" />
                            </button>
                        </div>
                        
                        <div className="divide-y divide-slate-50">
                            {sortedServices.map((service) => (
                               <ServiceItem 
                                   key={service.id} 
                                   service={service} 
                                   onClick={() => navigateTo('service-details', { serviceId: service.id })}
                               />
                            ))}
                        </div>
                    </div>
                    
                    {/* 菜单列表 - Standard settings and info */}
                    <div className="bg-white rounded-2xl shadow-sm overflow-hidden border border-slate-50 mb-6">
                        <MenuListItem icon={<UserCircleIcon />} label="个人信息" onClick={() => navigateTo('employee-info')} />
                        <MenuListItem icon={<TicketIcon />} label="优惠券" onClick={() => navigateTo('coupons')} />
                        <MenuListItem icon={<FolderIcon />} label="档案包" onClick={() => navigateTo('documents')} />
                        <MenuListItem icon={<ShareIcon />} label="分享班步" onClick={() => navigateTo('share')} />
                        <MenuListItem icon={<CogIcon />} label="设置" onClick={() => {}} />
                        <MenuListItem 
                            icon={
                                <svg className="w-6 h-6 stroke-[1.5]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
                                </svg>
                            } 
                            label="渠道绑定" 
                            onClick={() => navigateTo('channel-binding')}
                            isLast 
                        />
                    </div>
                </div>
            </main>
        </div>
    );
};
