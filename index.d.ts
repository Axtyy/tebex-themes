declare module "nuxt/schema" {
    interface AppConfig {
        // Show confetti on payment complete
        confetti: boolean;
        // Show cart when item added?
        showCartOnAdd: boolean;
        // Authentication enabled?
        auth: boolean;
        // Auth external?
        authExternal: boolean;
        // Game name shown in login/gift prompts
        gameTypeName: string;
        // Accent colours for rank cards, cheapest first
        rankColors: string[];
    }
}

// It is always important to ensure you import/export something when augmenting a type
export {};
