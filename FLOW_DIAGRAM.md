# 📊 Test Attempt System - Flow Diagram

## 🔄 Complete User Flow

```
┌─────────────────────────────────────────────────────────────────┐
│                     TEST DETAILS PAGE                            │
│                  (/test-details/:id)                             │
├─────────────────────────────────────────────────────────────────┤
│  • View test information                                         │
│  • View sections and instructions                                │
│  • Click "Start Test Now" button                                 │
│                                                                   │
│  [USER CLICKS START] ──────────────────────────┐                │
│                                                 │                │
│  API: POST /test-series/{id}/start             │                │
│  Response: { attempt_id, attempt_no }          │                │
│                                                 │                │
│  ✓ Save to state                                │                │
│  ✓ Save to localStorage                         │                │
│  ✓ Redirect to test interface ─────────────────┤                │
└─────────────────────────────────────────────────┼────────────────┘
                                                  │
                                                  ▼
┌─────────────────────────────────────────────────────────────────┐
│                    TEST INTERFACE PAGE                           │
│                   (/test/:id/start)                              │
├─────────────────────────────────────────────────────────────────┤
│  ✓ Load attempt_id from localStorage                            │
│  ✓ Fetch questions from API                                     │
│                                                                   │
│  SECTION 1: Physics                                              │
│  ├── Question 1  [A] [B] [C] [D]  ← User selects                │
│  ├── Question 2  [A] [B] [C] [D]                                │
│  └── Question 3  [A] [B] [C] [D]                                │
│                                                                   │
│  [Submit Section] ─────────────┐  (Only navigates, doesn't      │
│                                │   submit to backend!)           │
│                                ▼                                  │
│  SECTION 2: Chemistry                                            │
│  ├── Question 4  [A] [B] [C] [D]                                │
│  ├── Question 5  [A] [B] [C] [D]                                │
│  └── Question 6  [A] [B] [C] [D]                                │
│                                                                   │
│  [Submit Section] ─────────────┐                                 │
│                                ▼                                  │
│  SECTION 3: Mathematics                                          │
│  ├── Question 7  [A] [B] [C] [D]                                │
│  ├── Question 8  [A] [B] [C] [D]                                │
│  └── Question 9  [A] [B] [C] [D]                                │
│                                                                   │
│  Answers collected in state:                                     │
│  {                                                                │
│    answers: [                                                     │
│      { question_id: 1, section_id: 1, selected_option: "A" }    │
│      { question_id: 2, section_id: 1, selected_option: "C" }    │
│      { question_id: 4, section_id: 2, selected_option: "B" }    │
│      ...                                                          │
│    ]                                                              │
│  }                                                                │
│                                                                   │
│  [SUBMIT TEST] ────────────────────────────────┐                │
│                                                 │                │
│  ⚠️ IMPORTANT: Submit ALL answers at once      │                │
│                                                 │                │
│  API: POST /test-attempts/{attemptId}/submit   │                │
│  Payload: { answers: [...] }                   │                │
│  Response: { overall_score }                   │                │
│                                                 │                │
│  ✓ Clear localStorage                           │                │
│  ✓ Redirect to results ────────────────────────┤                │
└─────────────────────────────────────────────────┼────────────────┘
                                                  │
                                                  ▼
┌─────────────────────────────────────────────────────────────────┐
│                      RESULTS PAGE                                │
│              (/test/:id/result/:attemptId)                       │
├─────────────────────────────────────────────────────────────────┤
│  API: GET /test-attempts/{attemptId}/answers                    │
│                                                                   │
│  ┌─────────────────────────────────────────────┐                │
│  │  🎯 Your Score: 240/300                     │                │
│  │  📊 Percentage: 80%                          │                │
│  │  🏆 Rank: #145                               │                │
│  └─────────────────────────────────────────────┘                │
│                                                                   │
│  Section-wise Performance:                                       │
│  • Physics:     22 ✓  2 ✗  1 −  (84 marks)                     │
│  • Chemistry:   21 ✓  3 ✗  1 −  (75 marks)                     │
│  • Mathematics: 22 ✓  3 ✗  0 −  (81 marks)                     │
│                                                                   │
│  Actions:                                                         │
│  [Back to Dashboard] [Review Answers] [View History] [Retake]   │
│          │                   │              │           │        │
│          │                   │              │           └────────┼──→ Start new attempt
│          │                   │              │                    │
└──────────┼───────────────────┼──────────────┼────────────────────┘
           │                   │              │
           │                   │              │
           │                   ▼              ▼
           │    ┌──────────────────────────────────────────┐
           │    │      REVIEW ANSWERS PAGE                 │
           │    │  (/test/:id/review/:attemptId)           │
           │    ├──────────────────────────────────────────┤
           │    │  API: GET /test-attempts/{attemptId}/    │
           │    │              answers                      │
           │    │                                           │
           │    │  Question 1:                              │
           │    │  └─ Question text...                      │
           │    │     A. Option A (Your answer) ✓          │
           │    │     B. Option B                           │
           │    │     C. Option C                           │
           │    │     D. Option D                           │
           │    │     💡 Explanation...                     │
           │    │                                           │
           │    │  Question 2:                              │
           │    │  └─ Question text...                      │
           │    │     A. Option A                           │
           │    │     B. Option B (Your answer) ✗          │
           │    │     C. Option C (Correct) ✓              │
           │    │     D. Option D                           │
           │    │     💡 Explanation...                     │
           │    │                                           │
           │    │  Filter: [All] [Correct] [Incorrect]     │
           │    │          [Unattempted]                    │
           │    │                                           │
           │    │  Language: [English] [हिंदी]              │
           │    └──────────────────────────────────────────┘
           │
           │    ┌──────────────────────────────────────────┐
           │    │     ATTEMPT HISTORY PAGE                 │
           │    │  (/test/:testSeriesId/attempts)          │
           │    ├──────────────────────────────────────────┤
           │    │  API: GET /test-series/{testSeriesId}/   │
           │    │              attempts                     │
           │    │                                           │
           │    │  📋 All Your Attempts:                    │
           │    │                                           │
           │    │  ┌─────────────────────────────────┐     │
           │    │  │ Attempt #1 | 2025-12-01         │     │
           │    │  │ Score: 240/300 | Rank: #145     │     │
           │    │  │ [View Result] [Review Answers]  │     │
           │    │  └─────────────────────────────────┘     │
           │    │                                           │
           │    │  ┌─────────────────────────────────┐     │
           │    │  │ Attempt #2 | 2025-12-15         │     │
           │    │  │ Score: 260/300 | Rank: #98      │     │
           │    │  │ [View Result] [Review Answers]  │     │
           │    │  └─────────────────────────────────┘     │
           │    │                                           │
           │    │  [Back to Test] [Start New Attempt]      │
           │    └──────────────────────────────────────────┘
           │
           ▼
   Back to Dashboard
```

