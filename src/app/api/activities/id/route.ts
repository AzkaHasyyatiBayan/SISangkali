import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '../../../../lib/prisma'

export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
  const data = await prisma.kegiatanData.findUnique({
    where: { id: params.id },
    include: { kegiatan: true, desa: true, petugas: true },
  })
  if (!data) return NextResponse.json({ error: 'Not found' }, { status: 404 })
  return NextResponse.json(data)
}

export async function PUT(request: NextRequest, { params }: { params: { id: string } }) {
  const body = await request.json()
  const data = await prisma.kegiatanData.update({
    where: { id: params.id },
    data: { nama: body.nama, data: body.data, updatedAt: new Date() },
  })
  return NextResponse.json(data)
}

export async function DELETE(request: NextRequest, { params }: { params: { id: string } }) {
  await prisma.kegiatanData.delete({ where: { id: params.id } })
  return NextResponse.json({ success: true })
}