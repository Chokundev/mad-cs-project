import Link from "next/link";
import Button from "@/components/Button";

export default function MenuNotFound() {
  return (
    <main className="mx-auto w-full max-w-xl px-4 py-16 text-center sm:px-6">
      <div className="surface-card rounded-3xl p-10">
        <h1 className="font-display text-3xl font-bold text-[var(--fg)]">
          ไม่พบเมนูนี้
        </h1>
        <p className="mt-3 text-base text-[var(--fg-muted)]">
          เมนูที่คุณหาอาจถูกนำออกแล้ว หรือพิมพ์ลิงก์ผิด
        </p>
        <div className="mt-8">
          <Link href="/menu">
            <Button className="px-7 py-2.5">กลับไปหน้าเมนู</Button>
          </Link>
        </div>
      </div>
    </main>
  );
}
