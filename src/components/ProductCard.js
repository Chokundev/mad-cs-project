import Image from "next/image";
import Link from "next/link";
import Button from "@/components/Button";
import LikeButton from "@/components/LikeButton";
import QuantityPicker from "@/components/QuantityPicker";

export default function ProductCard({ id, name, description, price, inStock, image }) {
  return (
    <div className="pt-12">
      <article className="surface-card group relative flex h-full min-w-0 cursor-pointer flex-col rounded-[1.75rem] px-5 pb-5 transition-[transform,box-shadow] duration-300 hover:-translate-y-1 sm:rounded-[2rem] sm:px-6 sm:pb-6">
        <div className="absolute top-4 right-4 z-20">
          <LikeButton />
        </div>
        {!inStock && (
          <span className="absolute top-4 left-4 z-10 rounded-full bg-[var(--badge-bg)] px-3 py-1 text-xs font-medium text-[var(--badge-fg)]">
            หมดชั่วคราว
          </span>
        )}

        {/* Pop-out Layered Product Image */}
        <div className="relative mx-auto -mt-12 mb-4 h-36 w-36 overflow-hidden rounded-full bg-[var(--surface-muted)] ring-[5px] ring-[var(--surface)] shadow-[0_22px_36px_-14px_var(--card-shadow-hover)] transition-transform duration-500 group-hover:-translate-y-2 group-hover:scale-[1.03] sm:mb-5 sm:h-44 sm:w-44 sm:ring-[6px]">
          {image && (
            <Image
              src={image}
              alt={name}
              fill
              sizes="176px"
              className={`object-cover ${inStock ? "" : "opacity-55 grayscale-[50%]"}`}
            />
          )}
        </div>

        <div className="flex flex-1 flex-col justify-between">
          <div>
            <div className="flex items-baseline justify-between gap-3">
              <h3 className="font-display text-xl font-semibold text-[var(--fg)]">
                <Link
                  href={`/menu/${id}`}
                  className="hover:underline after:absolute after:inset-0 after:z-10"
                >
                  {name}
                </Link>
              </h3>
              <span className="shrink-0 text-base font-semibold text-[var(--price)]">
                {price}{" "}
                <span className="text-xs font-normal text-[var(--fg-muted)]">บาท</span>
              </span>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-[var(--fg-muted)]">
              {description}
            </p>
          </div>

          <div className="mt-5 flex items-center justify-between gap-2 border-t border-[var(--divider)] pt-4">
            {inStock ? (
              <>
                <div className="relative z-20 shrink-0">
                  <QuantityPicker />
                </div>
                <div className="relative z-20 shrink-0">
                  <Button className="px-4 py-1.5 text-xs sm:px-5 sm:text-sm">สั่งเลย</Button>
                </div>
              </>
            ) : (
              <span className="rounded-full bg-[var(--surface-muted)] px-3.5 py-1.5 text-xs font-medium text-[var(--fg-subtle)]">
                สินค้าหมดชั่วคราว
              </span>
            )}
          </div>
        </div>
      </article>
    </div>
  );
}
