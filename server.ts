import crypto from 'crypto';
import dotenv from 'dotenv';
import express from 'express';
import { getApp, getApps, initializeApp } from 'firebase-admin/app';
import { getAuth } from 'firebase-admin/auth';
import fs from 'fs';
import path from 'path';
import { createServer as createViteServer } from 'vite';

dotenv.config();

const firebaseConfigPath = path.resolve(process.cwd(), 'firebase-applet-config.json');
let firebaseProjectId = '';
if (fs.existsSync(firebaseConfigPath)) {
  try {
    const parsed = JSON.parse(fs.readFileSync(firebaseConfigPath, 'utf-8'));
    if (parsed.projectId && parsed.projectId !== 'remixed-project-id') {
      firebaseProjectId = parsed.projectId;
    }
  } catch {
    firebaseProjectId = '';
  }
}

const adminApp = firebaseProjectId
  ? getApps().length
    ? getApp()
    : initializeApp({ projectId: firebaseProjectId })
  : null;

const ADMIN_EMAILS = new Set(['nuelshima@gmail.com']);

const PRIVATE_ROOT = path.resolve(process.cwd(), '.private_uploads');
const PHOTO_DIR = path.join(PRIVATE_ROOT, 'photos');
const DOCS_DIR = path.join(PRIVATE_ROOT, 'docs');
fs.mkdirSync(PHOTO_DIR, { recursive: true });
fs.mkdirSync(DOCS_DIR, { recursive: true });

interface AuthenticatedUser {
  uid: string;
  email: string;
  emailVerified: boolean;
  isAdmin: boolean;
}

async function verifyBearerToken(req: express.Request): Promise<AuthenticatedUser | null> {
  if (!adminApp) return null;
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) return null;
  const idToken = authHeader.slice('Bearer '.length).trim();
  if (!idToken) return null;
  try {
    const decoded = await getAuth(adminApp).verifyIdToken(idToken);
    const email = (decoded.email || '').toLowerCase();
    const emailVerified = Boolean(decoded.email_verified);
    return {
      uid: decoded.uid,
      email,
      emailVerified,
      isAdmin: emailVerified && ADMIN_EMAILS.has(email),
    };
  } catch {
    return null;
  }
}

const SAFE_ID_REGEX = /^[a-zA-Z0-9_\-\.]+$/;

const PAYMENT_COUNTRY_MATRIX = {
  US: ['PayPal', 'Cash App', 'Chime', 'International Wire Transfer', 'Local Bank Transfer'],
  GB: ['PayPal', 'International Wire Transfer', 'Local Bank Transfer'],
  CA: ['PayPal', 'International Wire Transfer', 'Local Bank Transfer'],
  EU: ['PayPal', 'International Wire Transfer', 'Local Bank Transfer'],
  OTHER: ['PayPal', 'International Wire Transfer', 'Local Bank Transfer'],
};

function getSupportedMethodsForCountry(country: string): string[] {
  const c = (country || '').trim().toLowerCase();
  if (c === 'united states' || c === 'usa' || c === 'us') {
    return PAYMENT_COUNTRY_MATRIX.US;
  }
  if (c === 'united kingdom' || c === 'uk' || c === 'gb') {
    return PAYMENT_COUNTRY_MATRIX.GB;
  }
  if (c === 'canada' || c === 'ca') {
    return PAYMENT_COUNTRY_MATRIX.CA;
  }
  return PAYMENT_COUNTRY_MATRIX.OTHER;
}

