# Playwright Web Automation POC

## Overview

This POC demonstrates web automation using **Playwright with TypeScript** and the **Page Object Model (POM)** design pattern.

The automation is implemented against the **EaseMyTrip** website and focuses on flight search and validation of flight details.

## Application Under Test

- **Website:** EaseMyTrip
- **Automation Tool:** Playwright
- **Language:** TypeScript
- **Design Pattern:** Page Object Model (POM)

## Automated Scenarios

### 1. Flight Search

Automated the flight search functionality on EaseMyTrip, including:

- Selecting the source city
- Selecting the destination city
- Selecting the travel date
- Searching for available flights

### 2. Flight Details Validation

The automation captures flight details from the search results and validates them against the details displayed after opening the corresponding flight.

This ensures that the flight information displayed before and after opening the flight remains consistent.

### 3. Dynamic Calendar Handling

Implemented a dynamic calendar utility for selecting travel dates.

The automation:

1. Opens the calendar.
2. Identifies the currently displayed month.
3. Checks whether the required month is available.
4. If the required month is not available, clicks the **Next** button.
5. Continues navigating through the months until the required month is displayed.
6. Selects the required date.

This approach avoids hardcoded month navigation and allows the test to work with different travel dates.

## Framework Features

- Playwright with TypeScript
- Page Object Model (POM)
- Reusable page methods
- Dynamic calendar handling
- Flight detail validation
- Test data driven execution
- Reusable utilities and helper functions
- Playwright HTML reporting

## Project Structure

```text
├── fixtures/
├── pages/
├── test_data/
├── tests/
├── utils/
├── playwright.config.ts
├── package.json
└── tsconfig.json
