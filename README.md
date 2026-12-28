# AccountingKit TypeScript quickstart

Create a draft invoice for Northwind Traders in the built-in Sandbox Ledger with
[AccountingKit SDK 0.3.0](https://www.npmjs.com/package/@accountingkit/sdk/v/0.3.0).
The example runs on Node.js 24 or later. It uses test data and requires no provider OAuth app.

1. In the [developer console](https://app.accountingkit.dev/auth/login), select **Test** and create an API key.
2. Run `npm ci` and `npm run typecheck` in this directory.
3. Save `ACCOUNTINGKIT_API_KEY=acct_test_...` in a local `.env` file. Keep the key out of source control, logs and chat.
4. Run `npm start` to create a draft for `order-10042`. Run it again to see the same connection, invoice and provider IDs.

The script checks test access with `getMe()` and reuses the active `typescript-quickstart` sandbox.
Run it only when you intend to create the demo draft. It looks up the exact order reference and
returns an existing draft. Multiple matches or a non-draft invoice stop the script. A missing
cached record alone cannot establish that an invoice was never created.

For a **different order**, run `npm start -- order-10043`. For a retry, keep the original order ID,
body and idempotency key. If a write times out or reports `write_outcome_unknown`, check the ledger
and any returned operation ID before trying again. Never change the order ID to bypass a conflict.

Upgrading from the earlier quickstart? A dependency on `^0.2.0` stays on the 0.2 line. Use this
checkout's lockfile for the typed connection and lookup methods.

- [API quickstart](https://docs.accountingkit.dev/docs/quickstart)
- [Six accounting APIs, one invoice](https://accountingkit.dev/guides/six-accounting-apis-one-invoice/)
