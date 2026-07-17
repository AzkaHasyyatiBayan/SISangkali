// src/lib/googleSheets.ts
import { google } from 'googleapis';

export async function fetchSheetData(sheetName: string) {
  try {
    // Pastikan environment variables tersedia
    const auth = new google.auth.GoogleAuth({
      keyFile: process.env.GOOGLE_SERVICE_ACCOUNT_KEY, // atau credentials.json
      scopes: ['https://www.googleapis.com/auth/spreadsheets.readonly'],
    });

    const sheets = google.sheets({ version: 'v4', auth });
    
    const response = await sheets.spreadsheets.values.get({
      spreadsheetId: process.env.GOOGLE_SHEET_ID,
      range: `${sheetName}!A:Z`,
    });

    return response.data.values;
  } catch (error) {
    console.error(`Error fetching sheet ${sheetName}:`, error);
    throw new Error(`Gagal mengambil data dari sheet ${sheetName}`);
  }
}