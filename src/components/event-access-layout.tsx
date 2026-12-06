import { EventPasswordGate } from "@/components/event-product-access";
import { SiteFooter } from "@/components/site-footer";
import { eventAccessStorageKey } from "@/lib/event-product-access";

// Runs while the page is parsed, before it is painted, so remembered visitors never see the password screen.
const restoreAccess = `try{if(localStorage.getItem(${JSON.stringify(eventAccessStorageKey)}))document.currentScript.parentElement.setAttribute("data-access","open")}catch(e){}`;

/** Password gate for the Infinity 4 invitation, product listing and product pages. */
export function EventAccessLayout({ children, variant = "collection" }: { children: React.ReactNode; variant?: "collection" | "invite" }) {
  return <div data-event-access suppressHydrationWarning>
    <script dangerouslySetInnerHTML={{ __html: restoreAccess }} />
    <div className="event-access-content">{children}</div>
    <div className="event-access-gate"><EventPasswordGate variant={variant} /><SiteFooter /></div>
  </div>;
}
