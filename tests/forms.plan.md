# Bondar Academy Forms and Datepicker Test Plan

## Application Overview

Functional coverage for the Forms Layouts and Datepicker pages in Bondar Academy Playground. Form Layouts includes Inline form, Using the Grid, Form without labels, Basic form, Block form, and Horizontal form. Datepicker includes Common Datepicker, Datepicker With Range, and Datepicker With Disabled Min Max Values.

## Test Scenarios

### 1. Forms Layouts

**Seed:** `tests/seed.spec.ts`

#### 1.1. navigates between Forms pages from the FEATURES menu

**File:** `tests/forms/forms-navigation.spec.ts`

**Steps:**
  1. Open the Playground IoT Dashboard and use the FEATURES > Forms navigation links to open Form Layouts, then Datepicker.
    - expect: The Form Layouts route is /pages/forms/layouts and all six form section titles are visible.
    - expect: The Datepicker route is /pages/forms/datepicker and Common Datepicker, Datepicker With Range, and Datepicker With Disabled Min Max Values are visible.

#### 1.2. submits the Inline form

**File:** `tests/forms/forms-layouts.spec.ts`

**Steps:**
  1. Fill Jane Doe and Email, check Remember me, and click Submit.
    - expect: The entered name and email remain in their fields.
    - expect: Remember me remains checked.

#### 1.3. submits the Using the Grid form

**File:** `tests/forms/forms-layouts.spec.ts`

**Steps:**
  1. Fill Email and Password, select Option 2, verify Disabled Option cannot be selected, and click Sign in.
    - expect: The entered values remain in their fields.
    - expect: Option 2 is checked and Disabled Option is disabled.

#### 1.4. submits Form without labels

**File:** `tests/forms/forms-layouts.spec.ts`

**Steps:**
  1. Fill Recipients, Subject, and Message, then click Send.
    - expect: All entered values remain in their corresponding fields.

#### 1.5. submits the Basic form

**File:** `tests/forms/forms-layouts.spec.ts`

**Steps:**
  1. Fill Email and Password, check Check me out, and click Submit.
    - expect: The entered values remain in their fields.
    - expect: Check me out remains checked.

#### 1.6. submits the Block form

**File:** `tests/forms/forms-layouts.spec.ts`

**Steps:**
  1. Fill First Name, Last Name, Email, and Website, then click Submit.
    - expect: All four entered values remain in their corresponding fields.

#### 1.7. submits the Horizontal form

**File:** `tests/forms/forms-layouts.spec.ts`

**Steps:**
  1. Fill Email and Password, check Remember me, and click Sign in.
    - expect: The entered values remain in their fields.
    - expect: Remember me remains checked.

### 2. Datepicker

**Seed:** `tests/seed.spec.ts`

#### 2.1. selects a date in Common Datepicker

**File:** `tests/forms/datepicker.spec.ts`

**Steps:**
  1. Open Form Picker and choose the current date from its calendar.
    - expect: The picker field contains the selected date in a readable format.
    - expect: The calendar closes after selection.

#### 2.2. selects a date range

**File:** `tests/forms/datepicker.spec.ts`

**Steps:**
  1. Open Range Picker, choose two dates in chronological order, and complete the range.
    - expect: The field displays both start and end dates.
    - expect: The calendar closes after the end date is selected.

#### 2.3. enforces disabled minimum and maximum dates

**File:** `tests/forms/datepicker.spec.ts`

**Steps:**
  1. Open Min Max Picker and inspect the date grid, then select the current date.
    - expect: Dates outside the allowed minimum/maximum range are disabled.
    - expect: The current date is selectable and appears in the input after selection.
