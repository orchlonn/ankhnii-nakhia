import type { ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import { Link } from "@/i18n/navigation";

/** A text link with a round arrow after it. */
export default function MoreLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link
      href={href}
      className="goes inline-flex min-h-12 items-center gap-3 rounded-full pr-3 text-lg font-semibold text-deep"
    >
      {children}
      <span aria-hidden className="go size-11 bg-deep">
        <ArrowRight className="size-5" strokeWidth={2.25} />
      </span>
    </Link>
  );
}
