import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { CONTACT, whatsappLink } from "@/lib/site";

/** Contact strip above the header (scrolls away; the header below stays sticky). Hidden on phones, which have the bottom action bar. */
export default function TopBar() {
  return (
    <div className="hidden border-b border-border bg-foreground text-background [--ring:var(--background)] md:block">
      <div className="mx-auto flex h-10 max-w-[1320px] items-center justify-between gap-6 px-4 text-sm sm:px-6 lg:px-8">
        <p className="inline-flex items-center gap-1.5 text-background/75">
          <MapPin className="h-3.5 w-3.5" aria-hidden /> Karur &amp; Coimbatore, Tamil Nadu
        </p>
        <ul className="flex items-center gap-5">
          <li>
            <a href={CONTACT.phoneHref} className="inline-flex items-center gap-1.5 font-semibold hover:underline underline-offset-2">
              <Phone className="h-3.5 w-3.5" aria-hidden /> {CONTACT.phoneDisplay}
            </a>
          </li>
          <li>
            <a
              href={whatsappLink("Hi, I have an enquiry about your testing equipment.")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:underline underline-offset-2"
            >
              <MessageCircle className="h-3.5 w-3.5" aria-hidden /> WhatsApp
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </li>
          <li className="hidden lg:block">
            <a href={`mailto:${CONTACT.email}`} className="inline-flex items-center gap-1.5 hover:underline underline-offset-2">
              <Mail className="h-3.5 w-3.5" aria-hidden /> {CONTACT.email}
            </a>
          </li>
        </ul>
      </div>
    </div>
  );
}
