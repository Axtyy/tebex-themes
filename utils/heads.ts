/** Minecraft head for a username (Steve when empty). */
export const headUrl = (username?: string | null, size = 64) =>
    `https://mc-heads.net/avatar/${encodeURIComponent(
        (username || "MHF_Steve").replace(/^[.*]/, ""),
    )}/${size}`;

// Plain pixel face, used when the head service can't be reached
export const FALLBACK_HEAD =
    "data:image/svg+xml," +
    encodeURIComponent(
        `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 8 8" shape-rendering="crispEdges"><rect width="8" height="8" fill="#b4846c"/><rect width="8" height="2" fill="#3b2a20"/><rect x="1" y="3" width="2" height="1" fill="#fff"/><rect x="2" y="3" width="1" height="1" fill="#4a3a8c"/><rect x="5" y="3" width="2" height="1" fill="#fff"/><rect x="5" y="3" width="1" height="1" fill="#4a3a8c"/><rect x="3" y="5" width="2" height="1" fill="#8a5a44"/><rect x="2" y="6" width="4" height="1" fill="#6b4434"/></svg>`,
    );

/** @error handler for head images */
export const onHeadError = (event: Event) => {
    const img = event.target as HTMLImageElement;
    if (img.src !== FALLBACK_HEAD) img.src = FALLBACK_HEAD;
};
