"use client";

import { useEffect, ViewTransition } from "react";
import Image from "next/image";
import Link from "next/link";
import Button from "@/components/Button";
import LikeButton from "@/components/LikeButton";
import QuantityPicker from "@/components/QuantityPicker";

let lastDirection = "none";

export default function ProductShowcase({ product, prevProduct, nextProduct }) {
  const dir = lastDirection;

  // Preload & pre-decode adjacent product cups in memory for 0ms stutter
  useEffect(() => {
    const urls = [prevProduct?.image, nextProduct?.image].filter(Boolean);
    urls.forEach((src) => {
      const img = new window.Image();
      img.src = src;
      if (typeof img.decode === "function") {
        img.decode().catch(() => {});
      }
    });
  }, [prevProduct?.image, nextProduct?.image]);

  const cupAnimClass =
    dir === "next"
      ? "animate-cup-right"
      : dir === "prev"
        ? "animate-cup-left"
        : "";

  const infoAnimClass =
    dir === "next"
      ? "animate-info-right"
      : dir === "prev"
        ? "animate-info-left"
        : "";

  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 lg:py-14">
      <div className="mb-6 flex items-center justify-between gap-4">
        <Link
          href="/menu"
          transitionTypes={["nav-back"]}
          onClick={() => {
            lastDirection = "none";
          }}
          className="nav-pill-btn inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium text-[var(--fg)] transition-transform duration-150 active:scale-95"
        >
          <span aria-hidden="true">←</span>
          <span>กลับไปหน้าเมนู</span>
        </Link>

        <div className="flex items-center gap-2">
          <Link
            href={`/menu/${prevProduct.id}`}
            prefetch
            onClick={() => {
              lastDirection = "prev";
            }}
            aria-label={`เมนูก่อนหน้า: ${prevProduct.name}`}
            className="nav-pill-btn inline-flex h-9 w-9 items-center justify-center rounded-full text-sm font-medium text-[var(--fg)] transition-transform duration-150 active:scale-90"
          >
            ‹
          </Link>
          <Link
            href={`/menu/${nextProduct.id}`}
            prefetch
            onClick={() => {
              lastDirection = "next";
            }}
            aria-label={`เมนูถัดไป: ${nextProduct.name}`}
            className="nav-pill-btn inline-flex h-9 w-9 items-center justify-center rounded-full text-sm font-medium text-[var(--fg)] transition-transform duration-150 active:scale-90"
          >
            ›
          </Link>
        </div>
      </div>

      {/* Fixed Warm Greige Studio Stage — Cup & Info Glide Smoothly Inside */}
      <section className="relative overflow-hidden rounded-[1.75rem] bg-[var(--detail-surface)] p-4 shadow-[0_24px_60px_-28px_var(--card-shadow-hover)] sm:rounded-[2.25rem] sm:p-8 lg:p-12">
        <div className="grid grid-cols-1 items-center gap-4 lg:grid-cols-12 lg:gap-8">
          {/* Right / Top Layer: Transparent Cup with GPU-composited slide & soft studio ground shadow */}
          <div className="relative flex flex-col items-center justify-center py-4 lg:col-span-6 lg:col-start-7 lg:row-start-1 lg:py-6">
            <div className="absolute top-2 right-2 z-10 lg:top-0 lg:right-0">
              <LikeButton key={`like-${product.id}`} />
            </div>
            {!product.inStock && (
              <span className="absolute top-2 left-2 z-10 rounded-full bg-[var(--badge-bg)] px-3.5 py-1 text-xs font-medium text-[var(--badge-fg)] lg:top-0 lg:left-0">
                หมดชั่วคราว
              </span>
            )}
            <ViewTransition name={`cup-${product.id}`} share="morph" default="none">
              <div
                key={`cup-anim-${product.id}`}
                className={`relative h-64 w-64 sm:h-80 sm:w-80 lg:h-[24rem] lg:w-[24rem] ${cupAnimClass}`}
              >
                {product.image && (
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    priority
                    sizes="(max-width: 640px) 256px, (max-width: 1024px) 320px, 384px"
                    className={`object-contain ${
                      product.inStock ? "" : "opacity-60 grayscale-[50%]"
                    }`}
                  />
                )}
              </div>
            </ViewTransition>
            <div
              aria-hidden="true"
              className="cup-ground-shadow -mt-5 h-7 w-44 rounded-full sm:w-52 lg:w-60"
            />
          </div>

          {/* Left / Bottom Layer: Elevated Info Card with GPU-composited slide */}
          <div
            key={`info-anim-${product.id}`}
            className={`surface-card relative z-10 rounded-[1.5rem] p-6 sm:rounded-[2rem] sm:p-9 lg:col-span-6 lg:col-start-1 lg:row-start-1 ${infoAnimClass}`}
          >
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
                  <QuantityPicker key={`qty-${product.id}`} />
                  <Button className="flex-1 py-2.5 text-center sm:flex-none sm:px-8">
                    สั่งเลย
                  </Button>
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
