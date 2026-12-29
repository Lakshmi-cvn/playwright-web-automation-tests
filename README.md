# Playwright Web Automation Tests

A web UI automation testing practice project using
Playwright, JavaScript and Node.js.

This project demonstrates my hands-on learning of
browser automation, locators, assertions and
positive and negative testing.

## Technologies Used

- JavaScript
- Node.js
- Playwright Test
- Visual Studio Code

## Project Structure

```text
playwright-web-automation-tests/
├── tests/
│   ├── login.spec.js
│   └── myfirsttest.spec.js
├── playwright.config.js
├── package.json
├── package-lock.json
├── .gitignore
└── README.md
```

## Automated Test Scenarios

### 1. SauceDemo Login Testing

Application: https://www.saucedemo.com/

File: `tests/login.spec.js`

#### Test 1: Successful Login

Steps:
1. Navigate to the SauceDemo login page.
2. Enter a valid username.
3. Enter a valid password.
4. Click the Login button.
5. Verify navigation to the inventory page.

Expected result:
The user successfully reaches the inventory page.

#### Test 2: Invalid Password

Steps:
1. Navigate to the SauceDemo login page.
2. Enter a valid username.
3. Enter an incorrect password.
4. Click the Login button.
5. Verify that an error message appears.

Expected result:
The application displays an appropriate login error.

### 2. Playwright Website Title Verification

Application: https://playwright.dev/

File: `tests/myfirsttest.spec.js`

Steps:
1. Navigate to the Playwright website.
2. Verify that the page title contains "Playwright".

Expected result:
The page title assertion passes.

## Testing Concepts Practised

- Functional testing
- Positive testing
- Negative testing
- Browser automation
- Element locators
- Assertions
- Expected versus actual results

## Playwright Features Used

- `test()`
- `expect()`
- `page.goto()`
- `page.locator()`
- `fill()`
- `click()`
- `toHaveURL()`
- `toBeVisible()`
- `toContainText()`
- `toHaveTitle()`

## How to Run the Tests

### Prerequisites

Install Node.js and npm.

### 1. Install dependencies

Open a terminal in the project directory:

```bash
npm ci
```

### 2. Install Playwright browsers

```bash
npx playwright install
```

### 3. Run all tests

```bash
npx playwright test
```

### 4. Run tests with a visible browser

```bash
npx playwright test --headed
```

### 5. View the HTML test report

```bash
npx playwright show-report
```

## Current Project Scope

This is a learning and portfolio project.

It currently contains three test cases:

1. Successful SauceDemo login
2. Invalid-password login
3. Playwright website title verification

## Future Improvements

- Add more SauceDemo test scenarios.
- Introduce reusable test data.
- Improve test organisation.
- Configure GitHub Actions for automated execution.
- Practise additional Playwright assertions and locators.
