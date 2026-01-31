# Campusorbit Pro - API Integration Guide

This guide outlines the API integration points and ready-to-connect endpoints for Campusorbit Pro.

## Architecture Overview

The application is structured with mock data that can be easily replaced with real API calls. All integration points are clearly marked with comments.

## Payment Gateway Integration

### Razorpay Integration
**Location**: `/app/erp/finance/page.tsx`

**Endpoints to Connect**:
```javascript
// Create payment order
POST /api/payments/razorpay/create-order
Request: { amount, currency, description, studentId }
Response: { orderId, amount, currency }

// Verify payment
POST /api/payments/razorpay/verify
Request: { orderId, paymentId, signature }
Response: { status: 'success|failed', transactionId }

// Get payment history
GET /api/payments/razorpay/history?studentId={id}
Response: [{ id, amount, date, status }]
```

**Implementation**:
```typescript
// Replace mock payment display with API call
const createPayment = async (amount: number) => {
  const response = await fetch('/api/payments/razorpay/create-order', {
    method: 'POST',
    body: JSON.stringify({ amount, studentId: user.id })
  })
  // ... handle response
}
```

### PayU Integration
**Location**: `/app/erp/finance/page.tsx`

**Endpoints to Connect**:
```javascript
POST /api/payments/payu/create-transaction
Request: { amount, studentId, email, phone }
Response: { transactionId, redirectUrl }

GET /api/payments/payu/status/{transactionId}
Response: { status: 'success|failed|pending', amount }
```

## Location & GPS Integration

### Google Maps API
**Location**: `/app/erp/operations/page.tsx`

**Endpoints to Connect**:
```javascript
// Get live vehicle location
GET /api/transport/vehicles/{busId}/location
Response: { latitude, longitude, speed, heading }

// Get route polyline
GET /api/transport/routes/{routeId}
Response: { polyline, waypoints, distance, duration }

// Send alert to parent
POST /api/notifications/alert
Request: { parentId, busId, message, alertType }
Response: { status: 'sent', notificationId }
```

**Implementation**:
```typescript
import { Loader } from '@react-google-maps/api'

const GoogleMapComponent = () => {
  const [buses, setBuses] = useState([])
  
  useEffect(() => {
    // Replace mock data with API
    const fetchBuses = async () => {
      const res = await fetch('/api/transport/vehicles')
      const data = await res.json()
      setBuses(data)
    }
  }, [])
}
```

### Geolocation Services
**Required Libraries**:
```bash
npm install @react-google-maps/api google-map-react
```

## Authentication & Authorization

### NextAuth.js Integration
**Location**: `/lib/auth-context.tsx`

**Setup Steps**:
```bash
npm install next-auth
```

**Create `/api/auth/[...nextauth].ts`**:
```typescript
import NextAuth from "next-auth"
import GoogleProvider from "next-auth/providers/google"

export const authOptions = {
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_ID || "",
      clientSecret: process.env.GOOGLE_SECRET || "",
    }),
  ],
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.role = user.role // Map to your role system
      }
      return token
    },
    async session({ session, token }) {
      session.user.role = token.role
      return session
    },
  },
}

export default NextAuth(authOptions)
```

**Update Context**:
```typescript
// In /lib/auth-context.tsx
import { useSession, signIn, signOut } from "next-auth/react"

export function useAuth() {
  const { data: session } = useSession()
  
  return {
    user: session?.user,
    role: session?.user?.role,
    login: () => signIn(),
    logout: () => signOut(),
  }
}
```

## Database Integration

### PostgreSQL/Supabase Setup
**Install Prisma**:
```bash
npm install @prisma/client
npm install -D prisma
npx prisma init
```

**Create Schema** (schema.prisma):
```prisma
datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

model Student {
  id        String     @id @default(cuid())
  name      String
  email     String     @unique
  phone     String?
  
  fees      Fee[]
  grades    Grade[]
  attendance Attendance[]
}

model Fee {
  id        String   @id @default(cuid())
  studentId String
  student   Student  @relation(fields: [studentId], references: [id])
  amount    Int
  dueDate   DateTime
  status    String   // paid, pending, overdue
  createdAt DateTime @default(now())
}

// ... other models
```

