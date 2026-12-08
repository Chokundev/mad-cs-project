import Button from "@/components/Button";

export default function Home() {
  return (
    <div className="min-h-screen bg-brand-50 text-stone-800">
      <header className="mx-auto max-w-5xl px-4 py-16 text-center">
        <h1 className="text-4xl font-bold">Brew Corner</h1>
        <div className="mt-6">
          <Button>ดูเมนู</Button>
        </div>
      </header>

      <main id="menu" className="mx-auto max-w-5xl px-4 pb-16">
        <h2 className="mb-6 text-2xl font-bold">เมนูแนะนำ</h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {/* การ์ดเมนูมาจาก map ในกิจกรรม B ข้อ 4 */}
        </div>
      </main>
    </div>
  );
}
