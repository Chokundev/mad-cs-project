import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Button from "@/components/Button";
import LikeButton from "@/components/LikeButton";
import QuantityPicker from "@/components/QuantityPicker";
import { products } from "@/lib/products";

// บอก Next.js ว่าตอน build ให้สร้างหน้าของ id ไหนบ้าง (ต้องเป็น string)
export function generateStaticParams() {
  return products.map((product) => ({ id: String(product.id) }));
}

export default async function ProductPage({ params }) {
  const { id } = await params;
  const currentIndex = products.findIndex((item) => item.id === Number(id));
  const product = products[currentIndex];

  if (!product) {
    notFound();
  }

  const prevProduct =
    products[(currentIndex - 1 + products.length) % products.length];
  const nextProduct = products[(currentIndex + 1) % products.length];

  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 lg:py-14">
      <div className="mb-6 flex items-center justify-between gap-4">
        <Link
          href="/menu"
          className="nav-pill-btn inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium text-[var(--fg)] transition-transform duration-150 active:scale-95"
        >
          <span aria-hidden="true">←</span>
          <span>กลับไปหน้าเมนู</span>
        </Link>

        <div className="flex items-center gap-2">
          <Link
            href={`/menu/${prevProduct.id}`}
            aria-label={`เมนูก่อนหน้า: ${prevProduct.name}`}
            className="nav-pill-btn inline-flex h-9 w-9 items-center justify-center rounded-full text-sm font-medium text-[var(--fg)] transition-transform duration-150 active:scale-90"
          >
            ‹
          </Link>
          <Link
            href={`/menu/${nextProduct.id}`}
            aria-label={`เมนูถัดไป: ${nextProduct.name}`}
            className="nav-pill-btn inline-flex h-9 w-9 items-center justify-center rounded-full text-sm font-medium text-[var(--fg)] transition-transform duration-150 active:scale-90"
          >
            ›
          </Link>
        </div>
      </div>

      {/* Layered 2-Stage Studio Product Detail */}
      <section className="rounded-[1.75rem] bg-[var(--detail-surface)] p-3.5 shadow-[0_24px_60px_-28px_var(--card-shadow-hover)] sm:rounded-[2.25rem] sm:p-8 lg:p-12">
        <div className="grid grid-cols-1 items-center lg:grid-cols-12">
          {/* Top / Right Layer: Large Floating Product Photo */}
          <div className="relative lg:col-span-7 lg:col-start-6 lg:row-start-1">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[1.5rem] bg-[var(--surface)] shadow-[0_32px_64px_-22px_var(--card-shadow-hover)] sm:rounded-[2rem]">
              {product.image && (
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className={`object-cover object-center ${product.inStock ? "" : "opacity-60 grayscale-[50%]"}`}
                />
              )}
              <div className="absolute top-4 right-4 z-10">
                <LikeButton />
              </div>
              {!product.inStock && (
                <span className="absolute top-4 left-4 rounded-full bg-[var(--badge-bg)] px-3.5 py-1 text-xs font-medium text-[var(--badge-fg)]">
                  หมดชั่วคราว
                </span>
              )}
            </div>
          </div>

          {/* Bottom / Left Layer: Elevated Info Card Overlapping Photo Edge */}
          <div className="surface-card relative z-10 mx-1 -mt-5 rounded-[1.5rem] p-5 sm:mx-6 sm:-mt-6 sm:rounded-[2rem] sm:p-9 lg:col-span-5 lg:col-start-1 lg:row-start-1 lg:mx-0 lg:mt-0 lg:-mr-5">
            <p className="text-sm text-[var(--fg-muted)]">Chokun Corner</p>
            <h1 className="font-display mt-1.5 text-3xl leading-tight font-bold text-[var(--detail-heading)] sm:text-4xl lg:text-5xl">
              {product.name}
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-[var(--fg-muted)] sm:text-base">
              {product.description}
            </p>

            <dl className="mt-6 divide-y divide-[var(--detail-divider)] border-y border-[var(--detail-divider)] text-sm sm:text-base">
              <div className="flex items-center justify-between py-3">
                <dt className="text-[var(--fg-muted)]">หมวด</dt>
                <dd className="font-medium text-[var(--fg)]">{product.category}</dd>
              </div>
              <div className="flex items-center justify-between py-3">
                <dt className="text-[var(--fg-muted)]">ราคา</dt>
                <dd className="text-lg font-semibold text-[var(--price)]">
                  {product.price} บาท
                </dd>
              </div>
              <div className="flex items-center justify-between py-3">
                <dt className="text-[var(--fg-muted)]">สถานะ</dt>
                <dd className="font-medium text-[var(--fg)]">
                  {product.inStock ? "พร้อมขาย" : "หมดชั่วคราว"}
                </dd>
              </div>
            </dl>

            <div className="mt-6 flex items-center justify-between gap-3 sm:mt-7 sm:justify-start sm:gap-3.5">
              {product.inStock ? (
                <>
                  <QuantityPicker />
                  <Button className="flex-1 py-2.5 text-center sm:flex-none sm:px-8">สั่งเลย</Button>
                </>
              ) : (
                <span className="rounded-full bg-[var(--surface-muted)] px-5 py-2.5 text-sm font-medium text-[var(--fg-subtle)]">
                  สินค้าหมดชั่วคราว
                </span>
              )}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
