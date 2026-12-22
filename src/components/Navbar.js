import Link from "next/link";
import ThemeToggle from "@/components/ThemeToggle";

export default function Navbar() {
  return (
    <header
      style={{ viewTransitionName: "site-header" }}
      className="sticky top-0 z-30 w-full bg-[var(--bg)]/85 backdrop-blur-md"
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-2 px-4 py-3 sm:gap-4 sm:px-6 sm:py-4">
        <Link
          href="/"
          transitionTypes={["nav-fade"]}
          className="font-display shrink-0 text-lg font-bold tracking-tight text-[var(--fg)] sm:text-2xl"
        >
          Chokun Corner
        </Link>

        <nav
          aria-label="หลัก"
          className="nav-pill hidden items-center gap-1 rounded-full px-2 py-1.5 sm:flex"
        >
          <Link
            href="/"
            transitionTypes={["nav-fade"]}
            className="rounded-full px-4 py-1.5 text-sm font-medium text-[var(--fg-muted)] transition-colors hover:text-[var(--warm-accent)]"
          >
            หน้าแรก
          </Link>
          <Link
            href="/menu"
            transitionTypes={["nav-fade"]}
            className="rounded-full px-4 py-1.5 text-sm font-medium text-[var(--fg-muted)] transition-colors hover:text-[var(--warm-accent)]"
          >
            เมนู
          </Link>
          <Link
            href="/about"
            transitionTypes={["nav-fade"]}
            className="rounded-full px-4 py-1.5 text-sm font-medium text-[var(--fg-muted)] transition-colors hover:text-[var(--warm-accent)]"
          >
            เกี่ยวกับร้าน
          </Link>
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <nav
            aria-label="เมนูมือถือ"
            className="nav-pill flex items-center gap-0.5 rounded-full px-1.5 py-1 text-xs font-medium text-[var(--fg-muted)] sm:hidden"
          >
            <Link
              href="/menu"
              transitionTypes={["nav-fade"]}
              className="rounded-full px-2.5 py-1 transition-colors hover:text-[var(--warm-accent)]"
            >
              เมนู
            </Link>
            <Link
              href="/about"
              transitionTypes={["nav-fade"]}
              className="rounded-full px-2.5 py-1 transition-colors hover:text-[var(--warm-accent)]"
            >
              เกี่ยวกับร้าน
            </Link>
          </nav>
          <ThemeToggle />
          <Link
            href="/menu"
            transitionTypes={["nav-forward"]}
            className="hidden rounded-full bg-[var(--accent)] px-5 py-2 text-sm font-medium text-[var(--accent-fg)] transition-[background-color,transform] duration-150 hover:bg-[var(--accent-hover)] active:scale-95 md:inline-block"
          >
            สั่งกาแฟ
          </Link>
        </div>
      </div>
    </header>
  );
}
