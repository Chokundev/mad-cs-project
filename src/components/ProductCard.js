import Button from "@/components/Button";
import LikeButton from "@/components/LikeButton";
import QuantityPicker from "@/components/QuantityPicker";

export default function ProductCard({ name, description, price, inStock, image }) {
  return (
    <div className="liquid-glass group relative flex min-w-0 flex-col overflow-hidden rounded-3xl transition-transform duration-300 hover:-translate-y-1">
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[var(--surface-img)]">
        {image && (
          <img
            src={image}
            alt={name}
            className={`h-full w-full object-cover transition-transform duration-500 group-hover:scale-105 ${
              inStock ? "" : "opacity-55 grayscale-[55%]"
            }`}
          />
        )}
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-20"
          style={{
            background: "linear-gradient(to top, var(--card-fade), transparent)",
          }}
        />
        <div className="absolute top-3 right-3 z-10">
          <LikeButton />
        </div>
        {!inStock && (
          <span className="absolute top-3 left-3 rounded-full bg-[var(--badge-bg)] px-3 py-1 text-xs font-medium text-[var(--badge-fg)] backdrop-blur-md">
            หมดชั่วคราว
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <h3 className="font-display text-xl font-semibold text-[var(--fg)]">
            {name}
          </h3>
          <p className="mt-1.5 text-sm leading-relaxed text-[var(--fg-muted)]">
            {description}
          </p>
        </div>

        <div className="mt-5 flex items-center justify-between gap-2 pt-3">
          <span className="text-lg font-semibold text-[var(--price)]">
            {price} <span className="text-xs font-normal text-[var(--fg-muted)]">บาท</span>
          </span>
          {inStock ? (
            <div className="flex items-center gap-2">
              <QuantityPicker />
              <Button>สั่งเลย</Button>
            </div>
          ) : (
            <span className="rounded-full bg-[var(--glass-pill-bg)] px-3.5 py-1.5 text-xs font-medium text-[var(--fg-subtle)]">
              หมดชั่วคราว
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
