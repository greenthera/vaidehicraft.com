import { EventAccessLayout } from "@/components/event-access-layout";

export default function EventInviteLayout({ children }: { children: React.ReactNode }) {
  return <>
    {/* Hides the site-wide Infinity 4 announcement strip on the invitation itself (see globals.css). */}
    <span hidden data-hide-announcement />
    <EventAccessLayout variant="invite">{children}</EventAccessLayout>
  </>;
}
