import axios from 'axios';

const BASE_URL = 'http://localhost:8080';

const getToken = () => localStorage.getItem('token');
const getAdminToken = () => localStorage.getItem('adminToken');

const authHeaders = () => ({ headers: { Authorization: `Bearer ${getToken()}` } });
const adminHeaders = () => ({ headers: { Authorization: `Bearer ${getAdminToken()}` } });

// Auth
export const login = (data) => axios.post(`${BASE_URL}/api/auth/login`, data);
export const register = (data) => axios.post(`${BASE_URL}/api/auth/register`, data);
export const adminLogin = (data) => axios.post(`${BASE_URL}/api/auth/login`, data);

// User
export const getProfile = () => axios.get(`${BASE_URL}/api/users/profile`, authHeaders());
export const updateProfile = (data) => axios.post(`${BASE_URL}/api/users/profile`, data, authHeaders());

// Accounts
export const getAccounts = () => axios.get(`${BASE_URL}/api/accounts/my-accounts`, authHeaders());
export const createAccount = (data) => axios.post(`${BASE_URL}/api/accounts/create`, data, authHeaders());

// Transactions
export const getTransactions = () => axios.get(`${BASE_URL}/api/transactions/my-transactions`, authHeaders());
export const transfer = (data) => axios.post(`${BASE_URL}/api/transactions/transfer`, data, authHeaders());

// Loans
export const getLoans = () => axios.get(`${BASE_URL}/api/loans/my-loans`, authHeaders());
export const applyLoan = (data) => axios.post(`${BASE_URL}/api/loans/apply`, data, authHeaders());

// Payments
export const getPayments = () => axios.get(`${BASE_URL}/api/payments/my-payments`, authHeaders());
export const makePayment = (data) => axios.post(`${BASE_URL}/api/payments/make`, data, authHeaders());

// Admin APIs
export const adminGetAllLoans = () => axios.get(`${BASE_URL}/api/loans/all`, adminHeaders());
export const adminUpdateLoanStatus = (loanId, status) => axios.put(`${BASE_URL}/api/loans/${loanId}/status?status=${status}`, {}, adminHeaders());
export const adminGetAllTransactions = () => axios.get(`${BASE_URL}/api/transactions/all`, adminHeaders());