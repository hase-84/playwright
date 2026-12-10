# Bondar Academy FEATURES Test Plan

## Application Overview

Functional coverage for the requested Forms, Modal & Overlays, Extra Components, Charts, Tables & Data, and Auth pages in the Bondar Academy Playground. Tests use the public app at `https://playground.bondaracademy.com`. Authentication scenarios validate client-side form behavior only; they do not create accounts, submit password-reset requests, or change passwords.

## Test Scenarios

### 1. Forms Layouts

**Seed:** `tests/seed.spec.ts`

**File:** `tests/forms/forms-layouts.spec.ts`

#### 1.1. submits each Forms Layouts form

**Steps:**
1. Open `/pages/forms/layouts`.
2. Fill and submit the Inline form; check Remember me.
   - expect: Name and email remain in their inputs, and Remember me remains checked.
3. Fill and submit Using the Grid; select Option 2.
   - expect: Entered values remain, Option 2 is checked, and Disabled Option remains disabled.
4. Fill and send Form without labels.
   - expect: Recipients, Subject, and Message retain their entered values.
5. Fill and submit the Basic form; check Check me out.
   - expect: Entered values and checked state remain.
6. Fill and submit the Block form.
   - expect: First Name, Last Name, Email, and Website retain their values.
7. Fill and submit the Horizontal form; check Remember me.
   - expect: Entered values and checked state remain.

### 2. Datepicker

**Seed:** `tests/seed.spec.ts`

**File:** `tests/forms/datepicker.spec.ts`

#### 2.1. selects a common date, a date range, and a valid min/max date

**Steps:**
1. Open `/pages/forms/datepicker` and select today in Common Datepicker.
   - expect: The selected date appears in the input and the calendar closes.
2. Select the start and end dates in Datepicker With Range.
   - expect: Both dates appear in the field and the calendar closes after the range is complete.
3. Inspect Datepicker With Disabled Min Max Values and select a permitted date.
   - expect: Dates outside the allowed range are disabled; the selected date appears in the input.

### 3. Modal & Overlays

**Seed:** `tests/seed.spec.ts`

#### 3.1. Dialog component, template, delayed, iframe, backdrop, and random-name dialogs

**File:** `tests/features/modal-overlays.spec.ts`

**Steps:**
1. Open `/pages/modal-overlays/dialog`; open and dismiss the component dialog, then open and dismiss the template reminder.
   - expect: Each dialog displays its expected content and closes using its action button.
2. Open the 3-second delayed dialog.
   - expect: The reminder appears after the delay and can be dismissed.
3. Open each iframe dialog variant and press Escape.
   - expect: The Escape-enabled dialog closes; the Escape-disabled dialog stays open until dismissed.
4. Open both backdrop variants and click the backdrop.
   - expect: The backdrop-enabled dialog closes; the backdrop-disabled dialog remains open until dismissed.
5. Choose Enter Name.
   - expect: A random dialog opens and can be dismissed. If it presents the name form, submit a test name and expect it in the Names list.

#### 3.2. Window form and new-tab action

**File:** `tests/features/modal-overlays.spec.ts`

**Steps:**
1. Open `/pages/modal-overlays/window` and open the form window.
2. Fill Subject and Text.
   - expect: Both values remain in their fields.
3. Open the homepage in a new tab.
   - expect: A popup opens and the original page remains on the Window route.

#### 3.3. Popover interactions and variants

**File:** `tests/features/modal-overlays.spec.ts`

**Steps:**
1. Open `/pages/modal-overlays/popover`; activate the click and hover examples.
   - expect: The configured greeting appears.
2. Open the template form popover.
   - expect: Recipients, Subject, and Message fields are visible.
3. Inspect component-based Tabs, Form, and Card triggers and hover across Event Debouncing hint triggers.
   - expect: Both template and component variants are available; all hint triggers are visible and interactive.

#### 3.4. Toastr notification

**File:** `tests/features/modal-overlays.spec.ts`

**Steps:**
1. Open `/pages/modal-overlays/toastr`, configure title, message, and success type, then select Show Toast.
   - expect: A visible notification contains the configured title and message.
   - current observation: The public page creates an empty toaster container; this test is marked as an expected failure until the page renders notifications.

#### 3.5. Tooltip placements and color variants

**File:** `tests/features/modal-overlays.spec.ts`

**Steps:**
1. Open `/pages/modal-overlays/tooltip` and hover the icon tooltip.
   - expect: The tooltip text appears.
2. Inspect placement and color variants.
   - expect: Top, Right, Bottom, Left, Default, Primary, Success, Danger, Info, and Warning options are present.

### 4. Extra Components

**Seed:** `tests/seed.spec.ts`

**File:** `tests/features/extra-components.spec.ts`

#### 4.1. Standard, range, and custom-value calendars

**Steps:**
1. Open `/pages/extra-components/calendar`; select today in the standard calendar.
   - expect: The selected-day state is visible.
2. Select two dates in the range calendar.
   - expect: A selected range is displayed.
3. Select an in-month day in the custom-value calendar.
   - expect: The custom calendar marks the chosen day as selected.

#### 4.2. Drag & Drop list

**Steps:**
1. Open `/pages/extra-components/drag-drop`, add a uniquely named item, and drag it to the completed list.
   - expect: The item appears in the destination list.
2. Delete the moved item.
   - expect: The item is removed.

#### 4.3. PDF Download

**Steps:**
1. Open `/pages/extra-components/pdf-download` and select Download PDF.
   - expect: A PDF download event occurs and the suggested filename ends in `.pdf`.

### 5. Charts

**Seed:** `tests/seed.spec.ts`

**File:** `tests/features/charts.spec.ts`

#### 5.1. Echarts sections render

**Steps:**
1. Open `/pages/charts/echarts`.
   - expect: Pie, Bar, Line, Multiple x-axis, Area Stack, Bar Animation, and Radar sections are visible, with seven rendered canvases.

### 6. Tables & Data

**Seed:** `tests/seed.spec.ts`

**File:** `tests/features/tables.spec.ts`

#### 6.1. Smart Table filtering, pagination, and row actions

**Steps:**
1. Open `/pages/tables/smart-table`, filter First Name by Mark.
   - expect: The matching row is displayed and non-matching rows are filtered out.
2. Clear the filter and navigate to page 2.
   - expect: The next page's first row is displayed.
3. Add a row, edit its First Name, then delete it and accept the confirmation.
   - expect: The new and updated values appear; the deleted row is absent.
   - current observation: The public page's inline add row has zero height in Firefox, making Create non-interactable; this browser-specific case is skipped with that reason.

#### 6.2. Tree Grid expand and search

**Steps:**
1. Open `/pages/tables/tree-grid` and expand Projects.
   - expect: Child project entries are displayed.
2. Search for Reports.
   - expect: Reports remains visible and the unrelated Projects row is hidden.

### 7. Auth

**Seed:** `tests/seed.spec.ts`

**File:** `tests/features/auth.spec.ts`

#### 7.1. Login, Register, Request Password, and Reset Password validation

**Steps:**
1. Open `/auth/login`, verify Log In is disabled, then enter a valid-shaped email and password.
   - expect: Log In becomes enabled and Forgot Password links to `/auth/request-password`.
2. Open `/auth/register`, verify Register is disabled, then complete required fields and accept Terms & Conditions.
   - expect: Register becomes enabled.
3. Open `/auth/request-password`, verify Request Password is disabled, then enter a valid-shaped email.
   - expect: Request Password becomes enabled.
4. Open `/auth/reset-password`, verify Change Password is disabled, then enter matching new passwords.
   - expect: Change Password becomes enabled.
