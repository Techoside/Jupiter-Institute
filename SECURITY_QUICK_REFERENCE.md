# Security Best Practices - Quick Reference Guide

## For Developers Working on This Project

### 🔐 Input Handling

**Always sanitize user inputs:**

```javascript
import { sanitizeInput } from "../utils/helpers";

// Before sending to API
const cleanEmail = sanitizeInput(formData.email.trim());
```

**Use validation utilities:**

```javascript
import { validateInput } from "../utils/security";

const validation = validateInput(userInput, "email");
if (!validation.valid) {
  // Handle error
}
```

### 🚫 What NOT to Do

❌ **Don't hardcode API keys:**

```javascript
// BAD
const apiKey = "rzp_test_S13Fd8g4nyiz5m";

// GOOD
const apiKey = response.data.key; // Get from backend
```

❌ **Don't use raw user input:**

```javascript
// BAD
const name = userInput.name;

// GOOD
const name = sanitizeInput(userInput.name.trim());
```

❌ **Don't create open redirects:**

```javascript
// BAD
window.location.href = userProvidedUrl;

// GOOD
import { sanitizeRedirectUrl } from "../utils/helpers";
const safeUrl = sanitizeRedirectUrl(userProvidedUrl);
navigate(safeUrl);
```

### ✅ Security Checklist for New Features

- [ ] Validate all user inputs
- [ ] Sanitize data before displaying
- [ ] Use rate limiting for sensitive operations
- [ ] Never expose sensitive data in client code
- [ ] Check authentication before protected operations
- [ ] Use HTTPS in production
- [ ] Add error handling that doesn't leak information
- [ ] Test with malicious inputs (XSS, SQL injection patterns)

### 🛡️ Common Security Utilities

#### Rate Limiting

```javascript
import { loginRateLimiter } from "../utils/security";

if (!loginRateLimiter.canAttempt("login")) {
  // Show error - too many attempts
  return;
}
```

#### Input Validation

```javascript
import {
  validateEmail,
  validatePassword,
  validatePhone,
} from "../utils/validators";

const emailError = validateEmail(email);
const passwordError = validatePassword(password);
const phoneError = validatePhone(phone);
```

#### Sanitization

```javascript
import { sanitizeInput } from "../utils/helpers";

// For text inputs
const cleanInput = sanitizeInput(userInput);

// For phone numbers
import { sanitizePhone } from "../utils/validators";
const cleanPhone = sanitizePhone(phoneInput);
```

### 🔑 Authentication & Tokens

**Getting auth token:**

```javascript
import { getAuthToken } from "../utils/helpers";

const token = getAuthToken(); // Handles decoding and expiry
```

**Setting auth token:**

```javascript
import { setAuthToken } from "../utils/helpers";

setAuthToken(token); // Handles encoding and expiry
```

**Checking authentication:**

```javascript
import { isAuthenticated } from "../utils/helpers";

if (!isAuthenticated()) {
  navigate("/login");
}
```

### 🎨 Math Rendering (KaTeX)

**Safe math rendering:**

```javascript
import { renderMathText } from "../utils/helpers";

// Automatically sanitizes and renders math
const renderedContent = renderMathText(questionText);
```

**The function handles:**

- XSS prevention
- Script tag removal
- Event handler stripping
- Safe KaTeX rendering

### 🔒 Password Requirements

Current password policy:

- Minimum 8 characters
- At least 1 uppercase letter
- At least 1 lowercase letter
- At least 1 number
- At least 1 special character

### 📝 Form Validation Pattern

```javascript
const validate = () => {
  const newErrors = {};

  // Email validation
  const emailError = validateRequired(formData.email, "Email");
  if (emailError) {
    newErrors.email = emailError;
  } else if (!validateEmail(formData.email)) {
    newErrors.email = "Please enter a valid email address";
  }

  // Additional validation with security check
  const securityValidation = validateInput(formData.email, "email");
  if (!securityValidation.valid) {
    newErrors.email = securityValidation.error;
  }

  setErrors(newErrors);
  return Object.keys(newErrors).length === 0;
};
```

### 🌐 API Calls

**API automatically includes:**

- Authorization headers (Bearer token)
- CSRF protection headers
- Request timeout (30 seconds)
- Error handling (401, 403, 429, 500+)

**Making API calls:**

```javascript
import api from "../services/api";

try {
  const response = await api.post("/endpoint", {
    // Sanitized data
  });
  // Handle success
} catch (error) {
  // Error already handled by interceptor
  // Just show user-friendly message
}
```

### 🚨 Error Handling

**Don't expose sensitive information:**

```javascript
// BAD
catch (error) {
  console.error(error); // Logs full error including sensitive data
  alert(error.message); // May expose internal details
}

// GOOD
catch (error) {
  console.error('Operation failed'); // Generic message
  setToast({
    message: 'An error occurred. Please try again.',
    type: 'error'
  });
}
```

### 🧪 Testing Security

**Test these scenarios for each form:**

1. XSS: `<script>alert('xss')</script>`
2. SQL: `'; DROP TABLE users; --`
3. Long input: 10000+ characters
4. Special chars: `!@#$%^&*()_+-=[]{}|;':",./<>?`
5. Unicode: `\u0000` (null bytes)
6. HTML entities: `&lt;script&gt;`

### 📚 Available Security Functions

From `utils/security.js`:

- `validateInput(input, type)` - Comprehensive validation
- `sanitizeHTML(html)` - HTML sanitization
- `containsSQLInjection(input)` - SQL injection detection
- `containsScriptInjection(input)` - Script detection
- `generateSecureToken(length)` - Secure random tokens
- `isSecureContext()` - Check HTTPS
- `secureCompare(a, b)` - Timing-safe comparison

From `utils/helpers.js`:

- `sanitizeInput(input)` - XSS prevention
- `sanitizeRedirectUrl(url)` - Open redirect prevention
- `setAuthToken(token)` - Secure token storage
- `getAuthToken()` - Retrieve and validate token
- `renderMathText(text)` - Safe math rendering

From `utils/validators.js`:

- `validateEmail(email)` - Email validation
- `validatePassword(password)` - Password strength
- `validatePhone(phone)` - Phone number
- `validateName(name)` - Name validation
- `sanitizePhone(phone)` - Phone sanitization

### 🔄 Session Management

**Logout properly:**

```javascript
import { useAuth } from "../context/AuthContext";

const { logout } = useAuth();
logout(); // Clears all data and prevents back button
```

### 💡 Tips

1. **Always validate on both client AND server**
2. **Never trust client-side data**
3. **Keep security utilities updated**
4. **Review dependencies for vulnerabilities**
5. **Use environment variables for secrets**
6. **Test with security tools (OWASP ZAP, Burp Suite)**
7. **Follow principle of least privilege**
8. **Log security events (failed logins, etc.)**

### 📞 Report Security Issues

If you find a security vulnerability:

1. **DO NOT** commit it to version control
2. **DO NOT** discuss publicly
3. Contact: security@jupiterinstitution.com
4. Provide detailed reproduction steps

---

**Remember: Security is everyone's responsibility!** 🛡️
