import { PrismaClient } from '@prisma/client'
const prisma = new PrismaClient()

const desaData = [
  { nama: "Sangkali", kecamatan: "Sangkali" },
  { nama: "Tamanjaya", kecamatan: "Sangkali" },
  { nama: "Tamansari", kecamatan: "Sangkali" },
  { nama: "Sumelap", kecamatan: "Sangkali" },
  { nama: "Mugarsari", kecamatan: "Sangkali" },
]

async function main() {
  for (const d of desaData) {
    await prisma.desa.upsert({ where: { nama: d.nama }, update: {}, create: d })
  }
  console.log('Desa seeded!')
}

main().catch(console.error).finally(() => prisma.$disconnect())