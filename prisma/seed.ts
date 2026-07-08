import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Starting seed...')

  // Seed Petugas (dari data yang kamu berikan)
  const petugasData = [
    { nama: "Isep Deni Herdian,S.Kep.,MMRS", nip: "001", role: "admin" },
    { nama: "Isep Suhendar,SKM", nip: "002", role: "admin" },
    { nama: "Bdn. Yeni Yulyani Setianingsih,S.ST", nip: "003", role: "bidan" },
    { nama: "Bdn. Nina Ainun,S.Tr.Keb", nip: "004", role: "bidan" },
    { nama: "Rita Sahara,S.Tr.Keb", nip: "005", role: "bidan" },
    { nama: "Dewi Sri Mulyani,Am.Keb", nip: "006", role: "bidan" },
    { nama: "Pipit Puspitasari,Am.Keb", nip: "007", role: "bidan" },
    { nama: "Mira Jatnikawati,Am.Keb", nip: "008", role: "bidan" },
    { nama: "Reni Mustikasari,Am.Keb", nip: "009", role: "bidan" },
    { nama: "Alitsa Nuur Fithri,S.ST", nip: "010", role: "bidan" },
    { nama: "Yesi Apriyani,Am.Keb", nip: "011", role: "bidan" },
    { nama: "Asri Awulan,S.Tr.Keb", nip: "012", role: "bidan" },
    { nama: "Pia Nur Podiana,A.Md.Keb", nip: "013", role: "bidan" },
    { nama: "Intang Sri Purnama,AM.Keb", nip: "014", role: "bidan" },
    { nama: "Ucu Lestari,AM.Keb", nip: "015", role: "bidan" },
    { nama: "Annisa Nafaulloh,S.Tr.Keb.,Bdn", nip: "016", role: "bidan" },
    { nama: "Mutia Wulansari.,S.Kep.,Ners", nip: "017", role: "perawat" },
    { nama: "Ujang Effendi,S.Kep.,Ners", nip: "018", role: "perawat" },
    { nama: "Liska Permatasari,S.Kep.,Ners", nip: "019", role: "perawat" },
    { nama: "Dede Khaerul Kamal Muchtar,AMK", nip: "020", role: "perawat" },
    { nama: "Iman Nurul Haq,A.Md.Kep", nip: "021", role: "perawat" },
    { nama: "Wida Idul Adha,S.Kep.,Ners", nip: "022", role: "perawat" },
    { nama: "Oriany Kemala Dewi,Amd.Kep", nip: "023", role: "perawat" },
    { nama: "Haeriah,A.Md.Kep", nip: "024", role: "perawat" },
    { nama: "Dede Aan Septiantini,A.Md.Kep", nip: "025", role: "perawat" },
    { nama: "dr.Ferry Nalapraya", nip: "026", role: "dokter" },
    { nama: "dr.Muhammad Azhary Romdhon", nip: "027", role: "dokter" },
    { nama: "dr.Iwan Setiawan", nip: "028", role: "dokter" },
    { nama: "dr.Siti Hana Fukui", nip: "029", role: "dokter" },
    { nama: "dr.Volti Diana Suryawadi", nip: "030", role: "dokter" },
    { nama: "drg.Rifan Hanggoro.M.M.R.S", nip: "031", role: "dokter_gigi" },
    { nama: "Endah Setiawati,S.Tr.Kes", nip: "032", role: "dokter_gigi" },
    { nama: "Khilman Husna Pratama,S.Farm.,Apt", nip: "033", role: "apoteker" },
    { nama: "Vita Tyana Virista,A.Md.AK", nip: "034", role: "lab" },
    { nama: "Gina Giovany,A.Md.AK", nip: "035", role: "lab" },
    { nama: "Eko Wahyu Saputro,S.K.M", nip: "036", role: "sanitarian" },
    { nama: "Nurul Hasanah,A.Md.KL", nip: "037", role: "sanitarian" },
    { nama: "Nova Silpiany Perdany,A.Md.Farm", nip: "038", role: "apoteker" },
    { nama: "Ameilia Putri Isyari,S.Gz", nip: "039", role: "gizi" },
    { nama: "Annisa Fauziah,A.Md.Gz", nip: "040", role: "gizi" },
    { nama: "Rudi Sutikno,SKM", nip: "041", role: "promkes" },
    { nama: "Yogi Aris Diyanto,S.E", nip: "042", role: "admin" },
    { nama: "Rangga Ismardana Gasbela,S.T", nip: "043", role: "admin" },
    { nama: "Winda Siti Sarah,AMd.RMIK", nip: "044", role: "admin" },
    { nama: "Pupung Juliana", nip: "045", role: "admin" },
    { nama: "Salsa Sabila", nip: "046", role: "admin" },
    { nama: "Andina Dea Priatna,SKM", nip: "047", role: "admin" },
    { nama: "Iip Supyan", nip: "048", role: "admin" },
  ]

  for (const petugas of petugasData) {
    await prisma.petugas.upsert({
      where: { nip: petugas.nip },
      update: {},
      create: petugas,
    })
  }

  console.log(`Seeded ${petugasData.length} petugas`)

  // Seed Desa (contoh desa di wilayah Puskesmas Sangkali)
  const desaData = [
    { nama: "Sangkali", kecamatan: "Sangkali" },
    { nama: "Tamanjaya", kecamatan: "Sangkali" },
    { nama: "Tamansari", kecamatan: "Sangkali" },
    { nama: "Sumelap", kecamatan: "Sangkali" },
    { nama: "Mugarsari", kecamatan: "Sangkali" },
    { nama: "Ciangir", kecamatan: "Sangkali" },
    { nama: "Cigintung", kecamatan: "Sangkali" },
    { nama: "Cipamutih", kecamatan: "Sangkali" },
    { nama: "Selaawi", kecamatan: "Sangkali" },
    { nama: "Sidamulih", kecamatan: "Sangkali" },
  ]

  for (const desa of desaData) {
    await prisma.desa.upsert({
      where: { nama: desa.nama },
      update: {},
      create: desa,
    })
  }

  console.log(`Seeded ${desaData.length} desa`)

  // Seed Kegiatan
  const kegiatanData = [
    {
      nama: "CKG (Contribution of Growth)",
      slug: "ckg",
      deskripsi: "Penimbangan dan pengukuran balita untuk deteksi stunting",
      config: {
        fields: ["nik", "nama", "jk", "tanggalLahir", "usia", "beratBadan", "tinggiBadan", "lingkarKepala", "statusGizi"],
        requiredFields: ["nama", "tanggalLahir", "beratBadan", "tinggiBadan"],
      },
    },
    {
      nama: "PROLANIS",
      slug: "prolanis",
      deskripsi: "Program Pengelolaan Penyakit Kronis",
      config: {
        fields: ["nik", "nama", "umur", "alamat", "gulaDarah", "cholesterol", "hba1c", "ureum", "mikroalbumin", "kreatinin"],
        requiredFields: ["nama", "gulaDarah"],
      },
    },
    {
      nama: "PROLINIS",
      slug: "prolinis",
      deskripsi: "Program Pengelolaan Penyakit Kronis Lanjutan",
      config: {
        fields: ["nik", "nama", "umur", "alamat", "tekananDarah", "gulaDarah"],
        requiredFields: ["nama"],
      },
    },
  ]

  for (const kegiatan of kegiatanData) {
    await prisma.kegiatan.upsert({
      where: { slug: kegiatan.slug },
      update: {},
      create: kegiatan,
    })
  }

  console.log(`Seeded ${kegiatanData.length} kegiatan`)

  // Seed Auto Cleanup untuk setiap kegiatan
  for (const kegiatan of kegiatanData) {
    const existingKegiatan = await prisma.kegiatan.findUnique({
      where: { slug: kegiatan.slug },
    })

    if (existingKegiatan) {
      await prisma.autoCleanup.upsert({
        where: { kegiatanId: existingKegiatan.id },
        update: {},
        create: {
          kegiatanId: existingKegiatan.id,
          enabled: false,
          retentionDays: 30,
        },
      })
    }
  }

  console.log('Seeded auto cleanup configs')

  console.log('Seed completed successfully!')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })