/** Browser storage key that remembers the Infinity 4 announcement strip was closed. */
export const announcementDismissedKey = "vaidehi:infinity-4-banner-dismissed";

/** The strip stops showing from this moment: the day after Infinity 4 closes (29 Dec, India time). */
export const announcementEndsAt = "2026-12-29T00:00:00+05:30";

/** The strip's "Get Directions" opens the invitation at its action buttons (View on Maps and the rest). */
export const infinityDirectionsPath = "/events/infinity-4/invite#event-actions";

/** Infinity 4 venue and its Google Maps link, shared by the invitation and the announcement strip. */
export const infinityVenue = "146/B, Althan - Sarsana Rd, near Khajod Chowkdi, Sarsana, Surat, Gujarat 395007";
export const infinityVenueMapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(infinityVenue)}`;
