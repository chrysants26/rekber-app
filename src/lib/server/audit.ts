// Comprehensive Audit Logger

export enum AuditEvent {
  // Authentication
  LOGIN_SUCCESS = 'AUTH_LOGIN_SUCCESS',
  LOGIN_FAILED = 'AUTH_LOGIN_FAILED',
  LOGOUT = 'AUTH_LOGOUT',
  REGISTER = 'AUTH_REGISTER',
  PASSWORD_CHANGE = 'AUTH_PASSWORD_CHANGE',
  PASSWORD_RESET_REQUEST = 'AUTH_PASSWORD_RESET_REQUEST',
  PASSWORD_RESET_COMPLETE = 'AUTH_PASSWORD_RESET_COMPLETE',
  ACCOUNT_LOCKED = 'AUTH_ACCOUNT_LOCKED',
  ACCOUNT_UNLOCKED = 'AUTH_ACCOUNT_UNLOCKED',

  // Token
  TOKEN_REFRESH = 'TOKEN_REFRESH',
  TOKEN_REVOKED = 'TOKEN_REVOKED',
  TOKEN_EXPIRED = 'TOKEN_EXPIRED',

  // Transaction
  TRANSACTION_CREATED = 'TRANSACTION_CREATED',
  TRANSACTION_UPDATED = 'TRANSACTION_UPDATED',
  TRANSACTION_COMPLETED = 'TRANSACTION_COMPLETED',
  TRANSACTION_CANCELLED = 'TRANSACTION_CANCELLED',
  TRANSACTION_DISPUTED = 'TRANSACTION_DISPUTED',

  // Profile
  PROFILE_UPDATED = 'PROFILE_UPDATED',
  PROFILE_VIEWED = 'PROFILE_VIEWED',

  // Security
  UNAUTHORIZED_ACCESS = 'SECURITY_UNAUTHORIZED',
  RATE_LIMIT_EXCEEDED = 'SECURITY_RATE_LIMIT',
  INVALID_INPUT = 'SECURITY_INVALID_INPUT',
  CORS_VIOLATION = 'SECURITY_CORS_VIOLATION',
  SUSPICIOUS_ACTIVITY = 'SECURITY_SUSPICIOUS'
}

export interface AuditLogEntry {
  timestamp: Date;
  event: AuditEvent;
  userId?: string;
  ip: string;
  userAgent?: string;
  details?: Record<string, any>;
  severity: 'info' | 'warning' | 'error' | 'critical';
}

// In-memory audit log (in production, use database or logging service)
const auditLogs: AuditLogEntry[] = [];
const MAX_LOGS = 10000;

export const auditLogger = {
  // Log an event
  log: (
    event: AuditEvent,
    ip: string,
    options: {
      userId?: string;
      userAgent?: string;
      details?: Record<string, any>;
      severity?: 'info' | 'warning' | 'error' | 'critical';
    } = {}
  ): void => {
    const entry: AuditLogEntry = {
      timestamp: new Date(),
      event,
      ip,
      userId: options.userId,
      userAgent: options.userAgent,
      details: options.details,
      severity: options.severity || 'info'
    };

    // Console output for development
    const logMessage = `[${entry.severity.toUpperCase()}] ${entry.event} - IP: ${entry.ip}` +
      (entry.userId ? ` - User: ${entry.userId}` : '') +
      (entry.details ? ` - ${JSON.stringify(entry.details)}` : '');

    if (entry.severity === 'error' || entry.severity === 'critical') {
      console.error(logMessage);
    } else if (entry.severity === 'warning') {
      console.warn(logMessage);
    } else {
      console.log(logMessage);
    }

    // Store in memory (with max limit)
    auditLogs.unshift(entry);
    if (auditLogs.length > MAX_LOGS) {
      auditLogs.pop();
    }
  },

  // Get logs for a user
  getUserLogs: (userId: string, limit: number = 100): AuditLogEntry[] => {
    return auditLogs
      .filter(log => log.userId === userId)
      .slice(0, limit);
  },

  // Get logs by event type
  getLogsByEvent: (event: AuditEvent, limit: number = 100): AuditLogEntry[] => {
    return auditLogs
      .filter(log => log.event === event)
      .slice(0, limit);
  },

  // Get recent logs
  getRecentLogs: (limit: number = 100): AuditLogEntry[] => {
    return auditLogs.slice(0, limit);
  },

  // Get security events
  getSecurityLogs: (limit: number = 100): AuditLogEntry[] => {
    return auditLogs
      .filter(log => log.severity === 'warning' || log.severity === 'error' || log.severity === 'critical')
      .slice(0, limit);
  },

  // Clear old logs
  clearOldLogs: (olderThanMs: number): number => {
    const cutoff = new Date(Date.now() - olderThanMs);
    const initialLength = auditLogs.length;
    const index = auditLogs.findIndex(log => log.timestamp < cutoff);
    if (index > -1) {
      auditLogs.splice(index);
    }
    return initialLength - auditLogs.length;
  }
};
