import { GoogleSpreadsheet } from 'google-spreadsheet'
import { JWT } from 'google-auth-library'

const SCOPES = [
  'https://www.googleapis.com/auth/spreadsheets',
]

function getDoc() {
  const sheetId = process.env.GOOGLE_SHEET_ID
  const email = process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL
  const key = process.env.GOOGLE_PRIVATE_KEY

  if (!sheetId || !email || !key) {
    throw new Error('Missing Google Sheets environment variables')
  }

  const serviceAccountAuth = new JWT({
    email,
    key: key.replace(/\\n/g, '\n'),
    scopes: SCOPES,
  })
  return new GoogleSpreadsheet(sheetId, serviceAccountAuth)
}

async function ensureSheets(doc: GoogleSpreadsheet) {
  await doc.loadInfo()
  const requiredTitles = ['rounds', 'participants', 'drops']
  for (const title of requiredTitles) {
    if (!doc.sheetsByTitle[title]) {
      const sheet = await doc.addSheet({ title })
      if (title === 'rounds') {
        await sheet.setHeaderRow(['id', 'date', 'period', 'created_at'])
      } else if (title === 'participants') {
        await sheet.setHeaderRow(['id', 'round_id', 'name'])
      } else if (title === 'drops') {
        await sheet.setHeaderRow(['id', 'round_id', 'item_name', 'price'])
      }
    }
  }
}

function getNextId(rows: { id?: string }[]): string {
  if (rows.length === 0) return '1'
  const ids = rows.map(r => parseInt(r.id || '0', 10))
  return String(Math.max(...ids) + 1)
}

export async function getRounds() {
  const doc = getDoc()
  await ensureSheets(doc)
  const sheet = doc.sheetsByTitle['rounds']
  const rows = await sheet.getRows()
  return rows.map(r => ({
    id: r.get('id'),
    date: r.get('date'),
    period: r.get('period'),
    created_at: r.get('created_at'),
  }))
}

export async function getParticipants() {
  const doc = getDoc()
  await ensureSheets(doc)
  const sheet = doc.sheetsByTitle['participants']
  const rows = await sheet.getRows()
  return rows.map(r => ({
    id: r.get('id'),
    round_id: r.get('round_id'),
    name: r.get('name'),
  }))
}

export async function getDrops() {
  const doc = getDoc()
  await ensureSheets(doc)
  const sheet = doc.sheetsByTitle['drops']
  const rows = await sheet.getRows()
  return rows.map(r => ({
    id: r.get('id'),
    round_id: r.get('round_id'),
    item_name: r.get('item_name'),
    price: parseInt(r.get('price') || '0', 10),
  }))
}

export async function createRound(data: {
  date: string
  period: 'เช้า' | 'บ่าย'
  participants: string[]
  drops: { item_name: string; price: number }[]
}) {
  const doc = getDoc()
  await ensureSheets(doc)

  const roundSheet = doc.sheetsByTitle['rounds']
  const participantSheet = doc.sheetsByTitle['participants']
  const dropSheet = doc.sheetsByTitle['drops']

  const roundRows = await roundSheet.getRows()
  const participantRows = await participantSheet.getRows()
  const dropRows = await dropSheet.getRows()

  const roundId = getNextId(roundRows as any)
  const now = new Date().toISOString()

  await roundSheet.addRow({
    id: roundId,
    date: data.date,
    period: data.period,
    created_at: now,
  })

  for (const name of data.participants) {
    const pid = getNextId(participantRows as any)
    participantRows.push({ id: pid } as any)
    await participantSheet.addRow({
      id: pid,
      round_id: roundId,
      name: name.trim(),
    })
  }

  for (const drop of data.drops) {
    const did = getNextId(dropRows as any)
    dropRows.push({ id: did } as any)
    await dropSheet.addRow({
      id: did,
      round_id: roundId,
      item_name: drop.item_name,
      price: drop.price,
    })
  }

  return roundId
}

export async function deleteRound(roundId: string) {
  const doc = getDoc()
  await ensureSheets(doc)

  const roundSheet = doc.sheetsByTitle['rounds']
  const participantSheet = doc.sheetsByTitle['participants']
  const dropSheet = doc.sheetsByTitle['drops']

  const roundRows = await roundSheet.getRows()
  const targetRound = roundRows.find(r => r.get('id') === roundId)
  if (targetRound) {
    await targetRound.delete()
  }

  const participantRows = await participantSheet.getRows()
  for (const row of participantRows) {
    if (row.get('round_id') === roundId) {
      await row.delete()
    }
  }

  const dropRows = await dropSheet.getRows()
  for (const row of dropRows) {
    if (row.get('round_id') === roundId) {
      await row.delete()
    }
  }
}
