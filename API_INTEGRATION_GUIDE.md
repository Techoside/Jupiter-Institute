# 🔌 API Integration Guide

This document explains how to connect your backend APIs to the frontend.

## 📍 Current Status

- ✅ Frontend is complete and working with **mock data**
- ✅ All service functions are structured and ready
- ⏳ Waiting for your backend API endpoints

## 🎯 What I Need From You

### 1. Backend API Base URL

Example: `https://api.yourdomain.com/api` or `https://api.jupiterinstitution.com/api`

### 2. API Endpoints List

Share the exact endpoints you've created. Expected format:

```
Authentication:
- POST /auth/login
- POST /auth/register
- POST /auth/forgot-password
- GET /auth/profile
- PUT /auth/profile

Tests:
- GET /test-series
- GET /test-series/:id
- POST /test-series/:id/start
... (and so on)
```

### 3. Request/Response Format Examples

For each critical endpoint, provide:

**Example for Login:**

```json
// Request
POST /auth/login
{
  "email": "user@example.com",
  "password": "password123"
}

// Response
{
  "success": true,
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "123",
    "name": "John Doe",
    "email": "user@example.com",
    "phone": "9876543210"
  }
}
```

### 4. Authentication Method

- JWT Token in headers? (`Authorization: Bearer <token>`)
- Session cookies?
- Other?

### 5. Error Response Format

How do you send errors?

```json
// Example
{
  "success": false,
  "message": "Invalid credentials",
  "errors": { ... } // optional
}
```

---

## 📋 Service Files to Update

Once you provide the API details, I'll update these files:

### 1. `src/services/authService.js`

Functions to update:

- `login()` - User authentication
- `register()` - New user registration
- `forgotPassword()` - Password reset
- `getProfile()` - Fetch user data
- `updateProfile()` - Update user info
- `changePassword()` - Change password

### 2. `src/services/testService.js`

Functions to update:

- `getAllTests()` - Fetch test list with filters
- `getTestDetails()` - Get single test details
- `startTest()` - Initialize test attempt
- `getTestQuestions()` - Fetch questions for test
- `submitAnswer()` - Save single answer
- `submitSection()` - Submit section
- `submitTest()` - Final test submission
- `getResult()` - Fetch result
- `getLeaderboard()` - Get rankings
- `getMyTests()` - User's test history

### 3. `src/services/subscriptionService.js`

Functions to update:

- `getPlans()` - Fetch subscription plans
- `getMySubscription()` - User's active subscription
- `purchaseSubscription()` - Buy subscription
- `cancelSubscription()` - Cancel subscription

---

## 🔧 How Integration Works

### Example: Integrating Login API

**Current (Mock) Code:**

```javascript
// src/services/authService.js
login: async (credentials) => {
  try {
    const response = await api.post("/auth/login", credentials);
    const { token, user } = response.data;

    setAuthToken(token);
    setUserData(user);

    return { success: true, user };
  } catch (error) {
    return {
      success: false,
      message: error.response?.data?.message || "Login failed.",
    };
  }
};
```

**What Happens:**

1. User enters email/password in Login page
2. `authService.login()` is called
3. API request is sent to your backend
4. Response is received and processed
5. Token is stored in localStorage
6. User is redirected to dashboard

**No Changes Needed in UI Components!**

The Login component (`src/pages/auth/Login.js`) already calls the service correctly. Once the service function returns real data, everything works!

---

## 📊 Data Models Expected

### User Object

```javascript
{
  id: string,
  name: string,
  email: string,
  phone: string,
  city?: string,
  state?: string,
  // Add any other fields you have
}
```

### Test Series Object

```javascript
{
  id: string,
  name: string,
  description: string,
  type: 'free' | 'premium',
  difficulty: 'easy' | 'medium' | 'hard',
  duration: number, // in minutes
  totalQuestions: number,
  totalMarks: number,
  attemptsAllowed: number,
  sections: [
    {
      id: string,
      name: string,
      duration: number, // in minutes
      questionsCount: number,
      positiveMarks: number,
      negativeMarks: number
    }
  ],
  instructions: string[],
  published: boolean
}
```

### Question Object

