// Complete Security Configuration for Production

export const SECURITY_CONFIG = {
  // Password Policy
  password: {
    minLength: 8,
    requireUppercase: true,
    requireLowercase: true,
    requireNumbers: true,
    requireSpecialChars: true,
    maxAgeDays: 90,
    preventReuseCount: 5
  },

  // Account Lockout
  lockout: {
    maxAttempts: 5,
    lockoutDurationMs: 15 * 60 * 1000, // 15 minutes
    resetAfterMs: 30 * 60 * 1000 // Reset counter after 30 minutes
  },

  // Rate Limiting
  rateLimit: {
    login: { windowMs: 60000, max: 10 },
    register: { windowMs: 60000, max: 5 },
    passwordReset: { windowMs: 3600000, max: 3 },
    api: { windowMs: 60000, max: 100 }
  },

  // JWT Configuration
  jwt: {
    accessTokenExpiry: '1h',
    refreshTokenExpiry: '7d',
    issuer: 'rekber-app',
    audience: 'rekber-users'
  },

  // Session Configuration
  session: {
    maxConcurrentSessions: 5,
    absoluteTimeoutMs: 24 * 60 * 60 * 1000, // 24 hours
    idleTimeoutMs: 30 * 60 * 1000 // 30 minutes
  },

  // CORS Configuration
  cors: {
    allowedOrigins: [
      process.env.APP_URL || 'http://localhost:5173'
    ],
    allowedMethods: ['GET', 'POST', 'PUT', 'DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization'],
    credentials: true,
    maxAge: 86400
  },

  // Content Security Policy
  csp: {
    defaultSrc: ["'self'"],
    scriptSrc: ["'self'"],
    styleSrc: ["'self'", "'unsafe-inline'"],
    imgSrc: ["'self'", 'data:', 'https:'],
    fontSrc: ["'self'"],
    connectSrc: ["'self'"],
    frameSrc: ["'none'"],
    objectSrc: ["'none'"],
    baseUri: ["'self'"],
    formAction: ["'self'"],
    frameAncestors: ["'none'"]
  }
};
