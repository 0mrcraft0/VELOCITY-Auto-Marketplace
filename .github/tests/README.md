# Browser checks

GitHub Actions runs the browser tests on pushes to main, pull requests targeting main and manual runs. Chromium checks Russian and English layouts at 320, 390 and 1440 pixels across three scenarios. Only a successful run on main can publish to GitHub Pages. Pull requests run tests without deployment permissions.

For a local run, install Node.js 24 and Playwright 1.66.1, install Chromium with Playwright, then run `node .github/tests/check.cjs` from the repository root. To use a local Edge installation, set `BROWSER_PATH` to the executable and `PW_LIB` to the path of playwright-core. The local pre-push hook on the original development workstation is not copied during a clone.
