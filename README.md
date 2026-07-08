# Si Sangkali - Sistem Dashboard Kegiatan Puskesmas

Sistem informasi dashboard untuk monitoring dan pengelolaan kegiatan kesehatan di Puskesmas Sangkali. Aplikasi ini dirancang untuk memfasilitasi pencatatan, analisis, dan pelaporan data kegiatan kesehatan masyarakat secara digital.

## Fitur Utama

- Dashboard interaktif dengan visualisasi data real-time
- Input data multi-metode (form manual, upload Excel, sinkronisasi Google Sheets)
- Export laporan bulanan dalam format PDF dan Excel
- Auto-cleanup data berdasarkan konfigurasi retensi
- Manajemen data petugas dan wilayah desa
- Antarmuka responsif dengan desain modern

## Teknologi

- **Frontend**: Next.js 14, React 18, TypeScript, Tailwind CSS
- **Backend**: Next.js API Routes
- **Database**: PostgreSQL (Neon Cloud)
- **ORM**: Prisma
- **State Management**: Zustand
- **Charts**: Recharts
- **Export**: jsPDF, xlsx
- **Integration**: Google Sheets API

## Prasyarat

Sebelum melakukan instalasi, pastikan lingkungan pengembangan telah memenuhi persyaratan berikut:

- Node.js versi 18 atau lebih baru
- PostgreSQL (lokal atau cloud - direkomendasikan Neon)
- npm atau yarn package manager
- Git

## Instalasi

### 1. Kloning Repositori

```bash
git clone <repository-url>
cd dashboard-sangkali
```

### 2. Instalasi Dependensi

```bash
npm install
```

### 3. Konfigurasi Environment

Salin file `.env.example` menjadi `.env.local` dan sesuaikan variabel lingkungan:

```env
# Database
DATABASE_URL="postgresql://user:password@host:port/database?sslmode=require"

# Google OAuth (Service Account)
GOOGLE_CLIENT_EMAIL="your-service-account@project.iam.gserviceaccount.com"
GOOGLE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----"

# Application
NEXT_PUBLIC_APP_NAME="Si Sangkali"
NEXT_PUBLIC_APP_URL="http://localhost:3000"
AUTO_CLEANUP_RETENTION_DAYS=30
```

### 4. Setup Database

```bash
# Generate Prisma Client
npm run db:generate

# Push schema ke database
npm run db:push

# Seed data awal (petugas, desa, kegiatan)
npm run db:seed
```

### 5. Menjalankan Aplikasi

```bash
# Development mode
npm run dev

# Production build
npm run build
npm start
```

Aplikasi akan berjalan pada `http://localhost:3000`.

## Konfigurasi Google Sheets

Untuk mengaktifkan fitur sinkronisasi Google Sheets:

1. Buat project di Google Cloud Console
2. Enable Google Sheets API
3. Buat Service Account dan download credentials JSON
4. Share spreadsheet target ke email service account
5. Masukkan kredensial ke `.env.local`