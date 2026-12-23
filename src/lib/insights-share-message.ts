/**
 * The text sent when an insight article is shared.
 * Apps such as WhatsApp ignore the separate share title, so the title is included in the message itself.
 */
export function insightShareMessage(title: string, description: string, url: string, callToAction = "Read the full story") {
  return [title.trim(), description.trim(), `${callToAction}: ${url}`].filter(Boolean).join("\n\n");
}
