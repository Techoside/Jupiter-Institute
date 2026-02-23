# Test Series Platform - User Frontend

A complete React-based user interface for an online test series platform with features like test taking, results analysis, subscriptions, and more.

## 🚀 Features

### Authentication

- ✅ User Login with validation
- ✅ User Registration with password strength indicator
- ✅ Forgot Password functionality
- ✅ Protected routes for authenticated users

### Dashboard & Test Browsing

- ✅ User dashboard with statistics
- ✅ Browse all available test series
- ✅ Filter by type (Free/Premium) and difficulty
- ✅ Search functionality
- ✅ Test cards with detailed information

### Test Taking Interface

- ✅ **Single question display** (one question at a time)
- ✅ **Section-wise timing** with auto-submit
- ✅ **Bilingual support** (English/Hindi toggle)
- ✅ Question palette with color-coded status
- ✅ Mark for review functionality
- ✅ Timer with warnings
- ✅ Auto-save responses
- ✅ Section transition modals
- ✅ Clear response option
- ✅ Navigation between questions

### Results & Analysis

- ✅ Instant results after test submission
- ✅ Detailed score breakdown
- ✅ Section-wise performance
- ✅ Question-wise review with explanations
- ✅ Correct/incorrect answer comparison
- ✅ Rank and percentile display
- ✅ Filter questions by status

### Subscription Management

- ✅ Multiple subscription plans
- ✅ Plan comparison
- ✅ Payment modal (UI ready for gateway integration)
- ✅ Premium test access control

### User Profile & Settings

- ✅ Profile management
- ✅ Update personal information
- ✅ User statistics display
- ✅ Notification preferences
- ✅ Privacy settings
- ✅ Language preferences

### Additional Features

- ✅ My Tests page (attempted/available)
- ✅ Responsive design (mobile/tablet/desktop)
- ✅ Loading states and spinners
- ✅ Error handling
- ✅ Modal components
- ✅ Reusable components
- ✅ Context-based state management

## 📁 Project Structure

```
testseries-user/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Footer.js
│   │   ├── LoadingSpinner.js
│   │   ├── Modal.js
│   │   ├── Navbar.js
│   │   ├── ProtectedRoute.js
│   │   ├── QuestionPalette.js
│   │   ├── TestCard.js
│   │   └── Timer.js
│   ├── context/
│   │   ├── AuthContext.js
│   │   └── TestContext.js
│   ├── pages/
│   │   ├── auth/
│   │   │   ├── ForgotPassword.js
│   │   │   ├── Login.js
│   │   │   └── Register.js
│   │   ├── Dashboard.js
│   │   ├── MyTests.js
│   │   ├── Profile.js
│   │   ├── Results.js
│   │   ├── Settings.js
│   │   ├── Subscriptions.js
│   │   ├── TestDetails.js
│   │   └── TestInterface.js
│   ├── services/
│   │   ├── api.js
│   │   ├── authService.js
│   │   ├── subscriptionService.js
│   │   └── testService.js
│   ├── styles/
│   │   ├── auth.css
│   │   ├── components.css
│   │   ├── dashboard.css
│   │   ├── global.css
│   │   └── test.css
│   ├── utils/
│   │   ├── constants.js
│   │   ├── helpers.js
│   │   └── validators.js
│   ├── App.css
│   ├── App.js
│   ├── index.css
│   └── index.js
├── .env
├── .gitignore
├── package.json
├── PROJECT_REQUIREMENTS.md
└── README.md
```

## 🛠️ Installation & Setup

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Steps

1. **Install Dependencies**

```bash
npm install
```

2. **Configure Environment**
   Create a `.env` file in the root directory (already created):

```
REACT_APP_API_URL=https://api.jupiterinstitution.com/api
```

3. **Start Development Server**

```bash
npm start
```

