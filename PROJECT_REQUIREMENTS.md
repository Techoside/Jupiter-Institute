# Test Series Platform - User Frontend Comprehensive Requirements

## Project Overview

Build a complete user-facing frontend for an Online Test Series Platform using **React Standard (not Vite)**. This platform allows students to browse, purchase subscriptions, attempt tests with section-based timing, and view results with rankings. The system supports bilingual content (Hindi/English) and includes both free and premium test series.

---

## Core Features & Functionality

### 1. Authentication System

#### Login Page

- Email and password fields with validation
- "Remember Me" checkbox
- "Forgot Password" link
- Social login options (Google, Facebook) - UI only
- Error handling for invalid credentials
- Redirect to dashboard on successful login
- Clean, modern UI with brand colors

#### Registration Page

- Fields: Full Name, Email, Phone, Password, Confirm Password
- Password strength indicator
- Terms & Conditions checkbox
- Email verification message after signup
- Validation: email format, password match, required fields
- Link to login page for existing users

#### Forgot Password

- Email input field
- Send reset link functionality (UI + API integration ready)
- Success message with instructions
- Back to login link

### 2. User Dashboard / Home Page

#### Navigation Bar (Sticky)

- Logo on the left
- Menu items: Home, Test Series, My Tests, Results, Subscriptions, Profile
- Notifications icon with badge
- User avatar dropdown (Profile, Settings, Logout)
- Responsive mobile hamburger menu

#### Hero Section

- Compelling headline and subheadline
- Call-to-action buttons: "Browse Tests" and "Get Subscription"
- Background image or gradient
- Statistics: Total Tests, Active Users, Success Rate

#### Test Series Grid/List

- Card-based layout showing available test series
- Each card displays:
  - Test series name and description
  - Duration, sections, total questions
  - Badge: FREE or PREMIUM (with lock icon)
  - Difficulty level (Easy/Medium/Hard)
  - Number of attempts allowed
  - "Start Test" or "Subscribe to Unlock" button
- Filter sidebar: Free/Premium, Difficulty, Subject
- Search functionality
- Sorting: Popular, Latest, Difficulty

#### Featured/Recommended Section

- Carousel or grid of featured tests
- "Recommended for You" based on user history

#### Footer

- About, Contact, Terms & Conditions, Privacy Policy links
- Social media icons
- Copyright notice

### 3. Test Details Page

#### Test Overview Section

- Test series name and full description
- Created by/Published date
- Total duration, sections, questions
- Marking scheme details
- Difficulty and subject tags
- Preview of section breakdown (section name, time, questions count)

#### Instructions Panel

- Important test instructions
- Navigation rules
- Marking scheme explanation
- Section timing details
- Language toggle availability
- Technical requirements

#### Action Buttons

- "Start Test" (for free tests or subscribed users)
- "Subscribe Now" (for premium tests without subscription)
- "View Previous Attempts" (if already attempted)

#### Previous Attempts (If Applicable)

- List of past attempts with date, score, rank
- "View Result" button for each attempt

### 4. Test Taking Interface (Core Feature)

#### Layout Structure

**Header Section:**

- Test series name
- Current section name
- Timer countdown (section-wise)
- Language toggle (English/Hindi)
- Warning indicator when < 5 minutes remain

**Main Question Area:**

- Display ONE question at a time
- Question number indicator (e.g., "Question 5 of 30")
- Question text in selected language (English/Hindi)
- Mathematical formulas rendered with KaTeX
- Image display if question has image
- Four options (A, B, C, D) as radio buttons
- Selected option highlighted
- "Clear Response" button

**Navigation Panel (Right Sidebar or Bottom):**

- Question palette showing all questions in current section
- Color-coded indicators:
  - **Answered** (green)
  - **Not Answered** (red)
  - **Marked for Review** (orange)
  - **Not Visited** (gray)
  - **Answered & Marked for Review** (purple)
- Click on question number to jump directly
- Legend explaining color codes

**Action Buttons:**

- "Save & Next" - Save current answer and move to next
- "Mark for Review & Next" - Flag for later review
- "Previous" - Go to previous question
- "Submit Section" - When section time ends or user completes

#### Section Management

- Auto-submit current section when timer expires
- Show modal: "Section Completed - Moving to Next Section"
- Display next section instructions
- Start next section timer automatically
- Cannot go back to previous section once submitted

#### Final Submission

- "Submit Test" button appears after last section
- Confirmation modal: "Are you sure you want to submit?"
- Show summary: Answered, Not Answered, Marked for Review
- Final submission locks all responses

### 5. Results Page

#### Score Summary Card

- Total marks obtained / Total marks
- Percentage and grade (A+, A, B, etc.)
- Time taken
- Section-wise breakdown table

#### Performance Analysis

