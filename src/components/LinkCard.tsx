import type { LinkItem } from "@/data/profile";

export default function LinkCard({
  link,
  count,
  onLinkClick,
}: {
  link: LinkItem;
  count: number;
  onLinkClick?: () => void;
}) {
  return (
    <a
      href={link.url}
      target={link.url.startsWith("http") ? "_blank" : undefined}
      rel={link.url.startsWith("http") ? "noopener noreferrer" : undefined}
      onClick={onLinkClick}
      className="flex w-full items-center gap-3 rounded-2xl border border-[var(--glass-border)] bg-[var(--glass-bg)] px-5 py-4 text-base font-medium shadow-[0_6px_24px_-8px_rgba(120,70,30,0.18)] backdrop-blur-xl transition-all duration-200 hover:-translate-y-0.5 hover:bg-[var(--glass-hover)] hover:shadow-[0_10px_28px_-8px_rgba(120,70,30,0.26)] active:translate-y-0 dark:shadow-[0_6px_24px_-8px_rgba(0,0,0,0.4)] dark:hover:shadow-[0_10px_28px_-8px_rgba(0,0,0,0.5)]"
    >
      <span className="text-xl" aria-hidden>
        {link.icon}
      </span>
      <span className="flex-1">{link.label}</span>
      <span className="text-sm font-normal text-muted">{count}회</span>
    </a>
  );
}
