declare module "nuxt/schema" {
    interface AppConfig {
        confetti: boolean;
        showCartOnAdd: boolean;
        gameTypeName: string;
        categoryColors: [string, string][];
        categoryColorOverrides: Record<string, [string, string]>;
        categoryRibbons: Record<string, string>;
        categoryArt: { match: string; src: string }[];
        packageIcons: { match: string; src: string }[];
    }
}

// It is always important to ensure you import/export something when augmenting a type
export {};