- Correct, Incorrect, Unattempted count
- Subject-wise accuracy
- Comparison with average score
- Graphical representation (bar chart/pie chart)

#### Question-wise Review

- List all questions with:
  - Question text (collapsed/expandable)
  - Your answer vs Correct answer
  - Color indicator: Correct (green), Incorrect (red), Unattempted (gray)
  - Explanation/Solution (if provided)
  - Marks: +4, -1, 0
- Filter: Show All / Incorrect Only / Correct Only

#### Leaderboard/Ranking

- Your rank out of total participants
- Top 10 leaderboard with names and scores
- Percentile score

#### Action Buttons

- "Download Result PDF"
- "Retake Test" (if allowed)
- "Back to Dashboard"

### 6. Subscription Page

#### Subscription Plans Section

- Multiple plan cards (Monthly, Quarterly, Yearly)
- Each card shows:
  - Plan name and duration
  - Price (with discount if applicable)
  - Features list (access to all premium tests, priority support, etc.)
  - "Most Popular" badge
  - "Choose Plan" button

#### Benefits Section

- List of benefits with icons
- Access to X premium tests
- Detailed solutions and analysis
- Performance tracking
- Ad-free experience

#### Payment Integration (UI Ready)

- Payment gateway placeholder
- Payment form with card/UPI/net banking options
- Terms checkbox
- "Pay Now" button

#### Active Subscription Display

- If user has active subscription:
  - Show current plan details
  - Start and expiry date
  - Auto-renewal status
  - "Manage Subscription" button

### 7. My Tests Page

#### Tabs Navigation

- **Attempted Tests**: Tests user has completed
- **Ongoing Tests**: Tests started but not submitted
- **Available Tests**: Tests user can attempt

#### Test Cards

- Each card shows:
  - Test name
  - Attempt date (for attempted tests)
  - Score and rank (for completed tests)
  - Progress indicator (for ongoing tests)
  - Action buttons: "View Result" / "Continue Test" / "Start Test"

#### Filters

- Filter by date range
- Filter by score range
- Filter by subject/category

### 8. Profile Page

#### Profile Information Section

- Profile picture upload
- Editable fields: Name, Email, Phone, Date of Birth, City, State
- "Save Changes" button
- Change Password section (current password, new password, confirm password)

#### My Statistics

- Total tests attempted
- Average score
- Best score
- Total study time
- Rank progression graph

#### Subscription Status

- Current plan details
- Renewal date
- "Upgrade Plan" button

### 9. Settings Page

#### Account Settings

- Email notifications toggle (results, reminders, promotions)
- Language preference
- Default test language (Hindi/English)

#### Notifications Settings

- Email notifications
- SMS notifications
- Push notifications

#### Privacy Settings

- Profile visibility
- Show me on leaderboard toggle
- Data sharing preferences

#### Theme Settings (Optional)

- Light/Dark mode toggle

---

## Technical Specifications

### Technology Stack

- **Framework**: React 18 (Standard, NOT Vite)
- **Routing**: React Router v6
- **HTTP Client**: Axios
- **Math Rendering**: KaTeX (react-katex)
- **Styling**: Pure CSS3 (no UI frameworks like Bootstrap/Material-UI)
- **State Management**: React useState, useContext hooks
- **Form Handling**: Controlled components with validation

### Project Structure

```
testseries-user/
├── public/
│   ├── index.html
│   └── favicon.ico
├── src/
│   ├── components/
│   │   ├── Navbar.js
│   │   ├── Footer.js
│   │   ├── TestCard.js
│   │   ├── QuestionPalette.js
│   │   ├── Timer.js
│   │   ├── Modal.js
│   │   ├── LoadingSpinner.js
│   │   └── ProtectedRoute.js
│   ├── pages/
│   │   ├── auth/
│   │   │   ├── Login.js
│   │   │   ├── Register.js
│   │   │   └── ForgotPassword.js
│   │   ├── Dashboard.js
│   │   ├── TestDetails.js
│   │   ├── TestInterface.js
│   │   ├── Results.js
│   │   ├── Subscription.js
│   │   ├── MyTests.js
│   │   ├── Profile.js
│   │   └── Settings.js
│   ├── services/
│   │   ├── api.js
│   │   ├── authService.js
│   │   ├── testService.js
│   │   └── subscriptionService.js
│   ├── utils/
│   │   ├── constants.js
│   │   ├── helpers.js
│   │   └── validators.js
│   ├── context/
│   │   ├── AuthContext.js
│   │   └── TestContext.js
│   ├── styles/
│   │   ├── global.css
│   │   ├── auth.css
│   │   ├── dashboard.css
│   │   ├── test.css
│   │   └── components.css
│   ├── App.js
│   ├── App.css
│   └── index.js
├── package.json
└── README.md
```

