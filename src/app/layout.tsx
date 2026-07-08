import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Sidebar } from "../components/layout/Sidebar";
import { Footer } from "../components/layout/Footer";
import { Toast } from "../components/common/Toast";
import { LayoutWrapper } from "../components/layout/LayoutWrapper";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Si Sangkali - Dashboard Puskesmas",
  description: "Sistem Dashboard Kegiatan Puskesmas Sangkali",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body className={inter.className}>
        <div className="min-h-screen bg-gray-50">
          <Sidebar />
          <LayoutWrapper>
            <main className="flex-1 p-6">
              {children}
            </main>
            <Footer />
          </LayoutWrapper>
        </div>
        <Toast />
      </body>
    </html>
  );
}