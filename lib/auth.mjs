import { betterAuth } from 'better-auth';
import pg from 'pg';

const { Pool } = pg;

const connectionString = process.env.DATABASE_URL || process.env.POSTGRES_URL;

// Reuse pool across warm serverless invocations
const globalForAuth = globalThis;
const pool =
  globalForAuth.__buildrxPgPool ||
  new Pool({
    connectionString,
    ssl: connectionString && !connectionString.includes('localhost') && !connectionString.includes('127.0.0.1')
      ? { rejectUnauthorized: false }
      : false,
    max: 5
  });
globalForAuth.__buildrxPgPool = pool;

function getBaseURL() {
  if (process.env.BETTER_AUTH_URL) {
    return process.env.BETTER_AUTH_URL.replace(/\/+$/, '');
  }
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) {
    return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  }
  if (process.env.VERCEL_URL) {
    return `https://${process.env.VERCEL_URL}`;
  }
  return 'http://localhost:3000';
}

function getTrustedOrigins() {
  const origins = new Set([
    'http://localhost:3000',
    'http://localhost:8000'
  ]);
  if (process.env.BETTER_AUTH_URL) {
    origins.add(process.env.BETTER_AUTH_URL.replace(/\/+$/, ''));
  }
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) {
    origins.add(`https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`);
  }
  if (process.env.VERCEL_URL) {
    origins.add(`https://${process.env.VERCEL_URL}`);
  }
  return [...origins];
}

async function sendAuthEmail({ to, subject, html, text }) {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.EMAIL_FROM || 'BuildRx <onboarding@resend.dev>';
  if (apiKey) {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ from, to, subject, html, text })
    });
    if (!res.ok) {
      const msg = await res.text().catch(() => '');
      console.error('BuildRx email delivery error:', res.status, msg);
    }
    return;
  }
  // Fallback when no email provider is configured yet (logs link server-side)
  console.info(`[BuildRx Email] To: ${to} | Subject: ${subject} | ${text}`);
}

const googleEnabled = Boolean(process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET);

export const auth = betterAuth({
  appName: 'BuildRx',
  baseURL: getBaseURL(),
  basePath: '/api/auth',
  secret: process.env.BETTER_AUTH_SECRET,
  trustedOrigins: getTrustedOrigins(),
  database: pool,
  emailAndPassword: {
    enabled: true,
    minPasswordLength: 8,
    maxPasswordLength: 128,
    autoSignIn: true,
    requireEmailVerification: false,
    sendResetPassword: async ({ user, url }) => {
      const resetLink = url;
      void sendAuthEmail({
        to: user.email,
        subject: 'Reset your BuildRx password',
        text: `Reset your BuildRx password using this link: ${resetLink}`,
        html: `<p>Hi ${user.name || 'there'},</p><p>Click the link below to reset your BuildRx password:</p><p><a href="${resetLink}">${resetLink}</a></p><p>If you did not request this, you can safely ignore this email.</p>`
      });
    }
  },
  emailVerification: {
    sendOnSignUp: false,
    autoSignInAfterVerification: true,
    sendVerificationEmail: async ({ user, url }) => {
      void sendAuthEmail({
        to: user.email,
        subject: 'Verify your BuildRx email',
        text: `Verify your BuildRx email using this link: ${url}`,
        html: `<p>Hi ${user.name || 'there'},</p><p>Click the link below to verify your BuildRx email address:</p><p><a href="${url}">${url}</a></p>`
      });
    }
  },
  socialProviders: googleEnabled
    ? {
        google: {
          clientId: process.env.GOOGLE_CLIENT_ID,
          clientSecret: process.env.GOOGLE_CLIENT_SECRET
        }
      }
    : {},
  session: {
    expiresIn: 60 * 60 * 24 * 30, // 30 days
    updateAge: 60 * 60 * 24 // refresh expiry daily when active
  }
});

export { googleEnabled };
