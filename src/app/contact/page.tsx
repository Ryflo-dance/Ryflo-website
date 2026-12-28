import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import Link from "next/link";
import { ArrowUpRight, Mail, MessageCircle } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { ButtonLink } from "@/components/ui/Button";
import { InstagramIcon } from "@/components/ui/InstagramIcon";
import { mailto, site, whatsappLink } from "@/content/site";

export const metadata: Metadata = pageMeta({
  title: "Contact & Bookings",
  description:
    "Email Ryflo or book a session with Ryana Singh. Ask about orders, hula hoop and dance classes, performances or collaborations.",
  path: "/contact",
  card: "contact",
});

const shortcuts = [
  { href: "/classes#enquire", label: "Class enquiries" },
  { href: "/performances#book", label: "Performance bookings" },
  { href: "/record-with-ryana#enquire", label: "Record attempts" },
  { href: "/shop", label: "Shop the tapes" },
];

const { ryflo } = site.contact.instagram;
const channels = [
  { label: "Mail", text: site.contact.email, href: mailto("Hello Ryflo"), Icon: Mail, external: false },
  { label: "Instagram", text: `@${ryflo.handle}`, href: ryflo.url, Icon: InstagramIcon, external: true },
];

export default function ContactPage() {
  const wa = whatsappLink("Hi Ryana! I found Ryflo and would love to know more.");
  return (
    <>
      <PageHeader eyebrow="Contact" title="Say hello," accent="let's flow." intro="Questions about an order, a collaboration idea, or just want to talk hoops? We'd love to hear from you." />
      <section className="bg-ivory py-24 md:py-32">
        <div className="mx-auto grid max-w-[1440px] items-start gap-16 px-4 sm:px-6 lg:grid-cols-2 lg:px-10">
          <div id="call" className="scroll-mt-28 rounded-[2.5rem] bg-blush p-7 sm:p-10 md:p-12">
            <h2 className="display text-[clamp(2.2rem,4.5vw,3.6rem)]">
              Talk <em>to us.</em>
            </h2>
            <p className="mt-4 text-lg text-wine/75">Book a session, or drop your thoughts on mail or Insta.</p>
            <ButtonLink href={site.callUrl} size="lg" className="mt-8">
              Book a session
            </ButtonLink>
            <ul className="mt-8 divide-y divide-wine/15 border-t border-wine/15 text-lg">
              {channels.map(({ label, text, href, Icon, external }) => (
                <li key={label}>
                  <a href={href} {...(external && { target: "_blank", rel: "noopener noreferrer" })} className="group flex items-center gap-3 py-4">
                    <Icon className="h-5 w-5 shrink-0 text-rose" />
                    <span className="sr-only">{label}: </span>
                    <span className="font-semibold underline-offset-4 group-hover:underline">{text}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="space-y-10">
            <div>
              <p className="eyebrow text-rose">Looking for something specific?</p>
              <ul className="mt-5 divide-y divide-wine/15 border-y border-wine/15">
                {shortcuts.map((s) => (
                  <li key={s.href}>
                    <Link href={s.href} className="group flex items-center justify-between py-5">
                      <span className="display text-3xl group-hover:italic">{s.label}</span>
                      <ArrowUpRight className="h-5 w-5 transition group-hover:rotate-45" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            {wa && (
              <div className="space-y-3">
                <p className="eyebrow text-rose">Direct</p>
                <a href={wa} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-lg underline-offset-4 hover:underline">
                  <MessageCircle className="h-5 w-5" /> WhatsApp
                </a>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
