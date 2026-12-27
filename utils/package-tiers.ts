import type { Package } from "~/types";

export interface PackageWithTiers extends Package {
    /** Quantity -> package, when the store sells bundles like "3x Relic Key" as their own packages */
    tiers?: Map<number, Package>;
}

const patterns = [
    /^(\d+)\s*x\s+(.+)$/i, // 3x Relic Key / 3 x Relic Key
    /^(.+?)\s*x\s*(\d+)$/i, // Relic Key x3
    /^(.+?)\s*\((\d+)\s*x?\)$/i, // Relic Key (3x)
];

const normalize = (name: string) => name.trim().toLowerCase().replace(/s$/, "");

const parse = (name: string): { qty: number; base: string } | null => {
    for (const pattern of patterns) {
        const m = name.trim().match(pattern);
        if (!m) continue;
        const [a, b] = [m[1], m[2]];
        const qty = /^\d+$/.test(a) ? Number(a) : Number(b);
        const base = /^\d+$/.test(a) ? b : a;
        if (qty > 1) return { qty, base: normalize(base) };
    }
    return null;
};

/**
 * Folds "3x Relic Key", "10x Relic Key" etc. into "Relic Key" when that base
 * package exists in the same list. Others are returned unchanged.
 */
export const groupTiers = (packages: Package[]): PackageWithTiers[] => {
    const byName = new Map(packages.map((p) => [normalize(p.name), p]));
    const tiers = new Map<number, Map<number, Package>>();
    const folded = new Set<number>();

    for (const pkg of packages) {
        const parsed = parse(pkg.name);
        if (!parsed) continue;
        const base = byName.get(parsed.base);
        if (!base || base.id === pkg.id) continue;
        if (!tiers.has(base.id)) tiers.set(base.id, new Map([[1, base]]));
        tiers.get(base.id)!.set(parsed.qty, pkg);
        folded.add(pkg.id);
    }

    return packages
        .filter((p) => !folded.has(p.id))
        .map((p) =>
            tiers.has(p.id)
                ? {
                      ...p,
                      tiers: new Map(
                          [...tiers.get(p.id)!.entries()].sort(
                              (x, y) => x[0] - y[0],
                          ),
                      ),
                  }
                : p,
        );
};

/** Price the buyer pays before tax (sale applied). */
export const packagePrice = (pkg: Pick<Package, "base_price" | "discount">) =>
    Math.max(0, (pkg.base_price ?? 0) - (pkg.discount ?? 0));

/** "$69.89 value" or "value: $15+" in a description -> "$69.89" */
export const packageValue = (html?: string | null) => {
    const text = stripHtml(html);
    const m =
        text.match(/([$€£]\s?\d[\d.,]*\+?)\s*value\b/i) ??
        text.match(/\bvalue[:\s]+([$€£]\s?\d[\d.,]*\+?)/i);
    return m ? m[1].replace(/\s+/g, "") : "";
};
