import { basePath } from "@/lib/site-path";

// A simple browser-level gate for the static site, not server authentication.
export const eventProductPassword = "Vaidehi@Infinity4";
export const eventAccessStorageKey = `vaidehi:infinity-4:product-access:${basePath || "/"}`;

export function hasEventAccess() {
  try { return Boolean(window.localStorage.getItem(eventAccessStorageKey)); } catch { return false; }
}

export function saveEventAccess() {
  try { window.localStorage.setItem(eventAccessStorageKey, "true"); } catch { /* Storage may be blocked: access still opens for this page. */ }
}

/** Shows the collection by flagging the wrapper rendered in the products layout. */
export function openEventAccess() {
  document.querySelector<HTMLElement>("[data-event-access]")?.setAttribute("data-access", "open");
}
