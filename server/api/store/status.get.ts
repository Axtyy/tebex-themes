// Online player count and Discord member count for the hero badges.

const discordInviteCode = (url: string) => {
    const match = url.match(
        /(?:discord\.gg|discord(?:app)?\.com\/invite)\/([\w-]+)/i,
    );
    return match?.[1] ?? null;
};

export default defineCachedEventHandler(
    async (event) => {
        const config = useRuntimeConfig(event).public;
        const ip = String(config.serverIp || "").trim();
        const invite = discordInviteCode(String(config.discordUrl || ""));

        const [server, discord] = await Promise.all([
            ip
                ? safeFetch<any>(
                      `https://api.mcsrvstat.us/3/${encodeURIComponent(ip)}`,
                      {
                          headers: { "User-Agent": "tebex-store" },
                      },
                  )
                : null,
            invite
                ? safeFetch<any>(
                      `https://discord.com/api/v10/invites/${invite}`,
                      {
                          query: { with_counts: true },
                      },
                  )
                : null,
        ]);

        return {
            players: server?.online
                ? Number(server.players?.online ?? 0)
                : null,
            discord:
                discord?.approximate_presence_count != null
                    ? Number(discord.approximate_presence_count)
                    : null,
        };
    },
    { maxAge: 120, name: "store-status", getKey: () => "status" },
);
