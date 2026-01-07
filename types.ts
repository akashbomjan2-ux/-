
export type Role = 'ADMIN' | 'USER';
export type Language = 'ne' | 'en';

export interface User {
  id: string;
  name: string;
  email: string; // Used as unique identifier/login
  mobileNumber: string;
  role: Role;
  balance: number;
  loanBalance: number;
  accountNumber: string;
  status: 'ACTIVE' | 'SUSPENDED';
}

export interface Transaction {
  id: string;
  userId: string;
  type: 'DEPOSIT' | 'WITHDRAW' | 'TRANSFER' | 'LOAN' | 'REPAYMENT';
  amount: number;
  date: string;
  description: string;
  status: 'COMPLETED' | 'PENDING' | 'REJECTED';
}

export interface LoanRequest {
  id: string;
  userId: string;
  amount: number;
  purpose: string;
  repaymentMonths: number;
  status: 'PENDING' | 'APPROVED' | 'REJECTED';
  date: string;
}

export const translations = {
  ne: {
    title: "महिला बचत तथा ऋण सहकारी समूह",
    subtitle: "बर्दिवास-११, बाँके सुके डाँडा, महोत्तरी",
    est: "स्थापना - २०६२",
    home: "मुख्य",
    reports: "रिपोर्ट",
    settings: "सेटिङ",
    profile: "प्रोफाइल",
    logout: "बाहिरिनुहोस्",
    login: "लग-इन",
    register: "खाता खोल्नुहोस्",
    admin: "प्रशासक",
    member: "सदस्य",
    balance: "कुल बचत",
    loan_balance: "कुल ऋण",
    recent_activity: "हालैका गतिविधि",
    request_loan: "विना धित्तो ऋण अनुरोध",
    saving_report: "बचत रिपोर्ट",
    language: "भाषा परिवर्तन",
    nepali: "नेपाली",
    english: "अङ्ग्रेजी",
    fullname: "पूरा नाम",
    id_email: "मोबाइल नम्बर",
    mobile: "मोबाइल नम्बर",
    password: "पासवर्ड",
    confirm_deposit: "बचत सुनिश्चित गर्नुहोस्",
    confirm_repayment: "ऋण भुक्तानी सुनिश्चित गर्नुहोस्",
    amount: "रकम",
    cancel: "रद्द गर्नुहोस्",
    confirm: "सुनिश्चित गर्नुहोस्",
    personal_details: "व्यक्तिगत विवरण",
    loan_status: "ऋणको अवस्था",
    account_status: "खाताको अवस्था",
    account_id: "खाता आइडी",
    loan_purpose: "ऋणको उद्देश्य",
    repayment_period: "तिर्ने अवधि",
    months: "महिना",
    error_purpose_empty: "ऋणको उद्देश्य खाली हुनुहुँदैन",
    error_purpose_too_short: "उद्देश्य कम्तिमा ५ अक्षरको हुनुपर्छ",
    total_borrowed: "कुल लिएको ऋण",
    approved: "स्वीकृत",
    rejected: "रद्द गरिएको",
    pending: "विचाराधीन",
    repayment: "ऋण भुक्तानी",
    post_repayment: "किस्ता जम्मा",
    post_deposit: "बचत जम्मा",
    edit_member: "विवरण सम्पादन",
    update_member: "विवरण अपडेट गर्नुहोस्",
    loan_reject_confirm: "के तपाइँ यो ऋण अनुरोध रद्द गर्न चाहनुहुन्छ?",
    loan_approve_confirm: "के तपाइँ यो ऋण अनुरोध स्वीकृत गर्न चाहनुहुन्छ?",
    loan_summary: "ऋण सारांश",
    emi_calculator: "ऋण किस्ता क्याल्कुलेटर",
    estimated_emi: "अनुमानित मासिक किस्ता",
    interest_rate: "ब्याज दर (१%)",
    total_repayment: "कुल फिर्ता गर्नुपर्ने"
  },
  en: {
    title: "Mahila Bachhat & Loan Cooperative Group",
    subtitle: "Bardibas-11, Banke Suke Danda, Mahottari",
    est: "Est. 2062",
    home: "Home",
    reports: "Reports",
    settings: "Settings",
    profile: "Profile",
    logout: "Logout",
    login: "Login",
    register: "Register",
    admin: "Admin",
    member: "Member",
    balance: "Total Savings",
    loan_balance: "Total Loan",
    recent_activity: "Recent Activity",
    request_loan: "Unsecured Loan Request",
    saving_report: "Saving Report",
    language: "Change Language",
    nepali: "Nepali",
    english: "English",
    fullname: "Full Name",
    id_email: "Mobile Number",
    mobile: "Mobile Number",
    password: "Password",
    confirm_deposit: "Confirm Deposit",
    confirm_repayment: "Confirm Loan Repayment",
    amount: "Amount",
    cancel: "Cancel",
    confirm: "Confirm",
    personal_details: "Personal Details",
    loan_status: "Loan Status",
    account_status: "Account Status",
    account_id: "Account ID",
    loan_purpose: "Loan Purpose",
    repayment_period: "Repayment Period",
    months: "Months",
    error_purpose_empty: "Loan purpose cannot be empty",
    error_purpose_too_short: "Purpose must be at least 5 characters long",
    total_borrowed: "Total Borrowed",
    approved: "Approved",
    rejected: "Rejected",
    pending: "Pending",
    repayment: "Repayment",
    post_repayment: "Post Repayment",
    post_deposit: "Post Deposit",
    edit_member: "Edit Member",
    update_member: "Update Member Details",
    loan_reject_confirm: "Are you sure you want to reject this loan request?",
    loan_approve_confirm: "Are you sure you want to approve this loan request?",
    loan_summary: "Loan Summary",
    emi_calculator: "EMI Calculator",
    estimated_emi: "Estimated Monthly EMI",
    interest_rate: "Interest Rate (1%)",
    total_repayment: "Total Repayment"
  }
};
