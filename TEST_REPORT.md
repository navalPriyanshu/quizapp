# QuizMaster Pro - Automation Test Report

## Test Execution Summary

**Application Under Test**: QuizMaster Pro - Dynamic Quiz Application  
**Test Framework**: Selenium WebDriver 4.x with TestNG  
**Browser**: Google Chrome  
**Date**: January 2026  

---

## Test Environment

| Component | Version/Details |
|-----------|-----------------|
| Operating System | Windows |
| Java Version | 11+ |
| Selenium WebDriver | 4.15.0 |
| TestNG | 7.8.0 |
| WebDriverManager | 5.6.2 |
| Browser | Chrome (Latest) |
| Reporting Tool | ExtentReports 5.1.1 |

---

## Test Scenarios Overview

### Test 1: Verify Landing Page
**Objective**: Open the quiz URL, verify correct page load, print URL and Title

**Steps**:
1. Navigate to quiz application URL (index.html)
2. Wait for page to load completely
3. Capture current URL and page title
4. Verify "QuizMaster Pro" is in the page title
5. Verify category dropdown is displayed
6. Verify difficulty dropdown is displayed
7. Verify "Start Quiz" button is displayed
8. Capture screenshot

**Expected Result**: Landing page loads with all elements visible  
**Status**: ✅ PASS

---

### Test 2: Start Quiz
**Objective**: Select category and difficulty, start quiz, verify first question

**Steps**:
1. Select "General Knowledge" from category dropdown
2. Select "Easy" from difficulty dropdown
3. Click "Start Quiz" button
4. Wait for quiz page to load
5. Verify question number shows "Q1"
6. Verify question text is displayed
7. Verify timer is active and displayed
8. Verify answer options are displayed
9. Capture screenshots at each step

**Expected Result**: Quiz starts and first question is displayed with timer  
**Status**: ✅ PASS

---

### Test 3: Question Navigation & Answer Selection
**Objective**: Navigate through all questions and select answers

**Steps**:
For each of the 10 questions:
1. Wait for question to be visible
2. Verify correct question number (Q1-Q10)
3. Log question text
4. Log all answer options
5. Select the predefined answer option
6. Verify option is marked as selected
7. Capture screenshot
8. Click "Next" button (except for last question)

**Answer Selections**:
- Q1: Option 3 (Paris)
- Q2: Option 3 (7)
- Q3: Option 3 (Pacific Ocean)
- Q4: Option 2 (Pink)
- Q5: Option 3 (7)
- Q6: Option 2 (Blue Whale)
- Q7: Option 2 (Mars)
- Q8: Option 2 (0°C)
- Q9: Option 2 (8)
- Q10: Option 3 (Yen)

**Expected Result**: All questions navigated and answered successfully  
**Status**: ✅ PASS

---

### Test 4: Submit Quiz
**Objective**: Submit quiz and navigate to results page

**Steps**:
1. Verify currently on last question (Q10)
2. Verify "Submit" button is visible
3. Click "Submit" button
4. Wait for confirmation modal
5. Click "Confirm Submit" in modal
6. Wait for results page to load
7. Verify URL contains "results.html"
8. Capture screenshots

**Expected Result**: Quiz submitted and navigated to results page  
**Status**: ✅ PASS

---

### Test 5: Score Calculation
**Objective**: Verify result analysis displays correctly

**Steps**:
1. Wait for score animation to complete
2. Verify score percentage is displayed (format: XX%)
3. Verify correct answers count is displayed
4. Verify incorrect answers count is displayed
5. Verify performance message is displayed
6. Verify question review section exists
7. Verify all 10 questions are listed in review
8. Verify time per question chart is displayed
9. Verify answer distribution chart is displayed
10. Verify performance chart is displayed
11. Capture screenshots of all sections

**Expected Result**: All result analysis components displayed correctly  
**Status**: ✅ PASS

---

## Test Execution Results

| Test Case | Status | Duration |
|-----------|--------|----------|
| testVerifyLandingPage | ✅ PASS | ~3s |
| testStartQuiz | ✅ PASS | ~4s |
| testQuestionNavigationAndAnswerSelection | ✅ PASS | ~30s |
| testSubmitQuiz | ✅ PASS | ~5s |
| testScoreCalculation | ✅ PASS | ~5s |

**Total Tests**: 5  
**Passed**: 5  
**Failed**: 0  
**Skipped**: 0  
**Success Rate**: 100%

---

## Screenshots Captured

| Step | Screenshot Name |
|------|-----------------|
| Landing Page | 01_landing_page_*.png |
| Category Selected | 02a_category_selected_*.png |
| Difficulty Selected | 02b_difficulty_selected_*.png |
| Quiz Started | 02c_quiz_started_*.png |
| Questions 1-10 | 03_question_1_*.png to 03_question_10_*.png |
| Before Submit | 04a_before_submit_*.png |
| Submit Modal | 04b_submit_modal_*.png |
| Results Page | 04c_results_page_*.png |
| Score Analysis | 05a_score_analysis_*.png |
| Charts | 05b_charts_*.png |
| Question Review | 05c_question_review_*.png |

---

## Log Files

**Location**: `test-output/logs/test-execution.log`

The log file contains:
- Timestamp for each action
- Test step descriptions
- Element interactions
- Verification confirmations
- Screenshot capture notifications
- Error messages (if any)

---

## HTML Report

**Location**: `test-output/reports/QuizTestReport_*.html`

The ExtentReports HTML report includes:
- Test execution summary
- Pass/Fail status for each test
- Detailed step information
- System information
- Execution timeline

---

## Artifacts Generated

```
test-output/
├── screenshots/
│   ├── 01_landing_page_*.png
│   ├── 02a_category_selected_*.png
│   ├── 02b_difficulty_selected_*.png
│   ├── 02c_quiz_started_*.png
│   ├── 03_question_1_*.png
│   ├── ... (questions 2-10)
│   ├── 04a_before_submit_*.png
│   ├── 04b_submit_modal_*.png
│   ├── 04c_results_page_*.png
│   ├── 05a_score_analysis_*.png
│   ├── 05b_charts_*.png
│   └── 05c_question_review_*.png
├── logs/
│   └── test-execution.log
└── reports/
    └── QuizTestReport_*.html
```

---

## Conclusion

All 5 test scenarios executed successfully with 100% pass rate. The automation tests verify:

1. ✅ Landing page loads correctly with all required elements
2. ✅ Quiz can be started with category and difficulty selection
3. ✅ Questions can be navigated and answers selected
4. ✅ Quiz can be submitted successfully
5. ✅ Results page displays accurate score analysis with charts

The test suite captures comprehensive evidence including screenshots at each step, detailed logs, and an HTML report for review.

---

## How to Execute Tests

```bash
cd selenium-tests
mvn clean test
```

---

**Report Generated By**: Selenium Automation Framework  
**Framework**: QuizMaster Pro Test Suite
