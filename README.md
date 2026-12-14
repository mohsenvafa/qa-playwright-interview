# Harbor QA interview

Use Node 22.12+ (22.x) or 24.x. From this directory run:

    npm ci
    npx playwright install chromium
    npm test

On Linux use npx playwright install --with-deps chromium for browser dependencies.
Codespaces runs both installation steps at creation. Wait for setup to finish.

Run npm start to explore the app at http://127.0.0.1:4200 or open forwarded port 4200 in Codespaces.
Leave that terminal running and use npm test in another terminal. Tests can also start the app automatically.
For a local desktop visual run use npm test -- --headed.

## Exercise

Work in tests/transfer.spec.ts. Keep the smoke test. Enable the skipped test and complete it.
Start on Dashboard, navigate to Transfer Fund, submit a valid transfer and check the confirmation.
Then add a negative case of your choice. Explain how you know the transfer succeeded.

Use fictional data only. Both accounts are available. All fields are required.
Try recipient 0123456789 (exactly 10 digits), amount 25.50 (USD 0.01 through 10000 with up to two decimals)
and description Lunch (1 to 120 characters, no blank descriptions).
The app sends POST /api/transfers with sourceAccount (checking or savings), recipientAccountNumber (string),
amount (number) and description (string). The fake API returns 201 with a generated reference.
No money moves and nothing is persisted. A failed request should allow retry.

This is an Angular standalone app using Vite and Angular JIT. The API runs only on the Vite development server.