### Routing Structure

```
/ - Landing page (if not logged in) or Dashboard (if logged in)
/login - Login page
/register - Registration page
/forgot-password - Password recovery
/dashboard - User dashboard (protected)
/test-series - Browse all tests (protected)
/test/:id - Test details page (protected)
/test/:id/start - Test taking interface (protected)
/test/:id/result/:attemptId - View result (protected)
/my-tests - User's test history (protected)
/subscriptions - Subscription plans (protected)
/profile - User profile (protected)
/settings - User settings (protected)
/leaderboard/:testId - Test leaderboard (protected)
```

### State Management

#### AuthContext

- User authentication state
- User profile data
- Login/Logout functions
- Token management

#### TestContext

- Current test data
- Current question
- User responses
- Timer state
- Section navigation

### API Service Structure (Mock Ready)

All API calls should be structured to easily connect to backend:

```javascript
// Example API service
const API_BASE_URL = process.env.REACT_APP_API_URL || 'https://api.jupiterinstitution.com/api';

// Auth APIs
POST /api/auth/login
POST /api/auth/register
POST /api/auth/forgot-password
POST /api/auth/verify-email
GET /api/auth/profile

// Test Series APIs
GET /api/test-series (list all)
GET /api/test-series/:id (details)
GET /api/test-series/:id/start (initialize test)
POST /api/test-series/:id/submit-answer
POST /api/test-series/:id/submit-section
POST /api/test-series/:id/submit-test

// Results APIs
GET /api/results/:attemptId
GET /api/results/:testId/leaderboard

// Subscription APIs
GET /api/subscriptions/plans
POST /api/subscriptions/purchase
GET /api/subscriptions/my-subscription

// User APIs
GET /api/user/my-tests
PUT /api/user/profile
PUT /api/user/settings
```

### Data Models (Frontend)

#### Test Series Object

```javascript
{
  id: string,
  name: string,
  description: string,
  type: 'free' | 'premium',
  difficulty: 'easy' | 'medium' | 'hard',
  totalQuestions: number,
  totalMarks: number,
  duration: number, // in minutes
  attemptsAllowed: number,
  sections: [
    {
      id: string,
      name: string,
      duration: number,
      questionsCount: number,
      positiveMarks: number,
      negativeMarks: number
    }
  ],
  instructions: string,
  published: boolean
}
```

