import type { ApprovalItem } from '../types';

export const approvalsData: ApprovalItem[] = [
    {
        id: 'reimb-1',
        category: '报销',
        type: '报销',
        title: '报销审批',
        status: '待处理',
        submitter: '王鞞',
        dept: '客户服务部',
        submitTime: '12-19 10:15',
        iconType: 'reimbursement',
        expenseType: '差旅交通',
        amount: '680.00',
        date: '2025-12-19',
        description: '浦东拜访客户往返高铁票及市内打车交通费用',
        attachments: ['高铁电子客票_1.jpg', '网约车发票_2.jpg'],
        invoices: [
            {
                id: 'inv-1',
                fileName: '高铁电子客票_1.jpg',
                invoiceType: '铁路电子客票',
                issueDate: '2025-12-19',
                sellerName: '中国铁路上海局集团有限公司',
                buyerName: '上海云才网络技术有限公司',
                category: '铁路旅客运输服务（上海虹桥-苏州北往返）',
                amount: 553.00,
                buyerMatched: true,
            },
            {
                id: 'inv-2',
                fileName: '网约车发票_2.jpg',
                invoiceType: '电子普通发票',
                issueDate: '2025-12-19',
                sellerName: '滴滴出行科技有限公司',
                buyerName: '上海云才网络技术有限公司',
                category: '*运输服务*客运服务费',
                amount: 127.00,
                buyerMatched: true,
            }
        ],
        bankAccount: {
            accountName: '王鞞',
            bankName: '招商银行',
            branchName: '招商银行上海张江支行',
            cardNumber: '6225 8802 1948 3621',
        },
        flow: [
            { id: 'f1', role: '发起', user: '王鞞', time: '2025-12-19 10:15', status: 'completed' },
            { id: 'f2', role: '部门审批', user: '杭志平', time: '2025-12-19 10:30', status: 'completed' },
            { id: 'f3', role: '财务审批', users: '杭志平, 云才网络, 王振东, 傅小燕', status: 'pending' },
            { id: 'f4', role: '出纳支付', users: '陆静, 杭志平', status: 'waiting' }
        ]
    },
    {
        id: 'reimb-2',
        category: '报销',
        type: '报销',
        title: '报销审批',
        status: '待处理',
        submitter: '李明',
        dept: '产品研发部',
        submitTime: '12-18 16:40',
        iconType: 'reimbursement',
        expenseType: '餐饮招待',
        amount: '428.00',
        date: '2025-12-18',
        description: '华东重点客户项目方案评审工作餐招待费用',
        attachments: ['餐饮电子普票_1.jpg'],
        invoices: [
            {
                id: 'inv-3',
                fileName: '餐饮电子普票_1.jpg',
                invoiceType: '电子普通发票',
                issueDate: '2025-12-18',
                sellerName: '上海新荣记餐饮管理有限公司',
                buyerName: '上海云才网络技术有限公司',
                category: '*餐饮服务*餐费',
                amount: 428.00,
                buyerMatched: true,
            }
        ],
        bankAccount: {
            accountName: '李明',
            bankName: '中国工商银行',
            branchName: '工商银行上海浦东软件园支行',
            cardNumber: '6222 0210 0192 8473',
        },
        flow: [
            { id: 'f1', role: '发起', user: '李明', time: '2025-12-18 16:40', status: 'completed' },
            { id: 'f2', role: '部门审批', user: '杭志平', time: '2025-12-18 17:05', status: 'completed' },
            { id: 'f3', role: '财务审批', user: '傅小燕', time: '2025-12-19 09:12', status: 'completed' },
            { id: 'f4', role: '出纳支付', users: '陆静, 杭志平', status: 'pending' }
        ]
    },
    {
        id: '1',
        category: '考勤',
        type: '公出',
        title: '公出',
        status: '待处理',
        signed: true,
        hasLocation: true,
        hasImage: true,
        period: '12-19 09:00-12-19 17:30',
        duration: '1天',
        entity: '社保事务办理公积金事务办理',
        submitter: '王鞞',
        dept: '客户服务部',
        submitTime: '12-19 08:20',
        iconType: 'briefcase',
        flow: [
            { id: 'f1', role: '发起', user: '王鞞', time: '2025-12-19 08:20', status: 'completed' },
            { id: 'f2', role: '部门审批', user: '王鞞', time: '2025-12-19 08:20', status: 'completed' },
            { id: 'f3', role: '人事审批', users: '杭志平, 云才网络, 王振东, 傅小燕', status: 'pending' }
        ]
    },
    {
        id: '2',
        category: '考勤',
        type: '病假',
        title: '病假',
        status: '待处理',
        period: '12-18 13:00-12-18 17:30',
        duration: '0.5天',
        entity: '身体不适就医休息半天',
        submitter: '王鞞',
        dept: '客户服务部',
        submitTime: '12-18 09:10',
        iconType: 'pill',
        flow: [
            { id: 'f1', role: '发起', user: '王鞞', time: '2025-12-18 09:10', status: 'completed' },
            { id: 'f2', role: '部门审批', user: '杭志平', time: '2025-12-18 09:25', status: 'completed' },
            { id: 'f3', role: '人事审批', users: '杭志平, 云才网络, 王振东, 傅小燕', status: 'pending' }
        ]
    },
    {
        id: '3',
        category: '考勤',
        type: '病假',
        title: '病假',
        status: '待处理',
        period: '12-17 13:00-12-17 17:30',
        duration: '0.5天',
        entity: '感冒发烧请假复诊',
        submitter: '王鞞',
        dept: '客户服务部',
        submitTime: '12-17 08:45',
        iconType: 'pill',
        flow: [
            { id: 'f1', role: '发起', user: '王鞞', time: '2025-12-17 08:45', status: 'completed' },
            { id: 'f2', role: '部门审批', user: '杭志平', time: '2025-12-17 09:00', status: 'completed' },
            { id: 'f3', role: '人事审批', users: '杭志平, 云才网络, 王振东, 傅小燕', status: 'pending' }
        ]
    },
    {
        id: '4',
        category: '考勤',
        type: '年假',
        title: '年假',
        status: '待处理',
        period: '12-16 09:00-12-16 17:30',
        duration: '1天',
        entity: '个人事务休年假一天',
        submitter: '王鞞',
        dept: '客户服务部',
        submitTime: '12-15 17:30',
        iconType: 'umbrella',
        flow: [
            { id: 'f1', role: '发起', user: '王鞞', time: '2025-12-15 17:30', status: 'completed' },
            { id: 'f2', role: '部门审批', user: '杭志平', time: '2025-12-15 18:00', status: 'completed' },
            { id: 'f3', role: '人事审批', users: '杭志平, 云才网络, 王振东, 傅小燕', status: 'pending' }
        ]
    }
];
