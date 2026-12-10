# Bondar Academy IoT Dashboard Smoke Test Plan

## Application Overview

Smoke coverage for the public Bondar Academy IoT Dashboard at https://playground.bondaracademy.com/pages/iot-dashboard. The page renders device-status cards, room-management options, usage/weather panels, and security-camera controls. A theme selector offers Light, Dark, Cosmic, and Corporate modes.

## Test Scenarios

### 1. IoT Dashboard smoke tests

**Seed:** `tests/seed.spec.ts`

#### 1.1. renders the IoT dashboard overview

**File:** `tests/iot-dashboard/dashboard-overview.spec.ts`

**Steps:**
  1. Navigate directly to https://playground.bondaracademy.com/pages/iot-dashboard.
    - expect: The browser remains on /pages/iot-dashboard and the page title is ui-playground-bondaracademy.
    - expect: The IoT Dashboard navigation item is visible.
  2. Inspect the dashboard overview without changing controls.
    - expect: Room Management and its Kitchen, Bedroom, Hallway, and Living Room options are visible.
    - expect: The device cards Roller Shades, Wireless Audio, and Coffee Maker are visible with their current ON statuses.
    - expect: Temperature, Humidity, Solar Energy Consumption, Traffic Consumption, and Security Cameras sections are visible.

#### 1.2. changes the dashboard theme

**File:** `tests/iot-dashboard/theme-selector.spec.ts`

**Steps:**
  1. Navigate to the IoT Dashboard and open the Light theme selector.
    - expect: The theme options Light, Dark, Cosmic, and Corporate are available.
  2. Choose Dark from the theme options.
    - expect: The theme selector displays Dark after selection.
    - expect: The IoT Dashboard remains rendered at the same route.
