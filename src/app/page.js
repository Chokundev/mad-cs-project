import Button from "@/components/Button";
import ProductCard from "@/components/ProductCard";
import ThemeToggle from "@/components/ThemeToggle";
import { products } from "@/lib/products";

export default function Home() {
  return (
    <div className="relative min-h-screen bg-[var(--bg)] text-[var(--fg)]">
      {/* Ambient Warm Caramel Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 overflow-hidden"
      >
        <div
          className="absolute -top-40 left-1/2 h-[520px] w-[720px] -translate-x-1/2 rounded-full blur-[140px]"
          style={{ background: "var(--glow-primary)" }}
        />
        <div
          className="absolute top-[45%] -right-40 h-[420px] w-[420px] rounded-full blur-[130px]"
          style={{ background: "var(--glow-secondary)" }}
        />
      </div>

      {/* Floating Liquid Glass Navbar */}
      <div className="sticky top-4 z-30 mx-auto max-w-5xl px-4">
        <nav className="liquid-glass-pill flex items-center justify-between rounded-full px-5 py-2.5 sm:px-6">
          <a
            href="#"
            className="font-display text-xl font-semibold text-[var(--fg)]"
          >
            Chokun Corner
          </a>
          <div className="flex items-center gap-4 text-sm font-medium text-[var(--fg-muted)] sm:gap-6">
            <a href="#menu" className="transition-colors hover:text-[var(--price)]">
              เมนู
            </a>
            <a href="#contact" className="transition-colors hover:text-[var(--price)]">
              ติดต่อ
            </a>
            <ThemeToggle />
          </div>
        </nav>
      </div>

      {/* Hero Section */}
      <header className="relative mx-auto mt-6 max-w-5xl px-4">
        <div className="liquid-glass relative overflow-hidden rounded-[2rem] px-6 py-16 text-center sm:px-12 sm:py-24">
          <img
            src="/images/espresso.jpg"
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full scale-105 object-cover opacity-20 blur-[2px]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "linear-gradient(to bottom, var(--hero-overlay-top), var(--hero-overlay-bottom))",
            }}
          />

          <div className="relative z-10 mx-auto max-w-2xl">
            <h1 className="font-display text-4xl leading-tight font-semibold tracking-tight text-[var(--fg)] sm:text-6xl">
              กาแฟหอม ๆ
              <span className="mt-1 block text-[var(--price)]">
                เริ่มต้นวันดี ๆ
              </span>
            </h1>
            <p className="mx-auto mt-4 max-w-lg text-base leading-relaxed text-[var(--fg-muted)] sm:text-lg">
              Chokun Corner คาเฟ่โทนอุ่นละมุน คัดสรรเมล็ดกาแฟคั่วสดใหม่ในทุกแก้ว
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3.5 sm:flex-row">
              <a href="#menu">
                <Button className="px-7 py-2.5 text-base">ดูเมนูแนะนำ</Button>
              </a>
              <a
                href="#contact"
                className="liquid-glass-pill rounded-full px-7 py-2.5 text-base font-medium text-[var(--fg)] transition-transform duration-150 active:scale-95"
              >
                เกี่ยวกับร้าน
              </a>
            </div>
          </div>
        </div>
      </header>

      {/* Menu Section */}
      <main id="menu" className="relative z-10 mx-auto max-w-5xl px-4 pt-14 pb-20">
        <div className="mb-8 flex items-end justify-between">
          <h2 className="font-display text-3xl font-semibold text-[var(--fg)]">
            เมนูแนะนำ
          </h2>
          <span className="text-sm text-[var(--fg-subtle)]">{products.length} รายการ</span>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-[repeat(2,minmax(0,1fr))] lg:grid-cols-[repeat(3,minmax(0,1fr))]">
          {products.map((item) => (
            <ProductCard
              key={item.id}
              name={item.name}
              description={item.description}
              price={item.price}
              inStock={item.inStock}
              image={item.image}
            />
          ))}
        </div>
      </main>

      {/* Borderless Footer */}
      <footer
        id="contact"
        className="relative z-10 mx-auto max-w-5xl px-4 pb-10 text-center"
      >
        <div className="liquid-glass-pill rounded-full px-6 py-4 text-sm text-[var(--fg-subtle)]">
          © 2026 <span className="font-display text-[var(--price)]">Chokun Corner</span> —
          ธีรชานนท์ พวงเงิน
        </div>
      </footer>
    </div>
  );
}
