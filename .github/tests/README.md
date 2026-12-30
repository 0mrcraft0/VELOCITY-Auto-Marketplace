# Browser checks

Run from the repository root with Node.js and Playwright 1.66.1 installed. Use node .github/tests/check.cjs after installing Chromium. For a local Edge installation, set BROWSER_PATH and point PW_LIB to playwright-core. The original development workstation runs the checks in its local pre-push hook, which is not copied during a clone.
