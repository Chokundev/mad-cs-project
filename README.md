# ☕ Chokun Corner (Brew Corner)

เว็บไซต์ร้านกาแฟสมมติสำหรับฝึกพัฒนาเว็บแอปพลิเคชันสมัยใหม่ (วิชา ST2027305) ด้วย Next.js App Router และ Tailwind CSS โดยเน้นโครงสร้างแบบ Multi-page Routing, Server/Client Components, Design Tokens และ Responsive Design

🔗 **Live Demo:** [https://mad-cs-project.vercel.app/](https://mad-cs-project.vercel.app/)

---

## ✨ ฟีเจอร์หลัก (Features)

- **Next.js App Router & Dynamic Routing:** แยกเส้นทางครบทุกหน้า (`/`, `/about`, `/menu`, `/menu/[id]`) พร้อม `generateStaticParams()` และหน้า `not-found.js` สำหรับเมนูที่ไม่พบ (404)
- **Shared Layout & Navigation:** ใช้ `layout.js` และ `<Link>` ใน `Navbar.js` ร่วมกันทุกหน้า พร้อมอนิเมชั่นเปลี่ยนหน้า (`PageTransition.js`) และ Scroll Reveal (`RevealSection.js`)
- **Light / Dark Theme System:** กำหนดสีผ่าน CSS Tokens ใน `globals.css` พร้อมปุ่มสลับโหมดสว่าง/มืด (`ThemeToggle.js`) ที่จดจำค่าใน `localStorage`
- **Interactive Client Components:** แยก Client Component เฉพาะส่วนที่มี state/event เช่น ปุ่มถูกใจ (`LikeButton.js`) และตัวเลือกจำนวน (`QuantityPicker.js`) โดยคงหน้าหลักและ `ProductCard.js` เป็น Server Component
- **Responsive Design (Mobile-First):** ปรับการแสดงผลให้เหมาะกับทุกขนาดหน้าจอ ทั้งมือถือ แท็บเล็ต และเดสก์ท็อป พร้อมฟอนต์ `Playfair Display` และ `IBM Plex Sans Thai`

---

## 🛠️ เทคโนโลยีที่ใช้ (Tech Stack)

- **Framework:** [Next.js 16](https://nextjs.org/) (App Router + Turbopack)
- **Library:** [React 19](https://react.dev/)
- **Styling:** [Tailwind CSS 4](https://tailwindcss.com/)
- **Code Quality:** ESLint
- **Deployment:** [Vercel](https://vercel.com/)

---

## 📁 โครงสร้างโปรเจกต์ (Project Structure)

```text
mad-cs-project/
├── public/
│   └── images/                  # รูปภาพสินค้าและภาพ Hero
├── src/
│   ├── app/
│   │   ├── about/
│   │   │   └── page.js          # หน้าเกี่ยวกับร้าน (/about)
│   │   ├── menu/
│   │   │   ├── [id]/
│   │   │   │   └── page.js      # หน้ารายละเอียดเมนู (/menu/[id])
│   │   │   ├── not-found.js     # หน้าไม่พบเมนู (404)
│   │   │   └── page.js          # หน้ารายการเมนูทั้งหมด (/menu)
│   │   ├── globals.css          # CSS Tokens (Light/Dark) และ Animation
│   │   ├── layout.js            # โครงสร้างหลัก (Navbar, PageTransition, Footer)
│   │   └── page.js              # หน้าแรก (/)
│   ├── components/
│   │   ├── Button.js            # ปุ่มกดหลัก
│   │   ├── LikeButton.js        # ปุ่มถูกใจ (Client Component)
│   │   ├── Navbar.js            # แถบนำทางที่ใช้ next/link
│   │   ├── PageTransition.js    # อนิเมชั่นตอนสลับหน้า
│   │   ├── ProductCard.js       # การ์ดสินค้าแบบเล่นเลเยอร์
│   │   ├── QuantityPicker.js    # ตัวเลือกจำนวนสินค้า (Client Component)
│   │   ├── RevealSection.js     # อนิเมชั่นเฟดขึ้นเมื่อเลื่อนจอ
│   │   └── ThemeToggle.js       # ปุ่มสลับโหมดสว่าง/มืด (Client Component)
│   └── lib/
│       └── products.js          # ข้อมูลเมนูเครื่องดื่ม 6 รายการ
├── package.json
└── README.md
```

---

## 🚀 การรันโปรเจกต์บนเครื่อง (Getting Started)

```bash
npm install
npm run dev
```

เปิดเบราว์เซอร์ไปที่ `http://localhost:3000` และสามารถตรวจสอบโค้ดก่อนส่งด้วย:

```bash
npm run lint
npm run build
```
