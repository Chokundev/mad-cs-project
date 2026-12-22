import { ViewTransition } from "react";
import ProductCard from "@/components/ProductCard";
import { products } from "@/lib/products";

export const metadata = {
  title: "เมนู | Chokun Corner",
};

const pageTransition = {
  "nav-forward": "nav-forward",
  "nav-back": "nav-back",
  "nav-fade": "nav-fade",
  default: "none",
};

export default function MenuPage() {
  return (
    <ViewTransition enter={pageTransition} exit={pageTransition} default="none">
      <main className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 lg:py-16">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="font-display text-3xl font-bold text-[var(--fg)] sm:text-4xl">
              เมนูทั้งหมด
            </h1>
            <p className="mt-2 text-sm text-[var(--fg-muted)] sm:text-base">
              เลือกชมรายละเอียดของแต่ละแก้ว หรือกดสั่งได้ทันที
            </p>
          </div>
          <span className="text-sm text-[var(--fg-subtle)]">{products.length} รายการ</span>
        </div>

        <div className="grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-[repeat(2,minmax(0,1fr))] lg:grid-cols-[repeat(3,minmax(0,1fr))]">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              id={product.id}
              name={product.name}
              description={product.description}
              price={product.price}
              inStock={product.inStock}
              image={product.image}
            />
          ))}
        </div>
      </main>
    </ViewTransition>
  );
}