```javascript
{
  id: string,
  sectionId: string,
  questionNumber: number,
  questionText: {
    english: string,
    hindi: string
  },
  hasImage: boolean,
  imageUrl?: string,
  options: [
    {
      id: 'a' | 'b' | 'c' | 'd',
      text: {
        english: string,
        hindi: string
      }
    }
  ],
  correctOption: string, // Only sent in results
  explanation: {
    english: string,
    hindi: string
  }
}
```

### Test Attempt Object

```javascript
{
  id: string, // attemptId
  testId: string,
  userId: string,
  startTime: Date,
  endTime?: Date,
  currentSection: number,
  responses: {
    [questionId]: {
      selectedOption: string,
      isMarkedForReview: boolean,
      timeSpent: number,
      isVisited: boolean
    }
  },
  status: 'ongoing' | 'completed'
}
```

### Result Object

```javascript
{
  testId: string,
  attemptId: string,
  testName: string,
  attemptDate: Date,
  totalMarks: number,
  obtainedMarks: number,
  totalQuestions: number,
  correct: number,
  incorrect: number,
  unattempted: number,
  rank: number,
  totalParticipants: number,
  percentile: number,
  timeTaken: number, // in minutes
  sectionWise: [
    {
      name: string,
      correct: number,
      incorrect: number,
      unattempted: number,
      marks: number
    }
  ],
  questions: [
    {
      id: string,
      number: number,
      question: string, // or full question object
      yourAnswer: string,
      correctAnswer: string,
      isCorrect: boolean,
      marks: number,
      explanation: string
    }
  ]
}
```

### Subscription Plan Object

```javascript
{
  id: string,
  name: string,
  duration: string, // "1 Month", "3 Months"
  price: number,
  originalPrice: number,
  features: string[],
  popular?: boolean
}
```

---

## ⚙️ Environment Configuration

Update `.env` file:

```
REACT_APP_API_URL=https://your-backend-url.com/api
```

Then restart the dev server:

```powershell
npm start
```

---

## 🧪 Testing After Integration

### Test Checklist:

- [ ] Login with real credentials
- [ ] Register new user
- [ ] Fetch and display real test data
- [ ] Start a test and get questions from backend
- [ ] Submit answers and verify they're saved
- [ ] Submit test and get real results
- [ ] View leaderboard with actual data
- [ ] Purchase subscription (if payment integrated)
- [ ] Update profile information
- [ ] All error messages display correctly

---

## 🚨 Common Issues & Solutions

### Issue 1: CORS Errors

**Problem:** Browser blocks requests to backend
**Solution:** Configure CORS in your backend:

```javascript
// Express.js example
app.use(
  cors({
    origin: "http://localhost:3000",
    credentials: true,
  })
);
```

### Issue 2: 401 Unauthorized

**Problem:** Token not being sent
**Solution:** Check token storage in localStorage

```javascript
// Browser console
localStorage.getItem("authToken");
```

### Issue 3: Data Format Mismatch

**Problem:** Frontend expects different data structure
**Solution:** Either:

1. Modify backend to match expected format, OR
2. Transform data in service files

Example transformation:

```javascript
// If backend returns different format
const response = await api.get("/tests");
const transformedData = response.data.map((test) => ({
  id: test._id,
  name: test.title,
  // ... transform fields
}));
return { success: true, data: transformedData };
```

---

## 📞 Integration Support

Once you share your API details, I can:

1. ✅ Update all service files
2. ✅ Add any data transformations needed
3. ✅ Handle specific error cases
4. ✅ Test the integration
5. ✅ Fix any compatibility issues

---

## 📝 Quick Integration Steps

1. **Share API Details** (endpoints, formats, auth method)
2. **I Update Service Files** (Usually takes 30-60 mins)
3. **You Test** (Login, take test, view results)
4. **We Fix Issues** (If any data format mismatches)
5. **Production Ready!** ✨

---

## 🎯 Priority Order for API Integration

If you want to integrate gradually:

### Phase 1 (Core Functionality)

1. Authentication (login, register)
2. Get test list
3. Get test details

### Phase 2 (Test Taking)

4. Start test
5. Get questions
6. Submit answers
7. Submit test

### Phase 3 (Results & More)

8. Get results
9. Get leaderboard
10. Subscription APIs

---

**I'm ready to integrate as soon as you share the API details! 🚀**
