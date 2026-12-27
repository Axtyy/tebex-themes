// Recent purchases, community goal and featured package for the home page.
// Uses the public /sidebar modules, and the authenticated /recent-payments and
// /community-goals endpoints when NUXT_TEBEX_PRIVATE_KEY is set.

interface Purchase {
    username: string;
    package: string;
}

interface Goal {
    name: string;
    percentage: number;
}

interface CommunityResponse {
    purchases: Purchase[];
    goal: Goal | null;
    featuredPackageId: number | null;
}

export default defineCachedEventHandler(
    async (event): Promise<CommunityResponse> => {
        const result: CommunityResponse = {
            purchases: [],
            goal: null,
            featuredPackageId: null,
        };

        const base = tebexAccountUrl(event);
        if (!base) return result;

        const auth = tebexAuthHeader(event);

        const [sidebar, payments, goals] = await Promise.all([
            safeFetch<{ data: any[] }>(`${base}/sidebar`),
            auth
                ? safeFetch<{ data: any[] }>(`${base}/recent-payments`, {
                      query: { limit: 5 },
                      headers: { Authorization: auth },
                  })
                : null,
            auth
                ? safeFetch<{ data: any[] }>(`${base}/community-goals`, {
                      query: { "status[]": "active" },
                      headers: { Authorization: auth },
                  })
                : null,
        ]);

        const modules = Array.isArray(sidebar?.data) ? sidebar!.data : [];
        const moduleOf = (type: string) =>
            modules.find((m) => m?.type === type);

        // Recent purchases
        if (payments?.data?.length) {
            result.purchases = payments.data.map((p) => ({
                username: String(p.username ?? ""),
                package: String(p.package_name ?? ""),
            }));
        } else {
            const list = moduleOf("recent_payments")?.data?.payments ?? [];
            result.purchases = list.map((p: any) => ({
                username: String(p.username ?? ""),
                package: String(p.package?.name ?? ""),
            }));
        }
        result.purchases = result.purchases
            .filter((p) => p.username)
            .slice(0, 5);

        // Community goal
        const activeGoal = goals?.data?.find((g) => g.status === "active");
        if (activeGoal) {
            result.goal = {
                name: String(activeGoal.name ?? "Community Goal"),
                percentage: Number(activeGoal.percentage ?? 0),
            };
        } else {
            const module =
                moduleOf("community_goal") ?? moduleOf("payment_goal");
            if (module?.data) {
                result.goal = {
                    name: String(module.data.header ?? "Community Goal"),
                    percentage: Number(module.data.percentage ?? 0),
                };
            }
        }

        // Featured package
        const featured = moduleOf("featured_package")?.data?.package?.id;
        result.featuredPackageId = featured ? Number(featured) : null;

        return result;
    },
    { maxAge: 60, name: "tebex-community", getKey: () => "community" },
);
