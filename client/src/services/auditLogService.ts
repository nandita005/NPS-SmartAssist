import { apiService } from './api';
export enum AuditAction {
    LOGIN = 'LOGIN',
    LOGOUT = 'LOGOUT',
    FORM_UPDATE = 'FORM_UPDATE',
    SUBMISSION = 'SUBMISSION',
    OVERRIDE = 'OVERRIDE',
    ERROR = 'ERROR',
    VIEW_SENSITIVE = 'VIEW_SENSITIVE'
}

export interface AuditLogEntry {
    id: string;
    timestamp: string;
    action: AuditAction;
    userId: string;
    details: string;
    ipAddress?: string; // Simulated
    status: 'SUCCESS' | 'FAILURE';
}

// Mock storage for logs
const LOCAL_LOGS_KEY = 'nps_audit_logs';

export const logAudit = async (action: AuditAction, userId: string, details: string, status: 'SUCCESS' | 'FAILURE' = 'SUCCESS') => {
    const entry: AuditLogEntry = {
        id: crypto.randomUUID(),
        timestamp: new Date().toISOString(),
        action,
        userId,
        details,
        status,
        ipAddress: '192.168.1.10' // Simulated IP
    };

    // Persist locally for offline access/demo
    const existingLogs = JSON.parse(localStorage.getItem(LOCAL_LOGS_KEY) || '[]');
    localStorage.setItem(LOCAL_LOGS_KEY, JSON.stringify([entry, ...existingLogs]));

    // Send to Backend
    apiService.logAudit(entry);

    return entry;
};

export const getAuditLogs = (): AuditLogEntry[] => {
    return JSON.parse(localStorage.getItem(LOCAL_LOGS_KEY) || '[]');
};
