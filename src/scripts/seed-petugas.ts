import { PrismaClient } from '@prisma/client'
const prisma = new PrismaClient()

const petugasData = [
  { nama: "Isep Deni Herdian,S.Kep.,MMRS", nip: "001", role: "admin" },
  { nama: "Isep Suhendar,SKM", nip: "002", role: "admin" },
  { nama: "Bdn. Yeni Yulyani Setianingsih,S.ST", nip: "003", role: "bidan" },
  // ... tambahkan semua 48 nama di sini ...
]

async function main() {
  for (const p of petugasData) {
    await prisma.petugas.upsert({ where: { nip: p.nip }, update: {}, create: p })
  }
  console.log('Petugas seeded!')
}

main().catch(console.error).finally(() => prisma.$disconnect())