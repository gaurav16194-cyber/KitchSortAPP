const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

// In-memory stores for demo purposes only
const freelancers = new Map(); // userId -> profile
const jobs = new Map(); // jobId -> job
const applications = []; // { jobId, freelancerId, note }
const walletTransactions = []; // { id, freelancerId, type, amount, createdAt, meta }
const jobLocations = new Map(); // jobId -> { lat, lng, accuracy, updatedAt }

let jobCounter = 1;
let payoutCounter = 1;

// --- Mock auth middleware ---
app.use((req, res, next) => {
  const userId = req.header('x-user-id');
  const role = req.header('x-user-role');

  if (!userId || !role) {
    // In dev, allow missing auth but log it
    console.warn('Missing mock auth headers, defaulting to anonymous');
    req.user = { id: 'anonymous', role: 'ANON' };
  } else {
    req.user = { id: String(userId), role: String(role).toUpperCase() };
  }
  next();
});

function requireRole(role) {
  return (req, res, next) => {
    if (!req.user || req.user.role !== role) {
      return res.status(403).json({ error: `Requires role ${role}` });
    }
    next();
  };
}

// --- Routes ---

// POST /freelancers/profile
app.post('/freelancers/profile', requireRole('FREELANCER'), (req, res) => {
  const userId = req.user.id;
  const now = new Date().toISOString();
  const profile = {
    id: userId,
    skills: req.body.skills || [],
    pastGig: req.body.pastGig || '',
    name: req.body.name || null,
    yearsExperience: req.body.yearsExperience || null,
    preferredAreas: req.body.preferredAreas || [],
    updatedAt: now,
  };
  if (!freelancers.has(userId)) {
    profile.createdAt = now;
  }
  freelancers.set(userId, profile);
  res.json(profile);
});

// POST /jobs
app.post('/jobs', requireRole('EMPLOYER'), (req, res) => {
  const id = `job-${jobCounter++}`;
  const now = new Date().toISOString();
  const job = {
    id,
    status: 'OPEN',
    role: req.body.role,
    venueName: req.body.venueName,
    location: req.body.location,
    shiftTime: req.body.shiftTime,
    hourlyRate: Number(req.body.hourlyRate) || 0,
    notes: req.body.notes || '',
    createdBy: req.user.id,
    createdAt: now,
  };
  jobs.set(id, job);

  // In a real app, we'd fan-out notifications to nearby freelancers here.
  res.status(201).json(job);
});

// GET /jobs/nearby
app.get('/jobs/nearby', requireRole('FREELANCER'), (req, res) => {
  const openJobs = Array.from(jobs.values()).filter((j) => j.status === 'OPEN');
  res.json(openJobs);
});

// POST /jobs/:id/apply
app.post('/jobs/:id/apply', requireRole('FREELANCER'), (req, res) => {
  const job = jobs.get(req.params.id);
  if (!job) return res.status(404).json({ error: 'Job not found' });

  const application = {
    jobId: job.id,
    freelancerId: req.user.id,
    note: req.body.note || '',
    createdAt: new Date().toISOString(),
  };
  applications.push(application);
  res.json({ jobId: job.id, freelancerId: req.user.id, status: 'APPLIED' });
});

// POST /jobs/:id/checkout
app.post('/jobs/:id/checkout', requireRole('EMPLOYER'), (req, res) => {
  const job = jobs.get(req.params.id);
  if (!job) return res.status(404).json({ error: 'Job not found' });

  const { freelancerId, approvedHours, hourlyRate } = req.body;
  if (!freelancerId) return res.status(400).json({ error: 'freelancerId is required' });

  const hours = Number(approvedHours) || 0;
  const rate = Number(hourlyRate) || job.hourlyRate || 0;
  const amount = hours * rate;

  const tx = {
    id: `tx-${walletTransactions.length + 1}`,
    freelancerId,
    type: 'CREDIT',
    amount,
    createdAt: new Date().toISOString(),
    meta: { jobId: job.id, hours, rate },
  };
  walletTransactions.push(tx);

  job.status = 'PAID';
  res.json({
    jobId: job.id,
    freelancerId,
    amountCredited: amount,
    status: 'PAID',
  });
});

// GET /wallet/summary
app.get('/wallet/summary', requireRole('FREELANCER'), (req, res) => {
  const userId = req.user.id;
  const txs = walletTransactions.filter((t) => t.freelancerId === userId);

  const balance = txs.reduce(
    (sum, t) => (t.type === 'CREDIT' ? sum + t.amount : sum - t.amount),
    0
  );

  const dailyMap = new Map();
  const monthlyMap = new Map();

  for (const tx of txs) {
    const dateOnly = tx.createdAt.slice(0, 10); // YYYY-MM-DD
    const monthOnly = tx.createdAt.slice(0, 7); // YYYY-MM

    const daily = dailyMap.get(dateOnly) || { date: dateOnly, label: dateOnly, amount: 0 };
    daily.amount += tx.amount * (tx.type === 'CREDIT' ? 1 : -1);
    dailyMap.set(dateOnly, daily);

    const monthly = monthlyMap.get(monthOnly) || {
      month: monthOnly,
      label: monthOnly,
      shifts: 0,
      amount: 0,
    };
    monthly.amount += tx.amount * (tx.type === 'CREDIT' ? 1 : -1);
    monthly.shifts += 1;
    monthlyMap.set(monthOnly, monthly);
  }

  res.json({
    availableBalance: balance,
    daily: Array.from(dailyMap.values()),
    monthly: Array.from(monthlyMap.values()),
  });
});

// POST /wallet/redeem
app.post('/wallet/redeem', requireRole('FREELANCER'), (req, res) => {
  const userId = req.user.id;
  const { method, amount } = req.body;
  const amt = Number(amount) || 0;

  const tx = {
    id: `tx-${walletTransactions.length + 1}`,
    freelancerId: userId,
    type: 'DEBIT',
    amount: amt,
    createdAt: new Date().toISOString(),
    meta: { method },
  };
  walletTransactions.push(tx);

  const payoutId = `payout-${payoutCounter++}`;
  res.status(202).json({ payoutId, status: 'PENDING' });
});

// POST /jobs/:id/location
app.post('/jobs/:id/location', requireRole('FREELANCER'), (req, res) => {
  const jobId = req.params.id;
  if (!jobs.has(jobId)) return res.status(404).json({ error: 'Job not found' });

  const payload = {
    jobId,
    lat: Number(req.body.lat),
    lng: Number(req.body.lng),
    accuracy: Number(req.body.accuracy) || null,
    updatedAt: new Date().toISOString(),
  };
  jobLocations.set(jobId, payload);
  res.json(payload);
});

// GET /jobs/:id/location
app.get('/jobs/:id/location', (req, res) => {
  const jobId = req.params.id;
  const loc = jobLocations.get(jobId);
  if (!loc) return res.status(404).json({ error: 'No location yet' });
  res.json(loc);
});

app.get('/', (req, res) => {
  res.json({ status: 'ok', message: 'KitchSort API running' });
});

app.listen(PORT, () => {
  console.log(`KitchSort API listening on http://localhost:${PORT}`);
});

