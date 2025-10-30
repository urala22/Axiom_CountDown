# Testing Guide for Axiom 2025 Countdown Timer

This guide provides step-by-step instructions for manually testing all features of the Axiom 2025 countdown timer.

## Quick Test Checklist

- [ ] Timer displays 24:00:00 on initial load
- [ ] "Let's begin" button is visible and clickable
- [ ] Button hides after clicking
- [ ] Timer counts down correctly (verify after 5-10 seconds)
- [ ] Timer persists after page reload
- [ ] Timer shows end state after 24 hours (or simulated)
- [ ] "Start New Session" button appears after timer ends
- [ ] Keyboard navigation works (Tab, Enter, Space)
- [ ] Screen reader announces timer updates
- [ ] Responsive on mobile devices

## Detailed Test Procedures

### Test 1: Initial State
**Expected Behavior**: Page loads with timer showing 24:00:00 and "Let's begin" button visible.

**Steps**:
1. Open http://localhost:5173/ in a fresh browser window
2. Clear localStorage: Open DevTools → Application → Local Storage → Clear
3. Refresh the page
4. Verify timer shows "24:00:00"
5. Verify "Let's begin" button is visible

**Pass Criteria**: ✅ Timer shows 24:00:00, button is visible

---

### Test 2: Start Timer
**Expected Behavior**: Clicking button starts countdown and hides button.

**Steps**:
1. Click "Let's begin" button
2. Verify button disappears
3. Verify timer starts counting down
4. Wait 5 seconds
5. Verify timer shows approximately 23:59:55

**Pass Criteria**: ✅ Button hides, timer counts down accurately

---

### Test 3: localStorage Persistence
**Expected Behavior**: Timer continues from correct position after page reload.

**Steps**:
1. Start the timer (if not already running)
2. Wait 10 seconds
3. Note the current time (e.g., 23:59:50)
4. Refresh the page (F5 or Ctrl+R)
5. Verify timer continues from approximately the same time

**Pass Criteria**: ✅ Timer resumes from correct position (±1-2 seconds)

---

### Test 4: Prevent Multiple Starts
**Expected Behavior**: Cannot start multiple timers simultaneously.

**Steps**:
1. Start the timer
2. Open DevTools → Console
3. Try to execute: `localStorage.setItem('axiom2025StartTime', Date.now())`
4. Refresh the page
5. Verify only one timer is running (not multiple)

**Pass Criteria**: ✅ Only one timer instance runs

---

### Test 5: Expired Timer (Simulated)
**Expected Behavior**: Timer shows end state if > 24 hours have elapsed.

**Steps**:
1. Open DevTools → Console
2. Execute: `localStorage.setItem('axiom2025StartTime', Date.now() - 25*60*60*1000)`
3. Refresh the page
4. Verify timer shows 00:00:00
5. Verify "Time's up!" message appears
6. Verify "Start New Session" button is visible

**Pass Criteria**: ✅ End state displayed correctly

---

### Test 6: Restart After Completion
**Expected Behavior**: Can start a new 24-hour session after timer ends.

**Steps**:
1. Simulate expired timer (see Test 5)
2. Click "Start New Session" button
3. Verify timer resets to 24:00:00
4. Verify timer starts counting down
5. Verify "Let's begin" button is hidden

**Pass Criteria**: ✅ New session starts correctly

---

### Test 7: Keyboard Navigation
**Expected Behavior**: All functionality accessible via keyboard.

**Steps**:
1. Load the page
2. Press Tab key
3. Verify "Let's begin" button receives focus (visible focus ring)
4. Press Enter or Space
5. Verify timer starts
6. Simulate expired timer
7. Press Tab to focus "Start New Session" button
8. Press Enter to restart

**Pass Criteria**: ✅ All buttons accessible and functional via keyboard

---

### Test 8: Screen Reader Accessibility
**Expected Behavior**: Timer updates announced to screen readers.

**Tools**: NVDA (Windows), VoiceOver (Mac), or JAWS

**Steps**:
1. Enable screen reader
2. Navigate to the page
3. Verify page title is announced: "Axiom 2025 - 24-Hour Hackathon Countdown"
4. Verify timer is announced with current time
5. Start the timer
6. Verify timer updates are announced (may be throttled)
7. Navigate to button with Tab
8. Verify button label is announced

**Pass Criteria**: ✅ All content accessible via screen reader

---

### Test 9: Mobile Responsiveness
**Expected Behavior**: Layout adapts to small screens.

**Steps**:
1. Open DevTools → Toggle device toolbar (Ctrl+Shift+M)
2. Test on various screen sizes:
   - iPhone SE (375px)
   - iPhone 12 Pro (390px)
   - iPad (768px)
   - Desktop (1920px)
