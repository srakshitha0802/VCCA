import 'dotenv/config'
import express from 'express'
import fs from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const rootDir = path.resolve(__dirname, '..')
const dataDir = path.join(rootDir, 'data')
const enquiriesFile = path.join(dataDir, 'enquiries.json')

const app = express()
const PORT = Number(process.env.PORT) || 3001

app.use(express.json({ limit: '64kb' }))

// Simple in-memory rate limiting per IP to prevent abuse
const submissionTimestamps = new Map()
const RATE_LIMIT_WINDOW_MS = 60_000
const RATE_LIMIT_MAX = 8

function checkRateLimit(ip) {
  const now = Date.now()
  const recent = (submissionTimestamps.get(ip) || []).filter(
    (ts) => now - ts < RATE_LIMIT_WINDOW_MS,
  )
  if (recent.length >= RATE_LIMIT_MAX) {
    return false
  }
  recent.push(now)
  submissionTimestamps.set(ip, recent)
  return true
}

function sanitizeText(value, maxLength = 500) {
  if (typeof value !== 'string') return ''
  return value.trim().replace(/\s+/g, ' ').slice(0, maxLength)
}

function validateEnquiry(body) {
  const errors = {}

  const studentName = sanitizeText(body.studentName, 100)
  const parentName = sanitizeText(body.parentName, 100)
  const mobile = sanitizeText(body.mobile, 20)
  const email = sanitizeText(body.email, 120)
  const interestedCourse = sanitizeText(body.interestedCourse, 120)
  const currentClass = sanitizeText(body.currentClass, 100)
  const preferredMode = sanitizeText(body.preferredMode, 60)
  const message = sanitizeText(body.message, 1000)

  if (studentName.length < 2) {
    errors.studentName = 'Please enter the student’s full name.'
  }
  if (parentName.length < 2) {
    errors.parentName = 'Please enter the parent or guardian’s name.'
  }

  const digitsOnly = mobile.replace(/\D/g, '')
  if (digitsOnly.length < 10 || digitsOnly.length > 13) {
    errors.mobile = 'Please enter a valid 10-digit mobile number.'
  }

  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = 'Please enter a valid email address or leave it blank.'
  }

  if (!interestedCourse) {
    errors.interestedCourse = 'Please select a course or programme of interest.'
  }

  if (!currentClass) {
    errors.currentClass = 'Please specify the student’s current class or education level.'
  }

  if (!preferredMode) {
    errors.preferredMode = 'Please select a preferred learning mode.'
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
    cleaned: {
      studentName,
      parentName,
      mobile,
      email,
      interestedCourse,
      currentClass,
      preferredMode,
      message,
    },
  }
}

async function saveEnquiryToStore(record) {
  await fs.mkdir(dataDir, { recursive: true })
  let existing = []
  try {
    const raw = await fs.readFile(enquiriesFile, 'utf8')
    const parsed = JSON.parse(raw)
    if (Array.isArray(parsed)) existing = parsed
  } catch {
    existing = []
  }
  existing.push(record)
  await fs.writeFile(enquiriesFile, JSON.stringify(existing, null, 2), 'utf8')
}

async function forwardEnquiryIfConfigured(record) {
  const webhookUrl = process.env.ENQUIRY_WEBHOOK_URL
  if (webhookUrl) {
    try {
      await fetch(webhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(record),
      })
    } catch (err) {
      console.error('[Enquiry Webhook] Forwarding failed:', err?.message || err)
    }
  }

  const web3FormsKey = process.env.WEB3FORMS_ACCESS_KEY
  if (web3FormsKey) {
    try {
      await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          access_key: web3FormsKey,
          subject: `New Admission Enquiry (${record.referenceId}) - ${record.studentName}`,
          from_name: 'Vision Classes & Computer Academy Website',
          ...record,
        }),
      })
    } catch (err) {
      console.error('[Web3Forms] Forwarding failed:', err?.message || err)
    }
  }
}

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', service: 'vision-classes-enquiry-api' })
})

app.post('/api/enquiry', async (req, res) => {
  const clientIp = req.ip || 'unknown'
  if (!checkRateLimit(clientIp)) {
    return res.status(429).json({
      success: false,
      message: 'Too many submissions in a short period. Please wait a minute or call +91 98338 82256.',
    })
  }

  const { isValid, errors, cleaned } = validateEnquiry(req.body || {})
  if (!isValid) {
    return res.status(400).json({
      success: false,
      message: 'Please review the highlighted fields and try again.',
      errors,
    })
  }

  const randomCode = Math.floor(1000 + Math.random() * 9000)
  const referenceId = `VCCA-${new Date().getFullYear()}-${randomCode}`

  const record = {
    referenceId,
    submittedAt: new Date().toISOString(),
    ...cleaned,
  }

  try {
    await saveEnquiryToStore(record)
    await forwardEnquiryIfConfigured(record)

    return res.status(201).json({
      success: true,
      referenceId,
      message:
        'Thank you for your enquiry. Our academic counsellor will contact you shortly on the provided number.',
    })
  } catch (err) {
    console.error('[Enquiry API] Storage error:', err)
    return res.status(500).json({
      success: false,
      message:
        'We could not record your enquiry right now. Please call us directly at +91 98338 82256.',
    })
  }
})

// Serve static production build when present
const distDir = path.join(rootDir, 'dist')
app.use(express.static(distDir))
app.get('/{*splat}', async (_req, res, next) => {
  try {
    await fs.access(path.join(distDir, 'index.html'))
    res.sendFile(path.join(distDir, 'index.html'))
  } catch {
    next()
  }
})

app.listen(PORT, () => {
  console.log(`Vision Classes enquiry server running on http://localhost:${PORT}`)
})
