import { getGoogleSheetsClient } from './google-auth'

export async function writeToSheet(spreadsheetId: string, range: string, data: unknown[][]) {
  const sheets = await getGoogleSheetsClient()
  await sheets.spreadsheets.values.update({
    spreadsheetId,
    range,
    valueInputOption: 'USER_ENTERED',
    requestBody: { values: data }
  })
}