3. Verify timer digits are readable on all sizes
4. Verify button is easily tappable (minimum 44x44px)
5. Verify no horizontal scrolling
6. Verify text doesn't overflow

**Pass Criteria**: ✅ Responsive on all tested screen sizes

---

### Test 10: Color Contrast (Accessibility)
**Expected Behavior**: All text meets WCAG AA contrast ratio (4.5:1).

**Tools**: Browser DevTools or WebAIM Contrast Checker

**Steps**:
1. Inspect timer digits (white on blue/purple gradient)
2. Verify contrast ratio ≥ 4.5:1
3. Inspect button text (white on blue/purple)
4. Verify contrast ratio ≥ 4.5:1
5. Inspect footer text (gray on dark background)
6. Verify contrast ratio ≥ 4.5:1

**Pass Criteria**: ✅ All text meets minimum contrast requirements

---

### Test 11: Focus Indicators
**Expected Behavior**: Visible focus ring on all interactive elements.

**Steps**:
1. Use keyboard to navigate (Tab key)
2. Verify "Let's begin" button shows focus ring
3. Verify focus ring is clearly visible (blue, 4px)
4. Simulate expired timer
5. Verify "Start New Session" button shows focus ring

**Pass Criteria**: ✅ Focus indicators visible and clear

---

### Test 12: Timer Accuracy
**Expected Behavior**: Timer remains accurate over time.

**Steps**:
1. Start the timer
2. Note the system time
3. Wait 60 seconds (use a stopwatch)
4. Verify timer decreased by exactly 60 seconds
5. Open another tab and wait 30 seconds
6. Return to timer tab
7. Verify timer is still accurate (not paused)

**Pass Criteria**: ✅ Timer accurate even when tab is inactive

---

### Test 13: Edge Case - Clock Change
**Expected Behavior**: Timer handles system clock changes gracefully.

**Steps**:
1. Start the timer
2. Open DevTools → Console
3. Note current remaining time
4. Change system clock forward 1 hour
5. Refresh the page
6. Verify timer adjusted correctly (1 hour less remaining)
7. Verify no negative time displayed

**Pass Criteria**: ✅ Timer handles clock changes without errors

---

### Test 14: Browser Compatibility
**Expected Behavior**: Works on all modern browsers.

**Browsers to Test**:
- Chrome/Edge 90+
- Firefox 88+
- Safari 14+

**Steps**:
1. Open the app in each browser
2. Run Tests 1-7 in each browser
3. Verify consistent behavior

**Pass Criteria**: ✅ Works consistently across browsers

---

## Performance Testing

### Load Time
**Expected**: Page loads in < 2 seconds on 3G connection

**Steps**:
1. Open DevTools → Network tab
2. Throttle to "Fast 3G"
3. Refresh the page
4. Verify page is interactive in < 2 seconds

---

### Memory Usage
**Expected**: No memory leaks during extended use

**Steps**:
1. Open DevTools → Performance Monitor
2. Start the timer
3. Let it run for 5 minutes
4. Verify memory usage remains stable (no continuous increase)

---

## Automated Testing (Optional)

If you've set up automated tests:

```bash
npm test
```

This will run the test suite defined in `src/components/Timer.test.js`.

---

## Bug Reporting

If you find any issues during testing, please report them with:

1. **Test number** that failed
2. **Browser** and version
3. **Steps to reproduce**
4. **Expected behavior**
5. **Actual behavior**
6. **Screenshots** (if applicable)

---

## Test Results Template

```
Date: ___________
Tester: ___________
Browser: ___________

Test 1: Initial State                    [ ] Pass [ ] Fail
Test 2: Start Timer                       [ ] Pass [ ] Fail
Test 3: localStorage Persistence          [ ] Pass [ ] Fail
Test 4: Prevent Multiple Starts           [ ] Pass [ ] Fail
Test 5: Expired Timer                     [ ] Pass [ ] Fail
Test 6: Restart After Completion          [ ] Pass [ ] Fail
Test 7: Keyboard Navigation               [ ] Pass [ ] Fail
Test 8: Screen Reader Accessibility       [ ] Pass [ ] Fail
Test 9: Mobile Responsiveness             [ ] Pass [ ] Fail
Test 10: Color Contrast                   [ ] Pass [ ] Fail
Test 11: Focus Indicators                 [ ] Pass [ ] Fail
Test 12: Timer Accuracy                   [ ] Pass [ ] Fail
Test 13: Edge Case - Clock Change         [ ] Pass [ ] Fail
Test 14: Browser Compatibility            [ ] Pass [ ] Fail

Notes:
_________________________________________________________________
_________________________________________________________________
```

---

**Happy Testing! 🎉**