async function startServer() {
  const app = express();
  app.set('trust proxy', 1);
  app.use(express.json({ limit: '6mb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok', service: 'depp-society', part: 1 });
  });

  // Payment methods & instruction generator (never stores banking passwords or login credentials)
  app.post('/api/payments/instructions', (req, res) => {
    const { country, paymentMethod, amount, referenceCode, purpose } = req.body ?? {};
    if (typeof country !== 'string' || typeof paymentMethod !== 'string' || typeof amount !== 'number' || amount < 0) {
      res.status(400).json({ error: 'Invalid payment instruction parameters.' });
      return;
    }

    const supported = getSupportedMethodsForCountry(country);
    if (!supported.includes(paymentMethod)) {
      res.status(400).json({
        error: `${paymentMethod} is not available for ${country}. Supported methods: ${supported.join(', ')}`,
        supportedMethods: supported,
      });
      return;
    }

    const ref = typeof referenceCode === 'string' && /^[A-Z0-9\-]{4,40}$/.test(referenceCode)
      ? referenceCode
      : `DS-${crypto.randomBytes(4).toString('hex').toUpperCase()}`;

    const formattedAmount = `$${amount.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} USD`;
    const purposeLabel = typeof purpose === 'string' && purpose.trim() ? purpose.trim().slice(0, 120) : 'Depp Society Transaction';

    let instructions = '';
    if (paymentMethod === 'PayPal') {
      instructions = `Send ${formattedAmount} via PayPal Goods & Services to Depp Society Treasury (treasury@deppsociety.org) using reference "${ref}" in the payment note for ${purposeLabel}. Manual verification is completed by QV Management before dispatch or activation.`;
    } else if (paymentMethod === 'Cash App') {
      instructions = `Available for eligible United States residents. Send ${formattedAmount} to $DeppSocietyDesk via Cash App and include exact reference "${ref}" in the "For" field (${purposeLabel}). Do not send without the reference code.`;
    } else if (paymentMethod === 'Chime') {
      instructions = `Available for eligible United States Chime members. Initiate a Chime Pay Anyone transfer for ${formattedAmount} to chime-desk@deppsociety.org with memo "${ref}" (${purposeLabel}).`;
    } else if (paymentMethod === 'International Wire Transfer') {
      instructions = `Initiate an international SWIFT/IBAN wire transfer for ${formattedAmount}. Include beneficiary "Depp Society Holdings LLC", reference "${ref}", and purpose "${purposeLabel}". Banking coordinates are provided upon final invoice issuance; never share banking credentials.`;
    } else {
      instructions = `Initiate a domestic/regional bank transfer (ACH, Faster Payments, SEPA, or EFT) for ${formattedAmount} citing reference "${ref}" (${purposeLabel}). Settlement typically clears in 1–3 business days and awaits manual verification by QV Management.`;
    }

    res.json({
      paymentMethod,
      country,
      supportedMethods: supported,
      transactionReference: ref,
      instructions,
      requiresManualVerification: true,
    });
  });

  // Supported payment methods lookup by country
  app.get('/api/payments/methods', (req, res) => {
    const country = typeof req.query.country === 'string' ? req.query.country : 'United States';
    res.json({
      country,
      supportedMethods: getSupportedMethodsForCountry(country),
    });
  });

  // Server-side Meet & Greet price calculator verification
  app.post('/api/bookings/calculate', (req, res) => {
    const hours = Number(req.body?.hours);
    const hourlyRate = Number(req.body?.hourlyRate ?? 346);
    if (!Number.isInteger(hours) || hours < 1 || hours > 24) {
      res.status(400).json({ error: 'Duration must be an integer between 1 and 24 hours.' });
      return;
    }
    if (!Number.isFinite(hourlyRate) || hourlyRate <= 0) {
      res.status(400).json({ error: 'Invalid hourly rate.' });
      return;
    }
    const totalPrice = hourlyRate * hours;
    res.json({
      hours,
      hourlyRate,
      totalPrice,
      extendedReviewRequired: hours === 24,
      notice: hours === 24
        ? 'A 24-hour booking is treated as an extended booking requiring special management review and is not automatically guaranteed.'
        : 'All bookings remain pending until authorized management confirms availability and approves travel and accommodation arrangements.',
    });
  });

  // Private applicant passport photo upload (JPEG / PNG, max 2MB, never public)
  app.post('/api/uploads/passport-photo', async (req, res) => {
    const user = await verifyBearerToken(req);
    if (!user || !user.emailVerified) {
      res.status(401).json({ error: 'Verified sign-in required to upload private applicant photographs.' });
      return;
    }

    const { dataUrl } = req.body ?? {};
    if (typeof dataUrl !== 'string') {
      res.status(400).json({ error: 'Missing image payload.' });
      return;
    }

    const match = /^data:(image\/jpeg|image\/png);base64,([A-Za-z0-9+/=]+)$/.exec(dataUrl);
    if (!match) {
      res.status(400).json({ error: 'Only JPEG and PNG images are supported.' });
      return;
    }

    const mimeType = match[1];
    const buffer = Buffer.from(match[2], 'base64');
    if (buffer.byteLength < 100 || buffer.byteLength > 2 * 1024 * 1024) {
      res.status(400).json({ error: 'Photograph size must be between 100 bytes and 2 MB.' });
      return;
    }

    // Verify magic bytes
    const isJpeg = buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff;
    const isPng = buffer[0] === 0x89 && buffer[1] === 0x50 && buffer[2] === 0x4e && buffer[3] === 0x47;
    if ((mimeType === 'image/jpeg' && !isJpeg) || (mimeType === 'image/png' && !isPng)) {
      res.status(400).json({ error: 'File contents do not match declared image format.' });
      return;
    }

    const ext = mimeType === 'image/png' ? 'png' : 'jpg';
    const photoId = `photo_${crypto.randomBytes(12).toString('hex')}.${ext}`;
    const targetPath = path.resolve(PHOTO_DIR, photoId);
    if (!targetPath.startsWith(PHOTO_DIR + path.sep)) {
      res.status(400).json({ error: 'Invalid file path.' });
      return;
    }

    fs.writeFileSync(targetPath, buffer);
    fs.writeFileSync(
      path.resolve(PHOTO_DIR, `${photoId}.meta.json`),
      JSON.stringify({ ownerUid: user.uid, mimeType, uploadedAt: new Date().toISOString() })
    );

    res.status(201).json({ photoId });
  });

  // Private applicant photograph retrieval (strictly owner or authorized admin)
  app.get('/api/uploads/passport-photo/:photoId', async (req, res) => {
    const user = await verifyBearerToken(req);
    if (!user || !user.emailVerified) {
      res.status(401).json({ error: 'Unauthorized.' });
      return;
    }

    const { photoId } = req.params;
    if (!SAFE_ID_REGEX.test(photoId) || photoId.endsWith('.meta.json')) {
      res.status(400).json({ error: 'Invalid photo identifier.' });
      return;
    }

    const targetPath = path.resolve(PHOTO_DIR, photoId);
    const metaPath = path.resolve(PHOTO_DIR, `${photoId}.meta.json`);
    if (!targetPath.startsWith(PHOTO_DIR + path.sep) || !metaPath.startsWith(PHOTO_DIR + path.sep)) {
      res.status(403).json({ error: 'Forbidden.' });
      return;
    }

    if (!fs.existsSync(targetPath) || !fs.existsSync(metaPath)) {
      res.status(404).json({ error: 'Photograph not found.' });
      return;
    }

    const meta = JSON.parse(fs.readFileSync(metaPath, 'utf-8')) as { ownerUid: string; mimeType: string };
    if (meta.ownerUid !== user.uid && !user.isAdmin) {
      res.status(403).json({ error: 'Access restricted to applicant and authorized administrators.' });
      return;
    }

    res.setHeader('Content-Type', meta.mimeType);
    res.setHeader('Cache-Control', 'private, no-store');
    res.sendFile(targetPath);
  });

  // Private supporting document upload for Meet & Greet travel/accommodation details
  app.post('/api/uploads/supporting-doc', async (req, res) => {
    const user = await verifyBearerToken(req);
    if (!user || !user.emailVerified) {
      res.status(401).json({ error: 'Verified sign-in required.' });
      return;
    }

    const { dataUrl, fileName } = req.body ?? {};
    if (typeof dataUrl !== 'string' || typeof fileName !== 'string') {
      res.status(400).json({ error: 'Missing document payload.' });
      return;
    }

    const match = /^data:(application\/pdf|image\/jpeg|image\/png);base64,([A-Za-z0-9+/=]+)$/.exec(dataUrl);
    if (!match) {
      res.status(400).json({ error: 'Only PDF, JPEG, and PNG supporting documents are allowed.' });
      return;
    }

    const mimeType = match[1];
    const buffer = Buffer.from(match[2], 'base64');
    if (buffer.byteLength < 64 || buffer.byteLength > 4 * 1024 * 1024) {
      res.status(400).json({ error: 'Supporting document must be under 4 MB.' });
      return;
    }

    const ext = mimeType === 'application/pdf' ? 'pdf' : mimeType === 'image/png' ? 'png' : 'jpg';
    const docId = `doc_${crypto.randomBytes(12).toString('hex')}.${ext}`;
    const targetPath = path.resolve(DOCS_DIR, docId);
    if (!targetPath.startsWith(DOCS_DIR + path.sep)) {
      res.status(400).json({ error: 'Invalid path.' });
      return;
    }

    fs.writeFileSync(targetPath, buffer);
    fs.writeFileSync(
      path.resolve(DOCS_DIR, `${docId}.meta.json`),
      JSON.stringify({
        ownerUid: user.uid,
        mimeType,
        originalName: fileName.replace(/[^a-zA-Z0-9_.\- ]/g, '').slice(0, 80),
        uploadedAt: new Date().toISOString(),
      })
    );

    res.status(201).json({ docRef: docId });
  });

  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  const PORT = 3000;
  app.listen(PORT, '0.0.0.0', () => {
    console.log(`DEPP SOCIETY server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
