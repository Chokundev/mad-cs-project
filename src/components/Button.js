export default function Button({ children, className = "" }) {
  const styles =
    "cursor-pointer rounded-full bg-[var(--accent)] px-5 py-2.5 text-sm font-medium text-[var(--accent-fg)] transition-[background-color,transform] duration-150 hover:bg-[var(--accent-hover)] active:scale-95";

  return <button className={`${styles} ${className}`}>{children}</button>;
}
