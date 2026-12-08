import { Playfair_Display, IBM_Plex_Sans_Thai } from "next/font/google";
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
      <body className="min-h-full flex flex-col">
        {children}
      </body>
    </html>
  );
}