#### Question Object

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
  imageUrl: string,
  options: [
    {
      id: string,
      text: {
        english: string,
        hindi: string
      }
    }
  ],
  correctOption: string, // shown only in results
  explanation: {
    english: string,
    hindi: string
  }
}
```

#### User Response Object

```javascript
{
  questionId: string,
  selectedOption: string,
  isMarkedForReview: boolean,
  timeSpent: number,
  isVisited: boolean
}
```

---

## UI/UX Design Guidelines

### Color Scheme

- **Primary**: #4F46E5 (Indigo)
- **Secondary**: #10B981 (Green)
- **Accent**: #F59E0B (Amber)
- **Success**: #22C55E
- **Error**: #EF4444
- **Warning**: #F59E0B
- **Info**: #3B82F6
- **Background**: #F9FAFB
- **Text**: #111827
- **Border**: #E5E7EB

### Typography

- **Font Family**: Inter, system-ui, sans-serif
- **Headings**: 600-700 weight
- **Body**: 400 weight
- **Small text**: 300 weight

### Component Design Patterns

#### Buttons

- Primary: Solid background, white text
- Secondary: Outlined, transparent background
- Disabled: Gray background, cursor not-allowed
- Hover: Slight darkness/brightness change
- Border radius: 8px
- Padding: 12px 24px

#### Input Fields

- Border: 1px solid #E5E7EB
- Focus: Border color changes to primary
- Border radius: 8px
- Padding: 12px 16px
- Error state: Red border with error message below

#### Cards

- Background: White
- Border: 1px solid #E5E7EB or none
- Border radius: 12px
- Box shadow: 0 1px 3px rgba(0,0,0,0.1)
- Hover: Slight shadow increase

#### Modals

- Overlay: Semi-transparent black background
- Content: White card centered on screen
- Close button: Top right corner
- Actions: Bottom right aligned

### Responsive Design

- **Mobile**: < 768px (Single column, hamburger menu)
- **Tablet**: 768px - 1024px (Adapted layouts)
- **Desktop**: > 1024px (Full layout)

### Accessibility

- Proper ARIA labels
- Keyboard navigation support
- Focus indicators
- Alt text for images
- Color contrast ratios (WCAG AA)

---

## Key User Flows

### Flow 1: New User Registration to First Test

1. User lands on home page
2. Clicks "Register"
3. Fills registration form
4. Receives email verification (message shown)
5. Logs in
6. Sees dashboard with available tests
7. Clicks on a free test
8. Reads instructions
9. Clicks "Start Test"
10. Attempts test question by question
11. Submits test
12. Views results and ranking

### Flow 2: Taking a Multi-Section Test

1. User selects test from dashboard
2. Views test details and sections breakdown
3. Clicks "Start Test"
4. Reads general instructions
5. Section 1 begins with timer
6. Answers questions, can mark for review
7. Section 1 time expires or user submits
8. Brief instructions for Section 2
9. Section 2 begins with new timer
10. Completes all sections
11. Reviews attempt summary
12. Final submission
13. Instant results display

### Flow 3: Subscription Purchase

1. User tries to access premium test
2. "Subscribe to Unlock" message appears
3. Clicks "View Plans"
4. Compares subscription plans
5. Selects preferred plan
6. Proceeds to payment
7. Enters payment details (mock UI)
8. Payment success message
9. Subscription activated
10. Returns to test, can now start

### Flow 4: Reviewing Past Results

1. User goes to "My Tests"
2. Sees list of attempted tests
3. Clicks "View Result" on a test
4. Views score summary and analysis
5. Expands question-wise review
6. Sees correct/incorrect answers
7. Reads explanations
8. Checks leaderboard ranking
9. Downloads PDF report (optional)

---

## Validation & Error Handling

### Form Validations

- **Email**: Valid email format, required
- **Password**: Minimum 8 characters, at least 1 uppercase, 1 lowercase, 1 number
- **Phone**: 10 digits, numeric only
- **Required fields**: Show error if empty on submit

### Error Messages

- Display errors below respective fields
- Use red color for error text
- Clear errors on input change
- Toast notifications for API errors

### Loading States

- Show spinner during API calls
- Disable buttons while loading
- Skeleton screens for content loading

### Edge Cases

- No internet connection handling
- Session timeout redirect to login
- Unauthorized access redirect
- Invalid test ID (404 page)
- Test already submitted message

---

## Performance Optimization

- Lazy load components using React.lazy()
- Optimize images (compress, proper formats)
- Debounce search inputs
- Pagination for large lists
- Cache API responses where appropriate
- Minimize re-renders using React.memo()

---

## Testing Considerations

- Each page should be testable independently
- Mock data for development
- Console logs for debugging (remove in production)
- Error boundaries for component errors

---

## Deployment Preparation

- Environment variables for API URLs
- Production build optimization
- Remove console logs
- Proper .gitignore
- README with setup instructions

---

## Future Enhancements (Not in Scope Now)

- Practice mode (view answers while attempting)
- Detailed analytics dashboard
- Discussion forum for each question
- Video solutions
- Mobile app version
- Offline test mode
- Social sharing of results
- Referral system
- Gamification (badges, achievements)

---

## Summary Checklist

### Must-Have Features

- ✅ User authentication (Login, Register, Forgot Password)
- ✅ Dashboard with test listing and filters
- ✅ Test details page with instructions
- ✅ Single-question test interface
- ✅ Section-wise timing and auto-submit
- ✅ Question palette with status indicators
- ✅ Bilingual support (Hindi/English toggle)
- ✅ KaTeX rendering for math formulas
- ✅ Image support in questions
- ✅ Results page with score and analysis
- ✅ Question-wise review with solutions
- ✅ Leaderboard/ranking display
- ✅ Subscription plans page
- ✅ My Tests (history) page
- ✅ User profile management
- ✅ Responsive design
- ✅ Protected routes
- ✅ Logout functionality

### Nice-to-Have Features

- PDF download for results
- Email notifications UI
- Search functionality
- Advanced filters
- Statistics graphs
- Dark mode toggle

---

## Development Priority Order

### Phase 1: Foundation (Days 1-2)

1. Project setup with React Standard
2. Routing structure
3. Authentication pages (Login, Register, Forgot Password)
4. AuthContext and protected routes
5. Basic Navbar and Footer

### Phase 2: Core Features (Days 3-5)

6. Dashboard with test cards
7. Test details page
8. Test interface with single question display
9. Question palette and navigation
10. Timer component
11. Section management

### Phase 3: Results & Additional Pages (Days 6-7)

12. Results page with analysis
13. Leaderboard display
14. My Tests page
15. Profile page
16. Settings page

### Phase 4: Subscription & Polish (Days 8-9)

17. Subscription plans page
18. UI refinements
19. Responsive design
20. Error handling
21. Loading states

### Phase 5: Testing & Optimization (Day 10)

22. Cross-browser testing
23. Mobile responsiveness check
24. Performance optimization
25. Code cleanup
26. Documentation

---

**End of Comprehensive Requirements Document**

This document serves as the complete reference for building the user-facing frontend of the Test Series Platform. Follow these specifications to ensure all features are implemented correctly and consistently.
