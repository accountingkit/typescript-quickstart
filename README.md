# AccountingKit TypeScript quickstart

Create a draft invoice in AccountingKit’s built-in Sandbox Ledger using the
[TypeScript SDK](https://github.com/accountingkit/sdk). The ledger is pre-seeded with contacts and
requires an AccountingKit test key. You can run the example without a provider OAuth app.

1. In the [developer console](https://app.accountingkit.dev/auth/login), select Test and create an API key.
2. With Node.js 24 or later, run `npm ci` in this directory.
3. Save `ACCOUNTINGKIT_API_KEY=acct_test_...` in a local `.env` file and run `npm start`.

The script prints the connection ID and the invoice IDs. Run `npm start` again with the same order
ID and input to retry with the same idempotency key. To create another draft, run
`npm start -- order-10043`.

- [API quickstart](https://docs.accountingkit.dev/docs/quickstart)
- [Six accounting APIs, one invoice](https://accountingkit.dev/guides/six-accounting-apis-one-invoice/)