---

## 🔑 Key Points

### 1. **Attempt ID Flow**

```
Start Test → Get attempt_id → Save to localStorage → Load in test interface
```

### 2. **Answer Collection**

```
Section 1 → Add answers to array
Section 2 → Add answers to array
Section 3 → Add answers to array
Submit → Send entire array to API
```

### 3. **Data Format**

```javascript
// What gets submitted:
{
  "answers": [
    { "question_id": 1, "section_id": 1, "selected_option": "A" },
    { "question_id": 2, "section_id": 1, "selected_option": "C" },
    { "question_id": 3, "section_id": 1, "selected_option": "B" }
  ]
}
```

### 4. **Navigation**

```
Test Details
    ↓
Test Interface (all sections)
    ↓
Results
    ↓ (multiple paths)
    ├─→ Review Answers
    ├─→ Attempt History
    └─→ Retake Test (back to Test Details)
```

---

## 🎯 API Endpoints Used

```
1. Start:     POST /test-series/{id}/start
2. Submit:    POST /test-attempts/{attemptId}/submit
3. Result:    GET  /test-attempts/{attemptId}/answers
4. History:   GET  /test-series/{id}/attempts
5. Details:   GET  /testseries-details/{id}
6. Questions: GET  /fetch-sections/{id}
```

---

## ✅ Validation Points

- ✓ Attempt ID exists before test starts
- ✓ All answers have correct format
- ✓ Submit button disabled after click
- ✓ No partial submissions
- ✓ LocalStorage cleared after submit
- ✓ Error messages shown on failure

---

This flow ensures proper test attempt tracking and prevents any data loss!
