import { ViewTransition } from "react";
import { notFound } from "next/navigation";
import ProductShowcase from "@/components/ProductShowcase";
import { products } from "@/lib/products";

// บอก Next.js ว่าตอน build ให้สร้างหน้าของ id ไหนบ้าง (ต้องเป็น string)
export function generateStaticParams() {
  return products.map((product) => ({ id: String(product.id) }));
}

const pageTransition = {
  "nav-forward": "nav-forward",
  "nav-back": "nav-back",
  "nav-fade": "nav-fade",
  default: "none",
};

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
    <ViewTransition enter={pageTransition} exit={pageTransition} default="none">
      <ProductShowcase
        product={product}
        prevProduct={prevProduct}
        nextProduct={nextProduct}
      />
    </ViewTransition>
  );
}
