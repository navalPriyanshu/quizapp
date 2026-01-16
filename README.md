# QuizMaster Pro - Dynamic Quiz Application

A dynamic quiz application with timer functionality, multiple categories, difficulty levels, and detailed result analysis with charts.

## 📋 Project Overview

This project includes:
1. **Quiz Application** - A complete web-based quiz with timer, category/difficulty selection, and result analysis
2. **Selenium Automation Tests** - Comprehensive test suite for automating quiz interactions

## 🚀 Features

### Quiz Application
- **Category Selection**: General Knowledge, Science, History, Technology
- **Difficulty Levels**: Easy (30s), Medium (20s), Hard (15s) per question
- **Countdown Timer**: Visual timer with color changes based on remaining time
- **Question Navigation**: Previous/Next buttons with question dot navigation
- **Result Analysis**: 
  - Score percentage with animated display
  - Correct/Incorrect/Unanswered breakdown
  - Time per question bar chart
  - Answer distribution pie chart
  - Performance analysis line chart
  - Detailed question review

### Technical Stack
- **Frontend**: HTML5, CSS3, JavaScript (ES6+)
- **Charts**: Chart.js
- **Testing**: Selenium WebDriver 4.x, TestNG, Maven
- **Reporting**: ExtentReports

## 📁 Project Structure

```
Frugal_assignment/
├── index.html              # Landing page
├── quiz.html               # Quiz page
├── results.html            # Results page
├── css/
│   └── styles.css          # Complete styling
├── js/
│   ├── questions.js        # Question bank (120 questions)
│   ├── quiz.js             # Quiz logic and timer
│   └── results.js          # Results and charts
└── selenium-tests/
    ├── pom.xml             # Maven configuration
    └── src/test/
        ├── java/
        │   ├── tests/
        │   │   ├── BaseTest.java
        │   │   └── QuizAutomationTest.java
        │   └── utils/
        │       ├── TestUtils.java
        │       └── ExtentReportListener.java
        └── resources/
            └── testng.xml
```

## 🎮 Running the Quiz Application

1. Simply open `index.html` in any modern browser
2. Select a category and difficulty level
3. Click "Start Quiz" to begin
4. Answer questions before the timer runs out
5. Submit to view detailed results

## 🧪 Running Automation Tests

### Prerequisites
- Java 11 or higher
- Maven 3.x
- Chrome browser installed

### Steps

1. Navigate to the selenium-tests directory:
   ```bash
   cd selenium-tests
   ```

2. Run tests with Maven:
   ```bash
   mvn clean test
   ```

3. View test outputs:
   - **Screenshots**: `test-output/screenshots/`
   - **Logs**: `test-output/logs/test-execution.log`
   - **HTML Report**: `test-output/reports/QuizTestReport_*.html`

## 📊 Test Scenarios

| Test | Description |
|------|-------------|
| 1. Verify Landing Page | Opens URL, verifies page load, prints URL and Title |
| 2. Start Quiz | Selects category/difficulty, clicks Start, verifies first question |
| 3. Question Navigation | Navigates through all questions, selects answers |
| 4. Submit Quiz | Clicks Submit, confirms, navigates to results |
| 5. Score Calculation | Verifies score, counts, charts, and review section |

## 📸 Test Outputs

- **Screenshots**: Captured at each significant step
- **Logs**: Detailed execution logs with timestamps
- **HTML Report**: Interactive ExtentReports with pass/fail status

## 🎨 Design Features

- Modern dark theme with glassmorphism
- Gradient backgrounds and floating shapes
- Smooth animations and transitions
- Fully responsive (desktop, tablet, mobile)
- Keyboard navigation support

## 👨‍💻 Author

Built for Frugal Testing Software Engineer Assignment

## 📄 License

This project is created for assessment purposes.
