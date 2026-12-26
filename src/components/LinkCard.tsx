import type { LinkItem } from "@/data/profile";

export default function LinkCard({ link }: { link: LinkItem }) {
  return (
    <a
      href={link.url}
      target={link.url.startsWith("http") ? "_blank" : undefined}
      rel={link.url.startsWith("http") ? "noopener noreferrer" : undefined}
      className="flex w-full items-center gap-3 rounded-2xl border border-border bg-surface px-5 py-4 text-base font-medium transition-transform hover:-translate-y-0.5 hover:shadow-md active:translate-y-0"
    >
      <span className="text-xl" aria-hidden>
        {link.icon}
      </span>
      <span>{link.label}</span>
    </a>
  );
}
