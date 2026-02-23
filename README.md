# Jupiter Institute Test Series Admin Panel

A comprehensive Admin Panel for managing Jupiter Institute's Online Test Series platform built with React (standard).

## 🚀 Features

### Authentication

- Admin login with email/password
- Forgot password functionality
- Session management

### Dashboard

- Overview statistics (Total Tests, Users, Active Subscribers, Revenue)
- Recent activity feed
- Popular tests analytics
- Quick actions

### Test Series Management

- Create and manage test series
- Support for Free and Premium tests
- Draft and Published status
- Filter and search functionality
- Edit and delete operations

### Section Management

- Add multiple sections to test series
- Configure per-section:
  - Section name
  - Time duration
  - Positive marking
  - Negative marking
  - Number of questions
- Track question completion progress

### Question Editor (Bilingual)

- **MathJax Support** for mathematical equations and formulas
- **Chemistry Toolbar** for chemical equations and formulas (with mhchem support)
- Automatic chemistry toolbar selection for chemistry sections
- Switchable toolbars (Math ↔ Chemistry)
- Bilingual questions (English & Hindi)
- Math symbol toolbar for easy equation insertion
- Chemistry symbols: elements, ions, reactions, bonds, organic groups
- Image upload support (optional)
- Four options (A, B, C, D)
- Explanation field
- Live preview mode
- Save & Add Next functionality

### Results & Rankings

- View all test results
- User performance analytics
- Filter by test series, date, user
- Export to PDF/Excel
- Ranking display
- Score percentage and statistics

### Subscription Management

- View all subscriptions
- Filter by Active/Expiring Soon/Expired
- Subscription details (Plan, Amount, Dates)
- User-wise test attempt tracking

### User Management

- View all registered users
- Filter by Premium/Free users
- User details and statistics
- Edit user information

### Settings

- General settings (Site name, emails)
- Subscription pricing configuration
- User registration controls
- Email verification settings
- Maintenance mode
- Notification settings

## 📋 Prerequisites

- Node.js (v14 or higher)
- npm (v6 or higher)

## 🛠️ Installation

1. **Clone or navigate to the project directory:**

   ```bash
   cd testseries-admin
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

## 🚀 Running the Application

1. **Start the development server:**

   ```bash
   npm start
   ```

2. **Open your browser and navigate to:**

   ```
   http://localhost:3000
   ```

3. **Login Page:**
   - The app will redirect to the login page
   - Enter any email and password to login (authentication is simulated in this frontend-only version)

## 📁 Project Structure

```
testseries-admin/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   └── Layout/
│   │       ├── AdminLayout.js
│   │       └── AdminLayout.css
│   ├── pages/
│   │   ├── Auth/
│   │   │   ├── Login.js
│   │   │   └── Login.css
│   │   ├── Dashboard/
│   │   │   ├── Dashboard.js
│   │   │   └── Dashboard.css
│   │   ├── TestSeries/
│   │   │   ├── TestSeriesList.js
│   │   │   ├── TestSeriesList.css
│   │   │   ├── CreateTestSeries.js
│   │   │   ├── CreateTestSeries.css
│   │   │   ├── EditTestSeries.js
│   │   │   ├── AddSection.js
│   │   │   ├── AddSection.css
│   │   │   ├── AddQuestion.js
│   │   │   └── AddQuestion.css
│   │   ├── Results/
│   │   │   ├── Results.js
│   │   │   └── Results.css
│   │   ├── Subscriptions/
│   │   │   ├── Subscriptions.js
│   │   │   └── Subscriptions.css
│   │   ├── Users/
│   │   │   ├── Users.js
│   │   │   └── Users.css
│   │   └── Settings/
│   │       ├── Settings.js
│   │       └── Settings.css
│   ├── App.js
│   ├── App.css
│   ├── index.js
│   └── index.css
├── package.json
└── README.md
```

## 🎨 Tech Stack

- **React 18** - UI library
- **React Router v6** - Navigation and routing
- **MathJax 3** - Mathematical equation rendering
- **CSS3** - Styling (no external CSS frameworks)
- **Google Fonts (Inter)** - Typography

## ✨ Key Features Explained

### MathJax Integration

- Use `\( \)` for inline math: `\(x^2 + 5x + 6\)`
- Use `$$ $$` for display math
- Built-in symbol toolbar with common math symbols
- Live preview to see rendered equations

### Chemistry Integration (New! 🧪)

- **mhchem extension** for chemical equation rendering
- Use `\ce{}` for chemical formulas: `\ce{H2O}`, `\ce{CO2}`
- Auto-detection: Chemistry toolbar automatically appears for chemistry sections
- Manual switching between Math and Chemistry toolbars
- Chemical symbols include:
  - Elements and ions (H₂O, Na⁺, SO₄²⁻)
  - Reaction arrows (→, ⇌)
  - Bonds (single, double, triple)
  - Organic functional groups
  - Thermodynamic symbols (ΔH, ΔG, ΔS)
  - Equilibrium constants (Ka, Kb, Ksp)
  - Common acids, bases, and salts
- See `CHEMISTRY_GUIDE.md` for detailed usage examples

### Bilingual Support

- Switch between English and Hindi
- All questions support both languages
- Math and chemistry equations work in both languages

### Image Upload

- Optional image support for questions
- Preview before saving
- Easy remove functionality

## 📝 Available Scripts

- `npm start` - Runs the app in development mode
- `npm build` - Builds the app for production
- `npm test` - Launches the test runner
- `npm eject` - Ejects from Create React App (⚠️ irreversible)

## 🔐 Default Login

Since this is a frontend-only implementation, you can login with any email and password combination. In a production environment, this would be connected to a backend API with proper authentication.

## 🎯 Future Enhancements

- Backend API integration
- Real authentication with JWT
- Database connectivity
- File upload to cloud storage
- Real-time notifications
- Advanced analytics
- Question bank management
- Bulk question import
- Test scheduling
- Email templates

## 📄 License

This project is created for educational and demonstration purposes.

## 👨‍💻 Author

Created with ❤️ for managing online test series platforms.

## 🤝 Support

For issues or questions, please contact the development team.

---

**Note:** This is a frontend-only application. All data is stored in component state and will reset on page refresh. For a production environment, integrate with a backend API and database.
# Jupiter-Institute
