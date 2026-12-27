import { mailto, site } from "@/content/site";
import { cn } from "@/lib/format";
import { ButtonLink } from "./Button";

/** The one way to get in touch, used everywhere: book a session, or mail us. */
export function ReachUs({ subject, className }: { subject: string; className?: string }) {
  return (
    <div className={cn("flex flex-wrap items-center gap-x-5 gap-y-4", className)}>
      <ButtonLink href={site.callUrl} size="lg">
        Book a session
      </ButtonLink>
      <p className="text-lg text-wine/75">
        or mail us at{" "}
        <a href={mailto(subject)} className="font-semibold text-wine underline decoration-wine/30 underline-offset-4 hover:decoration-wine">
          {site.contact.email}
        </a>
      </p>
    </div>
  );
}
