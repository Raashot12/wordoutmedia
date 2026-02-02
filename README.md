# Full Stack Developer Test - Part 2: Backend API

## 🚀 Project Overview
A complete REST API solution for email subscription with a modern Next.js frontend.

## ✅ What's Built

### API Endpoint
- **POST `/api/subscribe`**
  - Accepts: `{ "email": "user@example.com" }`
  - Validates email format using regex
  - Stores emails in in-memory Set (prevents duplicates)
  - Returns: Success/error messages with appropriate HTTP status codes

- **GET `/api/subscribe`**
  - Returns current subscriber count
  - Useful for testing and monitoring

### Frontend Pages
1. **Homepage** (`/`)
   - Hero section with compelling headline
   - Services section (3 cards)
   - Call-to-action section
   - Fully mobile responsive
   - Modern gradient design

2. **Subscribe Page** (`/subscribe`)
   - Email signup form with validation
   - Real-time feedback (success/error messages)
   - Loading states
   - Mobile responsive design
   - Clean, modern UI with Tailwind CSS

## 🛠️ Tech Stack
- **Framework**: Next.js 15 (with App Router)
- **Runtime**: Node.js
- **Language**: TypeScript
- **Styling**: Tailwind CSS 4
- **API**: Next.js API Routes (REST)
- **Data Storage**: In-memory (Set)

## 🧪 How to Test

### 1. Start the Development Server
```bash
cd my-app
npm run dev
```
Server runs at: http://localhost:3000

### 2. Test the Frontend
- Visit http://localhost:3000 - See the homepage
- Click "Subscribe" button or visit http://localhost:3000/subscribe
- Enter an email and submit the form
- Try invalid emails to see validation
- Try the same email twice to see duplicate prevention

### 3. Test the API Directly
```bash
# Subscribe a new email
curl -X POST http://localhost:3000/api/subscribe \
  -H "Content-Type: application/json" \
  -d '{"email": "test@example.com"}'

# Expected response:
# {"success":true,"message":"Successfully subscribed!","email":"test@example.com"}

# Try duplicate subscription
curl -X POST http://localhost:3000/api/subscribe \
  -H "Content-Type: application/json" \
  -d '{"email": "test@example.com"}'

# Expected response:
# {"success":false,"message":"This email is already subscribed"}

# Test invalid email
curl -X POST http://localhost:3000/api/subscribe \
  -H "Content-Type: application/json" \
  -d '{"email": "not-an-email"}'

# Expected response:
# {"success":false,"message":"Invalid email format"}

# Get subscriber count
curl http://localhost:3000/api/subscribe

# Expected response:
# {"success":true,"subscriberCount":1}
```

## 📋 Features Implemented

✅ REST API with POST endpoint  
✅ Email validation (format checking)  
✅ In-memory data storage  
✅ Duplicate prevention  
✅ Proper HTTP status codes (200, 201, 400, 409, 500)  
✅ Error handling  
✅ Frontend form with validation  
✅ Loading states  
✅ Success/error message display  
✅ Mobile responsive design  
✅ Clean, modern UI  
✅ TypeScript for type safety  

## 📁 Project Structure
```
my-app/
├── src/
│   └── app/
│       ├── api/
│       │   └── subscribe/
│       │       └── route.ts          # API endpoint
│       ├── subscribe/
│       │   └── page.tsx              # Subscription form page
│       ├── page.tsx                  # Homepage
│       ├── layout.tsx
│       └── globals.css
├── package.json
└── README-TEST.md                    # This file
```

## 🎯 API Response Examples

### Success (201)
```json
{
  "success": true,
  "message": "Successfully subscribed!",
  "email": "user@example.com"
}
```

### Validation Error (400)
```json
{
  "success": false,
  "message": "Invalid email format"
}
```

### Duplicate (409)
```json
{
  "success": false,
  "message": "This email is already subscribed"
}
```

### Server Error (500)
```json
{
  "success": false,
  "message": "Internal server error"
}
```

## 💡 What Could Be Improved With More Time

1. **Database Integration**
   - Replace in-memory storage with PostgreSQL/MongoDB
   - Add timestamps for each subscription
   - Implement unsubscribe functionality

2. **Email Service**
   - Integrate SendGrid/Mailchimp for confirmation emails
   - Add double opt-in verification
   - Send welcome email to subscribers

3. **Advanced Features**
   - Admin dashboard to view all subscribers
   - Export subscribers to CSV
   - Rate limiting to prevent spam
   - Email verification before subscription
   - User preferences (frequency, topics)

4. **Testing**
   - Unit tests for API endpoints
   - Integration tests
   - E2E tests with Playwright/Cypress

5. **Production Readiness**
   - Environment variables for configuration
   - Logging with Winston/Pino
   - Monitoring and analytics
   - GDPR compliance features
   - Security headers and CORS configuration

## ⏱️ Time Taken
Approximately 45 minutes to build the complete solution.

## 👨‍💻 Comfort Level
**Very Comfortable** (9/10)
- Next.js and React are core strengths
- TypeScript ensures code quality
- Tailwind CSS for rapid UI development
- REST API design is straightforward
- Could easily extend to production-level features

## 📸 Screenshots
The application features:
- A beautiful gradient homepage with hero, services, and CTA sections
- A clean subscription form with real-time validation
- Professional error/success messaging
- Full mobile responsiveness

---

**Built with Next.js 15, TypeScript, and Tailwind CSS**
