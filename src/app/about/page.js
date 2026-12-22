import { ViewTransition } from "react";
import Link from "next/link";
import Button from "@/components/Button";

export const metadata = {
  title: "เกี่ยวกับร้าน | Chokun Corner",
};

const pageTransition = {
  "nav-forward": "nav-forward",
  "nav-back": "nav-back",
  "nav-fade": "nav-fade",
  default: "none",
};

export default function AboutPage() {
  return (
    <ViewTransition enter={pageTransition} exit={pageTransition} default="none">
      <main className="mx-auto w-full max-w-3xl px-4 py-12 sm:px-6 lg:py-16">
        <div className="surface-card rounded-3xl p-8 sm:p-12">
          <h1 className="font-display text-3xl font-bold text-[var(--fg)] sm:text-4xl">
            เกี่ยวกับร้าน
          </h1>
          <p className="mt-5 text-base leading-relaxed text-[var(--fg-muted)]">
            Chokun Corner คือร้านกาแฟสมมติที่ใช้เป็นโปรเจกต์ตัวอย่างในวิชาการพัฒนาเว็บแอปพลิเคชันสมัยใหม่
            ข้อมูลทั้งหมดเป็นข้อมูลสมมติ
          </p>
          <p className="mt-3 text-base leading-relaxed text-[var(--fg-muted)]">
            ร้านเปิดให้บริการทุกวันเวลา 08:00 – 19:00 น. พร้อมคัดสรรเมล็ดกาแฟคั่วสดใหม่และชาเขียวคุณภาพดีสำหรับทุกคน
          </p>
          <div className="mt-8">
            <Link href="/menu" transitionTypes={["nav-forward"]}>
              <Button className="px-7 py-2.5">ดูเมนูทั้งหมด</Button>
            </Link>
          </div>
        </div>
      </main>
    </ViewTransition>
  );
}
