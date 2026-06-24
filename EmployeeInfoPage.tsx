
import React, { useState } from 'react';
import { Header } from './Header';
import { Modal } from './Modal';
import { 
    ChevronRightIcon, 
    XMarkIcon, 
    UserCircleIcon, 
    IdentificationIcon, 
    WalletIcon, 
    PhoneIcon, 
    UsersIcon, 
    AcademicCapIcon, 
    BriefcaseIcon, 
    BookOpenIcon, 
    FolderIcon 
} from './icons';
import { employeeInfoSections, contactInfo as mockContactInfo } from './mockdata';
import type { ContactInfo } from './types';

const iconMap: Record<string, React.ReactNode> = {
    '个人信息': <UserCircleIcon />,
    '身份证': <IdentificationIcon />,
    '银行卡': <WalletIcon />,
    '联系方式': <PhoneIcon />,
    '紧急联系人': <UsersIcon />,
    '教育经历': <AcademicCapIcon />,
    '工作经历': <BriefcaseIcon />,
    '培训经历': <BookOpenIcon />,
    '档案信息': <FolderIcon />,
};

const ContactInfoModalContent = ({ onClose, contactInfo }: { onClose: () => void; contactInfo: ContactInfo }) => (
    <div className="p-5 pb-8">
        <div className="flex justify-between items-center mb-6">
            <h2 className="text-lg font-bold text-slate-900">联系方式</h2>
            <button onClick={onClose} className="p-2 -mr-2 text-slate-500 hover:text-slate-800">
                <XMarkIcon className="w-6 h-6" />
            </button>
        </div>
        <div className="space-y-5">
             <div className="flex justify-between items-center">
                <span className="text-slate-600">移动电话</span>
                <span className="text-slate-900 font-semibold">{contactInfo.mobile}</span>
            </div>
            <div className="flex justify-between items-center">
                <span className="text-slate-600">个人邮箱</span>
                <span className="text-slate-900 font-semibold">{contactInfo.email}</span>
            </div>
             <div className="flex justify-between items-center">
                <label className="text-slate-600 whitespace-nowrap"><span className="text-red-500 mr-1">*</span>目前居住地址</label>
                <input 
                    type="text" 
                    defaultValue={contactInfo.address}
                    className="text-right border-none p-0 focus:ring-0 w-full ml-4 font-semibold text-slate-900"
                />
            </div>
        </div>
        <button className="w-full mt-8 bg-[#5fc38f] text-white py-3 rounded-lg font-semibold text-lg hover:bg-green-600 transition-colors">
            保存
        </button>
    </div>
);

// FIX: Define props with an interface and use React.FC to correctly type the component,
// which resolves issues with special props like 'key'.
interface InfoListItemProps {
    label: string;
    status: string;
    onClick: () => void;
    isLast?: boolean;
}

const InfoListItem: React.FC<InfoListItemProps> = ({ label, status, onClick, isLast }) => (
    <div 
        onClick={onClick} 
        className={`flex items-center justify-between p-5 hover:bg-slate-50 cursor-pointer active:bg-slate-100 transition-colors ${!isLast ? 'border-b border-slate-50' : ''}`}
    >
        <div className="flex items-center space-x-4">
            <div className="text-slate-600">
                {React.cloneElement((iconMap[label] || <UserCircleIcon />) as React.ReactElement, { className: 'w-6 h-6 stroke-[1.5]' })}
            </div>
            <div className="flex flex-col">
                <span className="text-base font-bold text-slate-700">{label}</span>
                <span className={`text-[10px] font-bold mt-0.5 ${status === '已完善' ? 'text-blue-500' : 'text-slate-400'}`}>
                    {status}
                </span>
            </div>
        </div>
        <ChevronRightIcon className="text-slate-200 w-5 h-5" />
    </div>
);

export const EmployeeInfoPage = ({ onBack, navigateTo }: { onBack: () => void; navigateTo: (page: string) => void; }) => {
    const [isContactModalOpen, setContactModalOpen] = useState(false);

    const handleItemClick = (item: typeof employeeInfoSections[0]) => {
        if (item.actionType === 'navigate') {
            navigateTo(item.target);
        } else if (item.target === 'contact-info-modal') {
            setContactModalOpen(true);
        }
    };
    
    return (
        <div className="w-full bg-[#f8fbfd] min-h-screen">
            <Header title="完善员工信息" onBack={onBack} />
            <main className="p-4 pb-20">
                <div className="bg-white rounded-2xl shadow-sm overflow-hidden border border-slate-50">
                    {employeeInfoSections.map((item, index) => (
                        <InfoListItem 
                            key={item.id}
                            label={item.label}
                            status={item.status}
                            onClick={() => handleItemClick(item)}
                            isLast={index === employeeInfoSections.length - 1}
                        />
                    ))}
                </div>
            </main>
            <Modal isOpen={isContactModalOpen} onClose={() => setContactModalOpen(false)}>
                <ContactInfoModalContent onClose={() => setContactModalOpen(false)} contactInfo={mockContactInfo} />
            </Modal>
        </div>
    );
};
