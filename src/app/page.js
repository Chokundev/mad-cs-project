import { ViewTransition } from "react";
import Image from "next/image";
import Link from "next/link";
import Button from "@/components/Button";
import RevealSection from "@/components/RevealSection";
import { products } from "@/lib/products";

const pageTransition = {
  "nav-forward": "nav-forward",
  "nav-back": "nav-back",
  "nav-fade": "nav-fade",
  default: "none",
};

const highlights = [
  {
    title: "กาแฟสเปเชียลตี้",
    description: "เมล็ดกาแฟคั่วกลาง-เข้ม คัดสรรจากแหล่งปลูกคุณภาพ สกัดช็อตสดใหม่ทุกแก้ว",
    cta: "ดูเมนูกาแฟ",
    href: "/menu",
    icon: (
      <svg
        width="36"
        height="36"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M17 8h1a4 4 0 1 1 0 8h-1" />
        <path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z" />
        <line x1="6" x2="6" y1="2" y2="4" />
        <line x1="10" x2="10" y1="2" y2="4" />
        <line x1="14" x2="14" y1="2" y2="4" />
      </svg>
    ),
  },
  {
    title: "ชาเขียวมัทฉะแท้",
    description: "ผงมัทฉะเกรดพิธีชงตีสดเข้ากับนมสดเนื้อเนียน หอมละมุนไม่ฝาดลิ้น",
    cta: "ดูเมนูชาเขียว",
    href: "/menu/6",
    icon: (
      <svg
        width="36"
        height="36"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" />
        <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
      </svg>
    ),
  },
  {
    title: "บรรยากาศอบอุ่น",
    description: "พื้นที่เรียบง่ายสบายตา เหมาะทั้งนั่งพักผ่อนและแวะรับกาแฟแก้วโปรด",
    cta: "เกี่ยวกับร้าน",
    href: "/about",
    icon: (
      <svg
        width="36"
        height="36"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
        <polyline points="9 22 9 12 15 12 15 22" />
      </svg>
    ),
  },
];

