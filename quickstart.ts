import {AccountingKitClient} from '@accountingkit/sdk'

const apiKey = process.env.ACCOUNTINGKIT_API_KEY
if (!apiKey?.startsWith('acct_test_')) {
  throw new Error('Set ACCOUNTINGKIT_API_KEY to an AccountingKit test key (acct_test_...).')
}

const orderId = process.argv[2] ?? 'order-10042'
if (!/^[a-zA-Z0-9_-]{1,80}$/.test(orderId)) {
  throw new Error('Use an order ID of 1 to 80 letters, digits, underscores, or hyphens.')
}

const accounting = new AccountingKitClient({apiKey})
const {connection_id} = await accounting.createSandboxConnection({
  external_account_id: 'typescript-quickstart',
})

const {data: contacts} = await accounting.listResources(connection_id, 'contacts')
const contact = contacts[0]
if (!contact) throw new Error('The Sandbox Ledger has no contacts.')

const invoice = await accounting.createResource(
  connection_id,
  'invoices',
  {
    external_reference: orderId,
    contact_id: contact.provider_id,
    status: 'draft',
    line_items: [{description: 'Implementation', quantity: 1, unit_amount: 1200}],
  },
  `typescript-quickstart-invoice-${orderId}`,
)

console.log({connectionId: connection_id, invoiceId: invoice.id, providerId: invoice.provider_id})