The application will open at [http://localhost:3000](http://localhost:3000)

4. **Build for Production**

```bash
npm run build
```

## 🔑 Key Features Explained

### Test Taking Flow

1. User selects a test from dashboard
2. Views test details and instructions
3. Clicks "Start Test"
4. **Sees ONE question at a time** (core requirement)
5. Selects answer from 4 options (A, B, C, D)
6. Can mark question for review
7. Navigates using "Save & Next" or question palette
8. Section timer counts down
9. Auto-submit when section time expires
10. Moves to next section or final submission
11. Views instant results with analysis

### Bilingual Support

- Toggle button in test header
- Switches between English and Hindi
- All question text and options available in both languages
- Math formulas rendered with KaTeX

### Question Status Indicators

- **Green**: Answered
- **Red**: Not Answered (but visited)
- **Orange**: Marked for Review
- **Purple**: Answered & Marked
- **Gray**: Not Visited

## 🎨 Design System

### Colors

- **Primary**: #4F46E5 (Indigo)
- **Success**: #22C55E (Green)
- **Error**: #EF4444 (Red)
- **Warning**: #F59E0B (Orange)
- **Background**: #F9FAFB

### Typography

- **Font Family**: Inter
- **Base Size**: 13px (smaller as requested)
- **Headings**: 600-700 weight

## 🔌 API Integration

All API services are structured and ready to connect to your backend:

### Authentication APIs

- `POST /api/auth/login`
- `POST /api/auth/register`
- `POST /api/auth/forgot-password`
- `GET /api/auth/profile`
- `PUT /api/auth/profile`

### Test APIs

- `GET /api/test-series` - Get all tests
- `GET /api/test-series/:id` - Get test details
- `POST /api/test-series/:id/start` - Start test
- `GET /api/test-series/:id/questions` - Get questions
- `POST /api/test-series/:id/submit-answer` - Submit answer
- `POST /api/test-series/:id/submit-test` - Submit complete test

### Results APIs

- `GET /api/results/:attemptId` - Get result
- `GET /api/results/:testId/leaderboard` - Get leaderboard

### Subscription APIs

- `GET /api/subscriptions/plans` - Get plans
- `POST /api/subscriptions/purchase` - Purchase subscription
- `GET /api/subscriptions/my-subscription` - Get user subscription

## 📝 Mock Data

Currently, the app uses mock data for demonstration. Once you provide the actual API endpoints, simply update the service files in `src/services/` directory.

## 🚦 Testing the Application

### Default Test User (for development)

The app is configured to work with mock authentication. You can enter any credentials to login during development.

### Testing Flow

1. Register/Login
2. Browse tests on dashboard
3. Click on any test to view details
4. Start a test to experience the interface
5. Answer questions, use language toggle
6. Mark questions for review
7. Submit test to view results

## 🔧 Customization

### Changing Colors

Edit `src/styles/global.css` - modify CSS variables under `:root`

### Adding New Pages

1. Create page component in `src/pages/`
2. Add route in `src/App.js`
3. Add navigation link in `src/components/Navbar.js`

### Modifying API URLs

Update `REACT_APP_API_URL` in `.env` file

## 📱 Responsive Design

The application is fully responsive:

- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

## 🎯 Next Steps

1. **Connect Backend APIs**: Replace mock data with actual API calls
2. **Payment Gateway**: Integrate payment gateway (Razorpay/Stripe)
3. **Image Upload**: Implement question image display
4. **PDF Download**: Add result PDF generation
5. **Email Integration**: Setup email notifications
6. **Analytics**: Add detailed performance analytics

## 🐛 Known Issues

- Mock data is used throughout (will be replaced with API calls)
- Payment gateway is UI-only
- Image upload not yet implemented
- PDF download not implemented

## 📞 Support

For any issues or questions, refer to `PROJECT_REQUIREMENTS.md` for detailed specifications.

## 📄 License

This project is private and proprietary.

---

**Note**: Remember to keep font sizes small as implemented (13px base). All API endpoints are ready to be connected once you provide them.
# Jupiter-Institute
