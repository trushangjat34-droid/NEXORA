export type ToolStatus = 'v1-shell' | 'coming-soon'

export interface ToolTask { id: string; label: string }

export interface ToolManifest {
  id: string
  path: string
  name: string
  short: string
  description: string
  icon: string
  status: ToolStatus
  availableIn: string
  formats: string[]
  tasks: ToolTask[]
  examples: string[]
  keywords: string[]
  accent: 'blue' | 'cyan' | 'purple' | 'orange'
}

export const TOOLS: ToolManifest[] = [
  {
    id: 'excel', path: 'excel', name: 'Excel & Data Solver', short: 'Clean, compare and summarise spreadsheets',
    description: 'Work with Excel and CSV files: clean messy data, remove duplicates, find missing values, generate formulas and summaries.',
    icon: 'table', status: 'v1-shell', availableIn: 'V2', accent: 'blue',
    formats: ['.xlsx', '.csv'],
    tasks: [
      { id: 'clean', label: 'Clean messy data' }, { id: 'dupes', label: 'Find and remove duplicates' },
      { id: 'missing', label: 'Find missing values' }, { id: 'formula', label: 'Generate a formula' },
      { id: 'compare', label: 'Compare two spreadsheets' }, { id: 'summary', label: 'Summarise the data' }
    ],
    examples: ['Remove duplicate rows based on the Email column', 'Show me which cells are empty', 'Add a Total column that multiplies Quantity by Price'],
    keywords: ['excel', 'spreadsheet', 'csv', 'xlsx', 'duplicate', 'duplicates', 'formula', 'column', 'rows', 'sheet', 'missing', 'clean data', 'pivot']
  },
  {
    id: 'documents', path: 'documents', name: 'Documents & PDF', short: 'Summarise, compare and extract from documents',
    description: 'Upload PDFs and documents to summarise them, pull out key information, extract tables or compare two versions.',
    icon: 'file', status: 'v1-shell', availableIn: 'V4', accent: 'purple',
    formats: ['.pdf', '.docx', '.txt'],
    tasks: [
      { id: 'summarise', label: 'Summarise a document' }, { id: 'extract', label: 'Extract key information' },
      { id: 'tables', label: 'Extract tables' }, { id: 'compare', label: 'Compare two documents' }
    ],
    examples: ['Summarise this contract in one page', 'List all dates and amounts mentioned', 'What changed between these two versions?'],
    keywords: ['pdf', 'document', 'contract', 'docx', 'word', 'summarise', 'summarize', 'compare documents', 'extract tables']
  },
  {
    id: 'mail', path: 'mail', name: 'Mail Assistant', short: 'Draft, rewrite and reply to emails',
    description: 'Write professional emails, improve tone and grammar, summarise long threads and pull out tasks and deadlines. Nothing is ever sent for you.',
    icon: 'mail', status: 'v1-shell', availableIn: 'V4', accent: 'cyan',
    formats: ['.txt', 'Pasted text'],
    tasks: [
      { id: 'draft', label: 'Draft a new email' }, { id: 'rewrite', label: 'Rewrite my email' },
      { id: 'reply', label: 'Write a reply' }, { id: 'thread', label: 'Summarise an email thread' }, { id: 'tasks', label: 'Find tasks and deadlines' }
    ],
    examples: ['Write a polite follow-up to a client who has not replied in a week', 'Make this email sound more professional', 'List the deadlines mentioned in this thread'],
    keywords: ['email', 'mail', 'reply', 'follow-up', 'follow up', 'inbox', 'thread', 'subject line']
  },
  {
    id: 'reports', path: 'reports', name: 'Report Generator', short: 'Turn data into professional reports',
    description: 'Create daily, weekly and monthly reports and management summaries from your data, ready to export.',
    icon: 'chart', status: 'v1-shell', availableIn: 'V5', accent: 'orange',
    formats: ['.xlsx', '.csv'],
    tasks: [
      { id: 'weekly', label: 'Weekly report' }, { id: 'monthly', label: 'Monthly report' },
      { id: 'management', label: 'Management summary' }, { id: 'financial', label: 'Financial summary' }
    ],
    examples: ['Create a weekly sales report from this file', 'Prepare a one-page management summary', 'Compare this month with last month'],
    keywords: ['report', 'weekly', 'monthly', 'daily', 'management summary', 'dashboard', 'financial']
  },
  {
    id: 'extraction', path: 'extraction', name: 'Data Extraction', short: 'Pull structured data from invoices and scans',
    description: 'Extract fields from invoices, PDFs and images into a spreadsheet, with warnings when something looks wrong.',
    icon: 'scan', status: 'v1-shell', availableIn: 'V6', accent: 'purple',
    formats: ['.pdf', '.png', '.jpg'],
    tasks: [
      { id: 'invoice', label: 'Extract invoice details' }, { id: 'table', label: 'Convert a table to a spreadsheet' },
      { id: 'contacts', label: 'Extract customer details' }
    ],
    examples: ['Get the invoice number, date and total from these invoices', 'Turn the table in this scan into a spreadsheet'],
    keywords: ['invoice', 'ocr', 'scan', 'extract', 'receipt', 'image', 'bill']
  },
  {
    id: 'writing', path: 'writing', name: 'Writing Assistant', short: 'Rewrite, correct and translate',
    description: 'Improve grammar and tone, summarise text, write formal letters and business descriptions.',
    icon: 'pen', status: 'v1-shell', availableIn: 'V4', accent: 'blue',
    formats: ['.txt', '.docx', 'Pasted text'],
    tasks: [
      { id: 'rewrite', label: 'Rewrite professionally' }, { id: 'grammar', label: 'Fix grammar' },
      { id: 'summarise', label: 'Summarise text' }, { id: 'letter', label: 'Write a formal letter' }, { id: 'translate', label: 'Translate' }
    ],
    examples: ['Fix the grammar in this paragraph', 'Write a formal letter requesting a meeting', 'Make this description shorter and clearer'],
    keywords: ['write', 'rewrite', 'grammar', 'letter', 'translate', 'proofread', 'tone', 'paragraph']
  }
]

export const COMING_SOON = [
  { name: 'Meeting Assistant', phase: 'Phase 2', note: 'Notes, summaries and action items' },
  { name: 'Presentation Maker', phase: 'Phase 2', note: 'Build slide decks from your content' },
  { name: 'Finance & Accounting Assistant', phase: 'Phase 2', note: 'Reconciliations and finance summaries' },
  { name: 'HR & Employee Assistant', phase: 'Phase 2', note: 'Policies, letters and onboarding documents' },
  { name: 'Workflow Automation', phase: 'Phase 3', note: 'Repeat common tasks automatically' },
  { name: 'Company Knowledge Assistant', phase: 'Phase 3', note: 'Search your own company documents' },
  { name: 'Business Intelligence', phase: 'Phase 3', note: 'Deeper analysis across your data' }
]

export const toolById = (id: string) => TOOLS.find(t => t.id === id)

/** Rules-based router. Real keyword scoring, no AI involved. Returns best match or null. */
export function routeTask(text: string): ToolManifest | null {
  const t = text.toLowerCase()
  let best: ToolManifest | null = null
  let bestScore = 0
  for (const tool of TOOLS) {
    let score = 0
    for (const k of tool.keywords) if (t.includes(k)) score += k.includes(' ') ? 2 : 1
    if (score > bestScore) { best = tool; bestScore = score }
  }
  return best
}
