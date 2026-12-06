/** Small animated "New" tag for links that should catch the eye. The pulse is CSS-only (see .badge-new in globals.css). */
export function NewBadge() {
  return <span className="badge-new ml-1.5 inline-flex -translate-y-1.5 items-center bg-[#d4bb88] px-1.5 py-px text-[9px] font-bold uppercase leading-[14px] tracking-[0.12em] text-[#244536]">New</span>;
}
