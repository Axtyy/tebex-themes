/** Minecraft head for a username (Steve when empty). */
export const headUrl = (username?: string | null, size = 64) =>
    `https://mc-heads.net/avatar/${encodeURIComponent(
        (username || "MHF_Steve").replace(/^[.*]/, ""),
    )}/${size}`;
