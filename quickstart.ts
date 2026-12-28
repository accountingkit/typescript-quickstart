import {AccountingKitClient, AccountingKitError} from '@accountingkit/sdk'

const apiKey = process.env.ACCOUNTINGKIT_API_KEY
if (!apiKey?.startsWith('acct_test_')) {
  throw new Error('Set ACCOUNTINGKIT_API_KEY to an AccountingKit test key (acct_test_...).')
}

const orderId = process.argv[2] ?? 'order-10042'
if (!/^[a-zA-Z0-9_-]{1,80}$/.test(orderId)) {
  throw new Error('Use an order ID of 1 to 80 letters, digits, underscores, or hyphens.')
}

const accounting = new AccountingKitClient({apiKey, timeoutMs: 15_000})

async function sandbox() {
  const access = await accounting.getMe()
  if (access.environment !== 'test' || !access.permissions.provider_operations) {
    throw new Error('Check your test environment permissions.')
  }
  const demo = 'typescript-quickstart'
  const existing = (await accounting.listConnections()).find(
    c => c.provider === 'sandbox' && c.external_account_id === demo && c.status === 'active',
  )
  if (!existing && !access.permissions.create_sandbox) {
    throw new Error('Check your test connection limit.')
  }
  const ledger = existing ?? (await accounting.createSandboxConnection({external_account_id: demo}))
  if (
    ledger.provider !== 'sandbox' ||
    ledger.environment !== 'test' ||
    ledger.status !== 'active' ||
    ledger.retention_mode !== 'cached' ||
    ledger.external_account_id !== demo
  ) {
    throw new Error('Expected an active, cached test Sandbox Ledger.')
  }
  return ledger.connection_id
}

async function draft(connectionId: string) {
  const {invoices} = accounting.connection(connectionId)
  const match = await invoices.findByReference(orderId)
  if (match.kind === 'ambiguous') throw new Error('Multiple invoices match. Check the ledger.')
  if (match.kind === 'found') {
    if (match.invoice.status !== 'draft') throw new Error('An invoice already uses this order ID.')
    return match.invoice
  }

  return invoices.create(
    {
      external_reference: orderId,
      contact_id: 'sbx-contact-northwind',
      status: 'draft',
      line_items: [{description: 'Implementation', quantity: 1, unit_amount: 1200}],
    },
    `typescript-quickstart-invoice-${orderId}`,
  )
}

try {
  const connectionId = await sandbox()
  const invoice = await draft(connectionId)
  console.log({connectionId, invoiceId: invoice.id, providerId: invoice.provider_id})
} catch (error) {
  if (!(error instanceof AccountingKitError)) throw error
  const {status, code, requestId, details} = error
  console.error({
    status,
    code,
    requestId,
    reason: details?.reason,
    operationId: details?.operation_id,
  })
  console.error('Check the original order in the Sandbox Ledger before retrying.')
  process.exitCode = 1
}
