import { Playfair_Display, IBM_Plex_Sans_Thai } from "next/font/google";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

const ibmPlexThai = IBM_Plex_Sans_Thai({
  variable: "--font-sans-thai",
  subsets: ["latin", "thai"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const metadata = {
  title: "Chokun Corner",
  description: "ร้านกาแฟสมมติสำหรับฝึกทำเว็บ",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="th"
      className={`${playfair.variable} ${ibmPlexThai.variable} h-full scroll-smooth antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[var(--bg)] text-[var(--fg)]">
        <Navbar />
        <div className="flex-1">{children}</div>
        <footer className="mt-12 border-t border-[var(--divider)] bg-[var(--surface)] sm:mt-16">
          <div className="mx-auto flex max-w-6xl flex-col items-center gap-5 px-4 py-8 text-center sm:flex-row sm:items-center sm:justify-between sm:px-6 sm:py-10 sm:text-left">
            <div>
              <Link
                href="/"
                transitionTypes={["nav-fade"]}
                className="font-display text-xl font-semibold text-[var(--fg)]"
              >
                Chokun Corner
              </Link>
              <p className="mt-1 text-sm text-[var(--fg-muted)]">
                คาเฟ่โทนโมเดิร์นมินิมอล คัดสรรเมล็ดกาแฟคั่วสดใหม่ทุกวัน
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-5 text-sm text-[var(--fg-muted)] sm:justify-end sm:gap-6">
              <Link href="/" transitionTypes={["nav-fade"]} className="transition-colors hover:text-[var(--fg)]">
                หน้าแรก
              </Link>
              <Link href="/menu" transitionTypes={["nav-fade"]} className="transition-colors hover:text-[var(--fg)]">
                เมนูทั้งหมด
              </Link>
              <Link href="/about" transitionTypes={["nav-fade"]} className="transition-colors hover:text-[var(--fg)]">
                เกี่ยวกับร้าน
              </Link>
            </div>
          </div>
          <div className="border-t border-[var(--divider)] py-4 text-center text-xs text-[var(--fg-subtle)]">
            © 2026 Chokun Corner — ธีรชานนท์ พวงเงิน
          </div>
        </footer>
      </body>
    </html>
  );
}