**API Route for Fees**:
```typescript
// /app/api/students/[id]/fees/route.ts
import { prisma } from '@/lib/prisma'

export async function GET(
  request: Request,
  { params }: { params: { id: string } }
) {
  const fees = await prisma.fee.findMany({
    where: { studentId: params.id }
  })
  return Response.json(fees)
}
```

## Email & Notifications

### SendGrid Integration
**Install**:
```bash
npm install @sendgrid/mail
```

**Create Email Service**:
```typescript
// /lib/email.ts
import sgMail from '@sendgrid/mail'

sgMail.setApiKey(process.env.SENDGRID_API_KEY!)

export async function sendFeeReminder(email: string, amount: number) {
  await sgMail.send({
    to: email,
    from: 'noreply@campusorbit.edu',
    subject: 'Fee Payment Reminder',
    html: `<p>Your fee of ₹${amount} is due.</p>`,
  })
}
```

### SMS Notifications (Twilio)
**Install**:
```bash
npm install twilio
```

**Create SMS Service**:
```typescript
// /lib/sms.ts
import { Twilio } from 'twilio'

const client = new Twilio(
  process.env.TWILIO_ACCOUNT_SID,
  process.env.TWILIO_AUTH_TOKEN
)

export async function sendSmsAlert(phone: string, message: string) {
  await client.messages.create({
    body: message,
    from: process.env.TWILIO_PHONE_NUMBER,
    to: phone,
  })
}
```

## Biometric & Attendance

### Biometric Device Integration
**REST API Endpoints**:
```javascript
// Get attendance logs from biometric device
GET /api/attendance/device/{deviceId}/logs?date={YYYY-MM-DD}
Response: [
  { userId: 'emp-1', checkIn: '09:00', checkOut: '17:30' }
]

// Mark attendance
POST /api/attendance/mark
Request: { userId, status: 'present|absent|late', date }
Response: { status: 'success', attendanceId }

// Get monthly report
GET /api/attendance/report?userId={id}&month={month}
Response: { total: 20, present: 18, absent: 2, percentage: 90 }
```

**Implementation**:
```typescript
async function syncBiometricData() {
  const response = await fetch(
    '/api/attendance/device/gate-1/logs?date=2024-11-15'
  )
  const logs = await response.json()
  // Process and save to database
}
```

## AI & ChatGPT Integration

### OpenAI Integration
**Install**:
```bash
npm install openai
```

**Create AI Service**:
```typescript
// /lib/ai.ts
import OpenAI from "openai"

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
})

export async function generateLessonPlan(topic: string, grade: string) {
  const completion = await openai.chat.completions.create({
    model: "gpt-4",
    messages: [
      {
        role: "user",
        content: `Create a lesson plan for ${topic} for grade ${grade}`
      }
    ],
  })
  return completion.choices[0].message.content
}

export async function evaluateExam(examText: string, correctAnswers: string[]) {
  const completion = await openai.chat.completions.create({
    model: "gpt-4",
    messages: [
      {
        role: "user",
        content: `Grade this exam: ${examText}\nCorrect answers: ${correctAnswers}`
      }
    ],
  })
  return completion.choices[0].message.content
}
```

**Use in LMS**:
```typescript
// /app/lms/ai-tools/page.tsx
const handleExamEvaluation = async (examFile) => {
  const text = await extractTextFromImage(examFile)
  const evaluation = await generateExamGrade(text)
  setResult(evaluation)
}
```

## Analytics Integration

### Mixpanel/Amplitude
**Install**:
```bash
npm install @react-amplitude/analytics
```

**Setup**:
```typescript
import { useAmplitude } from '@react-amplitude/analytics'

export function useAnalytics() {
  const { track } = useAmplitude()

  return {
    trackFeePaid: (amount) => track('fee_paid', { amount }),
    trackAssignmentSubmitted: (courseId) => 
      track('assignment_submitted', { courseId }),
    trackCourseEnrolled: (courseId) => 
      track('course_enrolled', { courseId }),
  }
}
```

## SMS/Email Campaign Integration

### Mailchimp Integration
**Install**:
```bash
npm install @mailchimp/mailchimp_marketing
```

