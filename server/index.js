const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const bodyParser = require('body-parser');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());
app.use(bodyParser.json());

// Simulation Utilities
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

// Root Endpoint
app.get('/', (req, res) => {
  res.json({ status: 'SUCCESS', message: 'Backend Server is Running correctly!' });
});

const SIMULATED_FAILURE_RATE = 0; // Disabled for demo stability

// Mock Routes

// 1. Aadhaar Validation (UIDAI Mock)
app.post('/api/onboarding/validate-aadhaar', async (req, res) => {
  await delay(1500); // Simulate network delay
  const { aadhaar } = req.body;

  if (!aadhaar || aadhaar.length !== 12) {
    return res.status(400).json({ status: 'ERROR', message: 'Invalid Aadhaar format' });
  }

  // Simulate random failure/success
  if (Math.random() < SIMULATED_FAILURE_RATE) {
    return res.status(503).json({ status: 'FAILURE', message: 'UIDAI Service Timeout. Please try again.' });
  }

  res.json({
    status: 'SUCCESS',
    data: {
      name: 'Amit Kumar Sharma',
      dob: '1985-06-15',
      gender: 'M',
      address: 'H.No 123, Sector 4, New Delhi'
    }
  });
});

// 2. PAN Validation (NSDL Mock)
app.post('/api/onboarding/validate-pan', async (req, res) => {
  await delay(1000);
  const { pan } = req.body;

  if (!pan) return res.status(400).json({ status: 'ERROR', message: 'PAN required' });

  res.json({
    status: 'SUCCESS',
    data: {
      isValid: true,
      nameMatchScore: 98
    }
  });
});

// 3. Form Submission (CRA Mock)
app.post('/api/onboarding/submit', async (req, res) => {
  await delay(2500); // Longer delay for submission
  const { formData } = req.body;

  // Simulate PRAN generation
  const pran = 'PRAN' + Math.floor(100000000000 + Math.random() * 900000000000);

  res.json({
    status: 'SUCCESS',
    message: 'Application Submitted Successfully',
    pran: pran,
    estimatedAllocationTime: '2 Days'
  });
});

// 4. Audit Log Ingestion
app.post('/api/audit/logs', (req, res) => {
  const logEntry = req.body;
  console.log('[SERVER AUDIT STORE]:', logEntry);
  res.status(201).json({ status: 'RECORDED' });
});

// 5. Risk Assessment Engine (AI-Driven)
app.post('/api/compliance/risk-check', async (req, res) => {
  await delay(800);
  const { formData } = req.body;
  const { personalDetails, nominee } = formData;

  let score = 100;
  const warnings = [];

  // Rule 1: Age Verification
  if (personalDetails.dob) {
    const age = new Date().getFullYear() - new Date(personalDetails.dob).getFullYear();
    if (age < 18 || age > 70) {
      score -= 30;
      warnings.push("Age is outside standard eligibility (18-70).");
    }
  }

  // Rule 2: High-Risk Location Check (Simulated)
  const highRiskPinCodes = ['110001', '400001', '700001']; // Example: Central Delhi, Mumbai, Kolkata
  if (personalDetails.pincode && highRiskPinCodes.includes(personalDetails.pincode)) {
    score -= 15;
    warnings.push("Location flagged as High-Risk Zone for fraud.");
  }

  // Rule 3: Nominee Allocation
  if (nominee.percentage !== 100) {
    score -= 10;
    warnings.push("Nominee allocation is not 100%.");
  }

  // Rule 4: Panic/Rapid Submission (Simulated based on missing optional fields)
  if (!personalDetails.email) {
    score -= 5;
    warnings.push("Missing optional contact details.");
  }

  let riskLevel = 'Low';
  if (score < 50) riskLevel = 'High';
  else if (score < 80) riskLevel = 'Medium';

  res.json({
    score,
    riskLevel,
    warnings
  });
});

// 6. Regulatory Dashboard Metrics
app.get('/api/regulatory/metrics', async (req, res) => {
  await delay(600);
  res.json({
    complianceScore: 98.5,
    activeSessions: 1420,
    totalSubmissions: 15230,
    flaggedApplications: [
      { id: 'APP001', name: 'Rajesh Kumar', risk: 'High', reason: 'Identity Mismatch' },
      { id: 'APP004', name: 'Simran Kaur', risk: 'Medium', reason: 'Duplicate PAN' },
      { id: 'APP009', name: 'Amitabh B', risk: 'High', reason: 'Age > 70' }
    ]
  });
});

// 7. Dashboard Metrics (Admin/PoP)
app.get('/api/dashboard/metrics', async (req, res) => {
  await delay(500);
  res.json({
    totalSubmissions: 12450,
    pendingKyc: 342,
    rejected: 56,
    avgProcessingTime: '4.2 Hours',
    popPerformance: [
      { name: 'PoP Delhi', submissions: 450, rejections: 12 },
      { name: 'PoP Mumbai', submissions: 380, rejections: 5 }
    ]
  });
});

// 8. Admin Applications List
app.get('/api/admin/applications', async (req, res) => {
  await delay(800);
  res.json({
    applications: [
      { id: 'APP001', name: 'Rahul Verma', pran: 'PRAN1234567890', date: '2024-02-18', status: 'kyc_verified', email: 'rahul.v@example.com' },
      { id: 'APP002', name: 'Sneha Gupta', pran: 'PRAN9876543210', date: '2024-02-18', status: 'submitted', email: 'sneha.g@example.com' },
      { id: 'APP003', name: 'Vikram Singh', pran: 'PRAN4561237890', date: '2024-02-17', status: 'pran_generated', email: 'vikram.s@example.com' },
      { id: 'APP004', name: 'Anjali Desai', pran: 'PRAN1122334455', date: '2024-02-16', status: 'rejected', email: 'anjali.d@example.com' },
      { id: 'APP005', name: 'Mohammed Ali', pran: 'PRAN5566778899', date: '2024-02-16', status: 'bank_verified', email: 'm.ali@example.com' },
      { id: 'APP006', name: 'Priya Sharma', pran: 'PRAN6677889900', date: '2024-02-15', status: 'submitted', email: 'priya.s@example.com' },
      { id: 'APP007', name: 'Arun Kumar', pran: 'PRAN7788990011', date: '2024-02-15', status: 'kyc_verified', email: 'arun.k@example.com' },
    ]
  });
});

// Start Server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
