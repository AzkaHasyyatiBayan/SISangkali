import { NextRequest, NextResponse } from 'next/server'
import { google } from 'googleapis'

export async function GET(request: NextRequest) {
  const code = request.nextUrl.searchParams.get('code')
  if (!code) return NextResponse.json({ error: 'No code' }, { status: 400 })

  const oauth2Client = new google.auth.OAuth2(
    process.env.GOOGLE_CLIENT_ID,
    process.env.GOOGLE_CLIENT_SECRET,
    process.env.NEXT_PUBLIC_APP_URL + '/api/sync/oauth'
  )

  // Hapus assignment ke tokens, langsung panggil getToken
  await oauth2Client.getToken(code)
  // Simpan tokens ke database atau session di sini (jika perlu)
  
  return NextResponse.redirect(new URL('/input-data', request.url))
}