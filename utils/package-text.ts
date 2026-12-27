const decodeEntities = (text: string) =>
    text
        .replace(/&nbsp;/g, " ")
        .replace(/&amp;/g, "&")
        .replace(/&lt;/g, "<")
        .replace(/&gt;/g, ">")
        .replace(/&quot;/g, '"')
        .replace(/&#0?39;/g, "'");

/** Plain text version of a Tebex HTML description. */
export const stripHtml = (html?: string | null) =>
    decodeEntities(
        (html ?? "").replace(/<br\s*\/?>/gi, " ").replace(/<[^>]*>/g, " "),
    )
        .replace(/\s+/g, " ")
        .trim();

/** Short one or two line summary for cards. */
export const summarize = (html?: string | null, max = 110) => {
    const text = stripHtml(html);
    return text.length > max ? `${text.slice(0, max - 1).trimEnd()}…` : text;
};

/**
 * Pulls perk lines out of a description. Uses <li> items when the description
 * has a list, otherwise falls back to lines that start with "-", "•" or "*".
 */
export const extractPerks = (html?: string | null): string[] => {
    if (!html) return [];

    const items = [...html.matchAll(/<li[^>]*>([\s\S]*?)<\/li>/gi)]
        .map((m) => stripHtml(m[1]))
        .filter(Boolean);

    if (items.length) return items;

    return html
        .split(/<br\s*\/?>|<\/p>|\n/i)
        .map((line) => stripHtml(line))
        .filter((line) => /^[-•*✓✔]\s*/.test(line))
        .map((line) => line.replace(/^[-•*✓✔]\s*/, ""))
        .filter(Boolean);
};

/** Key used to match the same perk across ranks. */
export const perkKey = (perk: string) =>
    perk
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, " ")
        .trim();