**Create Campaign Service**:
```typescript
// /lib/mailchimp.ts
import mailchimp from "@mailchimp/mailchimp_marketing"

mailchimp.setConfig({
  apiKey: process.env.MAILCHIMP_API_KEY,
  server: process.env.MAILCHIMP_SERVER,
})

export async function addToNewsletter(email: string, name: string) {
  await mailchimp.lists.addListMember(process.env.MAILCHIMP_LIST_ID!, {
    email_address: email,
    status: "subscribed",
    merge_fields: { FNAME: name }
  })
}

export async function sendCampaign(
  listId: string,
  campaignName: string,
  subject: string,
  content: string
) {
  // Create and send campaign
}
```

## Video Conferencing Integration

### Zoom API
**Install**:
```bash
npm install zoom-sdk
```

**Create Meeting**:
```typescript
// /app/api/meetings/create/route.ts
import axios from 'axios'

export async function POST(request: Request) {
  const { topic, startTime, duration } = await request.json()

  const response = await axios.post(
    'https://api.zoom.us/v2/users/me/meetings',
    {
      topic,
      start_time: startTime,
      duration,
      settings: {
        host_video: true,
        participant_video: true,
      }
    },
    {
      headers: {
        'Authorization': `Bearer ${process.env.ZOOM_ACCESS_TOKEN}`,
        'Content-Type': 'application/json'
      }
    }
  )

  return Response.json(response.data)
}
```

## Environment Variables Template

Create `.env.local`:
```env
# Database
DATABASE_URL=postgresql://user:password@localhost:5432/campusorbit

# Authentication
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your-secret-key
GOOGLE_ID=your-google-id
GOOGLE_SECRET=your-google-secret

# Payments
RAZORPAY_KEY_ID=your-key-id
RAZORPAY_KEY_SECRET=your-key-secret
PAYU_MERCHANT_KEY=your-merchant-key

# Email/SMS
SENDGRID_API_KEY=your-sendgrid-key
TWILIO_ACCOUNT_SID=your-account-sid
TWILIO_AUTH_TOKEN=your-auth-token
TWILIO_PHONE_NUMBER=+1234567890

# Maps & Location
GOOGLE_MAPS_API_KEY=your-maps-key

# AI
OPENAI_API_KEY=your-openai-key

# Analytics
AMPLITUDE_API_KEY=your-amplitude-key
MIXPANEL_TOKEN=your-mixpanel-token

# Biometric Device
BIOMETRIC_API_URL=http://biometric-device-ip:port

# Video
ZOOM_CLIENT_ID=your-zoom-id
ZOOM_CLIENT_SECRET=your-zoom-secret
ZOOM_ACCESS_TOKEN=your-access-token

# Marketplace
VEDANTU_API_KEY=your-vedantu-key
```

## Testing Integration Points

### Mock API Testing
```typescript
// test/api.test.ts
import { render, waitFor } from '@testing-library/react'
import { DashboardPage } from '@/app/dashboard/page'

jest.mock('fetch')

test('loads fee data from API', async () => {
  global.fetch = jest.fn(() =>
    Promise.resolve({
      json: () => Promise.resolve([
        { id: 'fee-1', amount: 1500, status: 'paid' }
      ])
    })
  )

  render(<DashboardPage />)
  await waitFor(() => {
    expect(fetch).toHaveBeenCalledWith('/api/fees')
  })
})
```

## Security Best Practices

1. **Never commit secrets**: Use `.env.local` (already in `.gitignore`)
2. **Rate limiting**: Implement on all endpoints
3. **CORS handling**: Configure based on domain
4. **Input validation**: Validate all API inputs with Zod
5. **Error handling**: Don't expose stack traces to clients

## Deployment Considerations

### Environment-specific configs:
```typescript
// /lib/config.ts
export const API_BASE_URL = 
  process.env.NODE_ENV === 'production'
    ? process.env.NEXT_PUBLIC_API_PROD
    : process.env.NEXT_PUBLIC_API_DEV
```

### Vercel Deployment:
Add environment variables in Vercel dashboard under Settings → Environment Variables

## Documentation & Support

For detailed API documentation:
1. Razorpay: https://razorpay.com/docs/api/
2. Twilio: https://www.twilio.com/docs/
3. SendGrid: https://docs.sendgrid.com/
4. OpenAI: https://platform.openai.com/docs/
5. Google Maps: https://developers.google.com/maps

---

All integration points are clearly marked in the codebase with `// TODO: Connect to API` comments. Replace mock data fetch calls with actual API endpoints following this guide.
