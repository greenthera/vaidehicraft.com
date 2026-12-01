import type { ComponentProps } from "react";
import { assetPath } from "@/lib/site-path";

/** Native navigation also works immediately on a freshly scanned static page. */
export function EventProductLink({ href, ...props }: ComponentProps<"a"> & { href: string }) {
  return <a {...props} href={assetPath(`${href.replace(/\/+$/, "")}/`)} />;
}
