# 🚀 Quick Start Guide

## Installation & Running the Project

### Step 1: Install Dependencies

Open PowerShell in the project directory and run:

```powershell
npm install
```

This will install all required packages:

- React 18
- React Router v6
- Axios
- KaTeX (for math formulas)
- react-katex

### Step 2: Start the Development Server

```powershell
npm start
```

The application will automatically open in your browser at:
**http://localhost:3000**

### Step 3: Test the Application

Since this is frontend-only with mock data, you can:

1. **Register**: Create a new account (mock registration)
2. **Login**: Use any credentials to login
3. **Browse Tests**: Explore available test series
4. **Take a Test**: Experience the single-question interface
5. **View Results**: Check detailed performance analysis

---

## 📋 What You Have Now

### ✅ Complete User Frontend

- 🔐 Authentication (Login, Register, Forgot Password)
- 🏠 Dashboard with test browsing
- 📝 Test taking interface (single question at a time)
- ⏱️ Section-wise timing with auto-submit
- 🌐 Bilingual support (English/Hindi)
- 📊 Results with detailed analysis
- 💳 Subscription management
- 👤 Profile and settings
- 📱 Fully responsive design

### 🎨 Design Features

- **Small font sizes** (13px base as requested)
- Clean, modern UI
- Color-coded question status
- Smooth animations
- Professional styling

### 🔌 API Integration Ready

All service files are structured to easily connect your backend APIs:

- `src/services/authService.js`
- `src/services/testService.js`
- `src/services/subscriptionService.js`

---

## 🔗 Connecting Your Backend APIs

When you're ready to connect the backend:

### 1. Update Environment Variable

Edit `.env` file:

```
REACT_APP_API_URL=http://your-backend-url/api
```

### 2. API Endpoints Expected

The frontend expects these endpoints (you can modify in service files):

**Authentication:**

- `POST /api/auth/login` - Login user
- `POST /api/auth/register` - Register new user
- `POST /api/auth/forgot-password` - Send password reset link
- `GET /api/auth/profile` - Get user profile
- `PUT /api/auth/profile` - Update user profile

**Test Series:**

- `GET /api/test-series` - Get all tests (with filters)
- `GET /api/test-series/:id` - Get test details
- `POST /api/test-series/:id/start` - Initialize test attempt
- `GET /api/test-series/:id/questions` - Get test questions
- `POST /api/test-series/:id/submit-answer` - Save answer
- `POST /api/test-series/:id/submit-section` - Submit section
- `POST /api/test-series/:id/submit-test` - Submit complete test

**Results:**

- `GET /api/results/:attemptId` - Get test result
- `GET /api/results/:testId/leaderboard` - Get leaderboard

**Subscriptions:**

- `GET /api/subscriptions/plans` - Get subscription plans
- `POST /api/subscriptions/purchase` - Purchase subscription
- `GET /api/subscriptions/my-subscription` - Get user's subscription

**User:**

- `GET /api/user/my-tests` - Get user's test attempts

### 3. Example: Updating Login API

In `src/services/authService.js`, the login function is ready:

```javascript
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

Just ensure your backend returns data in this format:

```json
{
  "token": "jwt_token_here",
  "user": {
    "id": "user_id",
    "name": "User Name",
    "email": "user@example.com",
    ...
  }
}
```

---

## 📝 Important Notes

### Current State (Mock Data)

- All authentication works with any credentials
- Test data is hardcoded in components
- No actual API calls are made yet
- Payment is UI-only (no actual processing)

### When You Connect Backend

Simply update the service functions - the entire UI will work seamlessly!

### API Response Format

The frontend expects standard REST API responses:

```json
{
  "success": true,
  "data": { ... },
  "message": "Optional message"
}
```

For errors:

```json
{
  "success": false,
  "message": "Error message"
}
```

---

## 🛠️ Building for Production

When ready to deploy:

```powershell
npm run build
```

This creates an optimized production build in the `build/` folder.

---

## 📞 Next Steps

1. ✅ **Run the project** - See it working with mock data
2. ⏳ **Provide your APIs** - Share the backend endpoints
3. 🔗 **Connect APIs** - Update service files with your endpoints
4. 🚀 **Deploy** - Build and deploy to production

---

## 🎯 Key Features to Test

1. **Login/Register** - Try the authentication flow
2. **Dashboard** - See test cards and filters
3. **Test Taking** - Experience single-question display
4. **Language Toggle** - Switch between English/Hindi
5. **Question Palette** - Color-coded status indicators
6. **Timer** - Watch the countdown (set to 60 mins for Physics section)
7. **Results** - View detailed performance analysis
8. **Subscriptions** - Check the pricing plans
9. **Profile** - Edit user information
10. **Settings** - Manage preferences

---

## ⚡ Tips

- **Font sizes are intentionally small** (13px base as requested)
- **All mock data** is in the component files for easy identification
- **API services** are in `src/services/` directory
- **Styles** are organized in `src/styles/` directory
- **Reusable components** are in `src/components/`

---

## 📧 When You Have the Backend Ready

Send me:

1. API base URL
2. Endpoint structure (if different from expected)
3. Authentication token format
4. Any specific data structure requirements

I'll help integrate them quickly!

---

**Happy Testing! 🎉**
