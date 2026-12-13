export function stripHtml(html: string) {
  return html
    .replace(/<[^>]*>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export function looksLikeHtml(content: string) {
  return /<\/?[a-z][\s\S]*>/i.test(content.trim());
}

export function extractTableOfContents(html: string): string[] {
  const headings: string[] = [];
  const regex = /<h[2-3][^>]*>(.*?)<\/h[2-3]>/gi;
  let match: RegExpExecArray | null;

  while ((match = regex.exec(html)) !== null) {
    const text = stripHtml(match[1] ?? "");
    if (text) headings.push(text);
  }

  return headings;
}

export function estimateReadingTime(html: string): string {
  const words = stripHtml(html).split(/\s+/).filter(Boolean).length;
  const minutes = Math.max(1, Math.ceil(words / 200));
  return `${minutes} دقیقه`;
}

export function estimateWordCount(html: string): string {
  const words = stripHtml(html).split(/\s+/).filter(Boolean).length;
  return `${words} کلمه`;
}

export function sectionsToHtml(
  sections: { title: string; text: string }[],
): string {
  return sections
    .map(
      (section) =>
        `<h2>${section.title}</h2><p>${section.text}</p>`,
    )
    .join("");
}
