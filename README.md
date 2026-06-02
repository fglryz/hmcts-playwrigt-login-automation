# Login Test Automation Framework

This project is a Playwright + TypeScript test automation framework for login functionality.

## Tools

- Playwright
- TypeScript
- Page Object Model
- HTML Report

## How to Install

npm install

## How to Run Tests

npx playwright test

## How to View Report

npx playwright show-report

## Design Choices

- Page Object Model used for maintainability
- Test data separated from test logic
- Positive , negative  and edgecase login scenarios included
- Playwright auto-waits used instead of hard waits
- Screenshots and traces enabled for failed tests

## Future Improvements

- Add GitHub Actions pipeline
- Add API tests
- Add accessibility checks
- Add cross-browser execution