export default function Home() {
  const bestSellers = [products[0], products[2], products[5]];

  return (
    <ViewTransition enter={pageTransition} exit={pageTransition} default="none">
      <main className="relative overflow-x-clip">
      {/* 1. Split Hero Section */}
      <section className="relative bg-[var(--bg-hero)]">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-8 px-4 py-10 text-center sm:px-6 md:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] md:py-20 md:text-left lg:gap-16">
          <div className="min-w-0">
            <h1 className="font-display text-3xl leading-[1.12] font-bold tracking-tight text-[var(--fg)] sm:text-5xl lg:text-6xl">
              Chokun Corner
              <span className="mt-1.5 block font-semibold sm:mt-2">
                กาแฟหอม ๆ เริ่มต้นวันดี ๆ
              </span>
            </h1>
            <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-[var(--fg-muted)] sm:mt-5 sm:text-lg md:mx-0">
              คัดสรรเมล็ดกาแฟคั่วสดใหม่และชาเขียวคุณภาพ ชงพิถีพิถันทุกแก้วในสไตล์โมเดิร์นมินิมอล
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-4 sm:mt-8 sm:gap-5 md:justify-start">
              <Link href="/menu" transitionTypes={["nav-forward"]}>
                <Button className="px-7 py-2.5 text-sm sm:py-3 sm:text-base">ดูเมนูทั้งหมด</Button>
              </Link>
              <Link
                href="/about"
                transitionTypes={["nav-fade"]}
                className="border-b border-[var(--fg)] pb-0.5 text-sm font-medium text-[var(--fg)] transition-opacity hover:opacity-70 sm:text-base"
              >
                เกี่ยวกับร้าน
              </Link>
            </div>
          </div>

          <div className="relative mx-auto aspect-[4/3] w-full max-w-md overflow-hidden rounded-3xl bg-[var(--surface)] shadow-[0_30px_60px_-24px_var(--card-shadow-hover)] sm:max-w-lg sm:rounded-[2rem] md:max-w-none">
            <Image
              src="/images/hero-coffee.jpg"
              alt="Chokun Corner Signature Coffee"
              fill
              priority
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* 2. Explore 3 Cards */}
      <section className="relative mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:py-24">
        <RevealSection>
          <div className="mx-auto max-w-xl text-center">
            <h2 className="font-display text-2xl font-bold text-[var(--fg)] sm:text-4xl">
              Explore Chokun Corner
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[var(--fg-muted)] sm:mt-3 sm:text-base">
              ตั้งใจคัดสรรตั้งแต่วัตถุดิบจนถึงแก้วสุดท้าย เพื่อให้ทุกวันของคุณเริ่มต้นได้อย่างลงตัว
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 sm:mt-10 sm:grid-cols-[repeat(3,minmax(0,1fr))] sm:gap-6">
            {highlights.map((item) => (
              <div
                key={item.title}
                className="surface-card flex min-w-0 flex-col items-center rounded-3xl p-6 text-center transition-[transform,box-shadow] duration-300 hover:-translate-y-1.5 sm:p-8"
              >
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[var(--surface-muted)] text-[var(--fg)]">
                  {item.icon}
                </div>
                <h3 className="font-display mt-6 text-xl font-semibold text-[var(--fg)]">
                  {item.title}
                </h3>
                <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[var(--fg-muted)]">
                  {item.description}
                </p>
                <Link href={item.href} transitionTypes={["nav-forward"]} className="mt-6">
                  <Button className="px-6 py-2 text-xs sm:text-sm">{item.cta}</Button>
                </Link>
              </div>
            ))}
          </div>
        </RevealSection>
      </section>

      {/* 3. Order Your Favourite Coffee Split */}
      <section className="relative mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:py-16">
        <RevealSection>
          <div className="grid grid-cols-1 items-center gap-7 text-center md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] md:gap-10 md:text-left lg:gap-16">
            <div className="relative mx-auto aspect-[4/3] w-full max-w-md overflow-hidden rounded-3xl bg-[var(--surface)] shadow-[0_24px_54px_-22px_var(--card-shadow-hover)] sm:max-w-lg sm:rounded-[2rem] md:max-w-none">
              <Image
                src="/images/americano.jpg"
                alt="Iced Americano"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
            </div>

            <div className="min-w-0">
              <h2 className="font-display text-2xl leading-tight font-bold text-[var(--fg)] sm:text-4xl">
                Order Your Favourite Coffee
              </h2>
              <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-[var(--fg-muted)] sm:mt-4 sm:text-base md:mx-0">
                ไม่ว่าจะชอบเอสเพรสโซเข้มข้น อเมริกาโนสดชื่น หรือลาเต้นุ่มละมุน
                เลือกดูรายละเอียดและสั่งแก้วโปรดได้ทันทีจากหน้าเมนูของเรา
              </p>
              <div className="mt-6 sm:mt-7">
                <Link href="/menu" transitionTypes={["nav-forward"]}>
                  <Button className="px-7 py-2.5 sm:py-3">สั่งเลยตอนนี้</Button>
                </Link>
              </div>
            </div>
          </div>
        </RevealSection>
      </section>

      {/* 4. Best Selling Coffee (Fully Clickable Cards) */}
      <section className="relative mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:py-24">
        <RevealSection>
          <div className="mx-auto max-w-xl text-center">
            <h2 className="font-display text-2xl font-bold text-[var(--fg)] sm:text-4xl">
              Best Selling Coffee
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[var(--fg-muted)] sm:mt-3 sm:text-base">
              เมนูยอดนิยมประจำร้านที่ลูกค้ากลับมาสั่งซ้ำบ่อยที่สุด
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-x-6 gap-y-6 sm:mt-10 sm:grid-cols-[repeat(3,minmax(0,1fr))] sm:gap-y-8">
            {bestSellers.map((item) => (
              <div key={item.id} className="pt-14 sm:pt-16">
                <article className="surface-card group relative flex h-full min-w-0 cursor-pointer flex-col rounded-[1.75rem] px-5 pb-5 transition-[transform,box-shadow] duration-300 hover:-translate-y-1 sm:rounded-[2rem] sm:px-6 sm:pb-6">
                  <ViewTransition name={`cup-${item.id}`} share="morph" default="none">
                    <div className="relative mx-auto -mt-16 mb-3 h-44 w-44 transition-transform duration-500 group-hover:-translate-y-2.5 group-hover:scale-[1.04] sm:-mt-20 sm:mb-4 sm:h-52 sm:w-52">
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        sizes="(max-width: 640px) 176px, 208px"
                        className="cup-drop-shadow object-contain"
                      />
                    </div>
                  </ViewTransition>
                  <div className="flex flex-1 flex-col justify-between">
                    <div>
                      <div className="flex items-baseline justify-between gap-3">
                        <h3 className="font-display text-xl font-semibold text-[var(--fg)]">
                          <Link
                            href={`/menu/${item.id}`}
                            transitionTypes={["nav-forward"]}
                            className="transition-colors duration-200 group-hover:text-[var(--warm-accent)] after:absolute after:inset-0 after:z-10"
                          >
                            {item.name}
                          </Link>
                        </h3>
                        <span className="shrink-0 text-base font-semibold text-[var(--price)]">
                          {item.price}{" "}
                          <span className="text-xs font-normal text-[var(--fg-muted)]">บาท</span>
                        </span>
                      </div>
                      <p className="mt-2 text-sm leading-relaxed text-[var(--fg-muted)]">
                        {item.description}
                      </p>
                    </div>
                    <div className="mt-5 flex items-center justify-end border-t border-[var(--divider)] pt-4">
                      <span className="rounded-full bg-[var(--accent)] px-5 py-1.5 text-xs font-medium text-[var(--accent-fg)] transition-colors duration-150 group-hover:bg-[var(--accent-hover)] sm:text-sm">
                        ดูรายละเอียด
                      </span>
                    </div>
                  </div>
                </article>
              </div>
            ))}
          </div>
        </RevealSection>
      </section>
    </main>
    </ViewTransition>
  );
}
