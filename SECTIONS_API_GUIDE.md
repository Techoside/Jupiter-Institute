# Section APIs Integration Guide

This guide explains how to integrate the section management APIs with your React application.

## API Endpoints

The following section API endpoints are available:

- `GET /sections/{testSeriesId}` - List sections under a test series
- `POST /sections` - Create a new section  
- `PUT /sections/{id}` - Update an existing section
- `DELETE /sections/{id}` - Delete a section

All APIs require a Bearer token in the Authorization header.

## API Functions

The following API functions are available in `src/utils/api.js`:

### 1. Fetch Sections
```javascript
import { fetchSectionsAPI } from '../utils/api';

const response = await fetchSectionsAPI(testSeriesId);
if (response && response.success) {
  const sections = response.data;
  // Handle sections data
}
```

### 2. Create Section
```javascript
import { createSectionAPI } from '../utils/api';

const sectionData = {
  test_series_id: 1,           // required|exists:test_series,id
  name: "Physics",             // required|string|max:255
  duration_minutes: 60,        // required|integer
  positive_marks: 4,           // required|numeric  
  negative_marks: 1,           // required|numeric
  total_questions: 30          // required|integer
};

const response = await createSectionAPI(sectionData);
if (response && response.success) {
  const newSection = response.data;
  // Handle new section
}
```

### 3. Update Section
```javascript
import { updateSectionAPI } from '../utils/api';

const updateData = {
  name: "Updated Physics",     // required|string|max:255
  duration_minutes: 90,        // required|integer
  positive_marks: 4,           // required|numeric
  negative_marks: 1,           // required|numeric
  total_questions: 40          // required|integer
};

const response = await updateSectionAPI(sectionId, updateData);
if (response && response.success) {
  const updatedSection = response.data;
  // Handle updated section
}
```

### 4. Delete Section
```javascript
import { deleteSectionAPI } from '../utils/api';

const response = await deleteSectionAPI(sectionId);
if (response && response.success) {
  // Section deleted successfully
}
```

## Custom Hook Usage

Use the `useSections` hook for simplified state management:

```javascript
import { useSections } from '../hooks/useSections';

function SectionsComponent({ testSeriesId }) {
  const {
    sections,           // Array of sections
    loading,           // Loading state
    error,             // Error message
    createSection,     // Function to create section
    updateSection,     // Function to update section  
    deleteSection,     // Function to delete section
    refreshSections    // Function to refresh sections
  } = useSections(testSeriesId);

  const handleCreate = async (formData) => {
    const result = await createSection(formData);
    if (result.success) {
      // Section created successfully
    } else {
      // Handle error: result.error
    }
  };

  // Rest of component logic...
}
```

## Component Examples

### 1. Complete Sections Manager
See `src/pages/TestSeries/SectionsManager.js` - A full-featured component with:
- Create/Edit/Delete sections
- Form validation
- Loading states
- Error handling
- Sweet Alert notifications

### 2. Simple Sections Component  
See `src/components/SectionsExample.js` - A basic example showing:
- How to use the useSections hook
- Basic CRUD operations
- Error handling

## Data Structures

### Section Object (API Response)
```javascript
{
  id: 1,
  name: "Physics",
  duration_minutes: 60,
  positive_marks: 4.0,
  negative_marks: 1.0,  
  total_questions: 30,
  questions_added: 25,  // Questions currently added
  test_series_id: 1,
  created_at: "2023-11-24T10:00:00.000000Z",
  updated_at: "2023-11-24T10:00:00.000000Z"
}
```

### Create Section Payload
```javascript
{
  test_series_id: 1,           // Required - must exist in test_series table
  name: "Physics",             // Required - string, max 255 chars
  duration_minutes: 60,        // Required - integer (minutes)
  positive_marks: 4,           // Required - numeric (marks for correct answer)
  negative_marks: 1,           // Required - numeric (marks deducted for wrong answer)
  total_questions: 30          // Required - integer (total questions in section)
}
```

### Update Section Payload  
```javascript
{
  name: "Updated Physics",     // Required - string, max 255 chars
  duration_minutes: 90,        // Required - integer (minutes)
  positive_marks: 4,           // Required - numeric
  negative_marks: 1,           // Required - numeric  
  total_questions: 40          // Required - integer
}
```

## Authentication

All section APIs require authentication. The Bearer token is automatically included when using the API functions, as they use the `apiRequest` wrapper which:

1. Gets the token from localStorage (`authToken`)
2. Includes it in the Authorization header
3. Handles token expiry (redirects to login on 401/403)

## Error Handling

The API functions return a standardized response format:

```javascript
// Success Response
{
  success: true,
  data: {...}, // Section data
  message: "Section created successfully"
}

// Error Response  
{
  success: false,
  message: "Error message",
  errors: {...} // Validation errors if any
}
```

## Integration with Existing Components

### Update Routes
Add routes for sections management in your router:

```javascript
// In your router file
<Route path="/admin/test-series/:id/sections" element={<SectionsManager />} />
<Route path="/admin/test-series/:id/add-section" element={<AddSection />} />
```

### Update Navigation
The TestSeriesList component has been updated to link to sections management:

```javascript
<Link to={`/admin/test-series/${test.id}/sections`} className="btn-secondary">
  Manage Sections
</Link>
```

## Best Practices

1. **Always validate form data** before sending to API
2. **Show loading states** during API calls
3. **Handle errors gracefully** with user-friendly messages  
4. **Use SweetAlert2** for confirmations and notifications
5. **Update local state** immediately after successful API calls
6. **Implement proper error boundaries** for production use

## Testing the Integration

1. Ensure your backend APIs are running
2. Check that the Bearer token is being sent correctly
3. Test all CRUD operations:
   - Create a new section
   - List sections for a test series
   - Update section details
   - Delete a section
4. Verify error handling for network failures and validation errors
5. Test authentication token expiry scenarios

## Troubleshooting

### Common Issues:

1. **401/403 Errors**: Check if Bearer token is valid and not expired
2. **CORS Issues**: Ensure backend allows requests from your frontend domain  
3. **Validation Errors**: Check that all required fields are provided with correct data types
4. **Network Errors**: Verify API endpoints are accessible and backend is running

### Debug Tips:

1. Check browser Network tab for API request/response details
2. Look at console logs for error messages
3. Verify localStorage contains valid authToken
4. Test API endpoints directly using tools like Postman