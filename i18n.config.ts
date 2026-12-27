export default defineI18nConfig(() => ({
    legacy: false,
    locale: "en-US",
    fallbackLocale: "en-US",
    numberFormats: {
        "en-US": {
            currency: {
                style: "currency",
                currency: "USD",
                notation: "standard",
            },
        },
        "de-DE": {
            currency: {
                style: "currency",
                currency: "EUR",
                notation: "standard",
            },
        },
    },
    messages: {
        "en-US": {
            nav: {
                home: "Home",
                store: "Store",
                discord: "Discord",
                currency: "Currency",
                currency_hint:
                    "Prices are shown in the store currency. You can pay in your own currency at checkout.",
                categories: "Store categories",
            },
            hero: {
                play_now: "Play now",
                copy_ip: "Copy IP",
                discord: "Discord",
                join_now: "Join now",
            },
            home: {
                featured: "Featured package",
                click_to_view: "Click to view",
                empty: "No packages are available right now. Check back soon!",
                community_eyebrow: "The {name} community",
                recent_purchases: "Recent purchases",
                goal_progress: "{percent}% / 100% completed",
            },
            package: {
                value: "{value} value",
                click_for_details: "Click to view more details",
                standard_price: "Standard price",
                save: "Save {pct}% · {amount}",
            },
            login: {
                title: "Welcome, player!",
                subtitle: "Enter your {game} username to shop.",
                signed_in_title: "You're signed in",
                edition: "Choose your edition",
                java: "Java Edition",
                bedrock: "Bedrock Edition",
                username_label: "{game} username",
                placeholder: "Your in-game name",
                java_hint:
                    "Enter your Java username exactly as it appears in game.",
                bedrock_hint:
                    "Enter your Bedrock gamertag. We add the Bedrock prefix for you.",
                failed: "Couldn't log in with that username. Please try again.",
            },
            setup: {
                title: "Connect your Tebex store",
                body: "This storefront needs your Tebex public token. Add it to your .env file (or your host's environment variables) and rebuild.",
                hint: "Find it in the Tebex creator panel under Integrations > API keys.",
            },
            buttons: {
                checkout: "Checkout",
                add_to_cart: "Add to cart",
                add_another: "Add another",
                add_gift_to_cart: "Add gift to cart",
                in_basket: "In cart",
                view_details: "View details",
                gift: "Gift",
                login: "Sign in",
                logout: "Log out",
                continue: "Continue",
                copied: "Copied!",
                copy_ip: "Copy server IP",
                back: "Back",
                close: "Close",
                apply: "Apply",
                remove: "Remove",
            },
            auth: {
                login_redirect: {
                    title: "Choose how to sign in",
                    method: "Sign in with {name}",
                },
            },
            gift: {
                input_placeholder: "Recipient {gameTypeName} username",
            },
            error: {
                page_not_found: "Page not found",
                cannot_add_package:
                    "You are not allowed to purchase this package",
            },
            footer: {
                copyright: "© {year} {storeName}. All rights reserved.",
                not_affiliated:
                    "Not an official Minecraft product. Not approved by or associated with Mojang or Microsoft.",
                tebex: {
                    description:
                        "This website and its checkout process is operated by our online reseller & Merchant of Record, Tebex Limited, who also handles order-related inquiries and refunds.",
                    impressum: "Impressum",
                    privacy_policy: "Privacy Policy",
                    tos: "Terms of Service",
                },
            },
            messages: {
                success: {
                    added_to_cart: "{name} added to your cart",
                    removed_from_cart: "{name} removed from your cart",
                    code_applied: "Code applied",
                },
            },
            titles: {
                home: "Store",
                login: "Sign in",
                package: "{name}",
            },
            checkout: {
                completed: {
                    title: "Thank you for your order",
                    subtitle:
                        "You should receive your items within a few minutes",
                },
            },
            cart: {
                title: "Cart",
                items: "No items | 1 item | {n} items",
                empty: "Your cart is empty",
                empty_hint: "Pick a package to get started.",
                subtotal: "Subtotal",
                tax: "Tax",
                total: "Total",
                coupon: "Coupon code",
                creator_code: "Creator code",
                secure: "Secure checkout powered by Tebex",
                item: {
                    quantity: "x{quantity}",
                    gift_to: "Gift to {username}",
                },
            },
        },
        "de-DE": {
            store_name: "Beispiel Shop",
            play: "beispiel.shop.de",
            index: {
                hero: {
                    title: "Hero Banner",
                    subtitle: "SCHAUE DIR DIE NEUESTEN ANGEBOTE AN",
                },
            },
            buttons: {
                checkout: "Zur Kasse gehen",
                cart: "Warenkorb | Warenkorb ({n}) | Warenkorb ({n})",
                add_to_cart: "In den Warenkorb",
                add_gift_to_cart: "Geschenk in den Warenkorb",
                gift: "Geschenk",
                login: "Anmelden",
                logout: "Abmelden",
                copied: "Kopiert!",
                home: "Startseite",
                menu: "Menü",
                go_to_top: "Nach oben",
            },
            auth: {
                login: {
                    title: "Bitte gib deinen {gameTypeName} Benutzernamen ein",
                },
                logout: {
                    title: "Bist du sicher, dass du dich abmelden möchtest?",
                },
                login_redirect: {
                    title: "Hier klicken, um sich anzumelden",
                    method: "Anmelden mit {name}",
                },
                login_complete: {
                    title: "Erfolgreich angemeldet",
                },
                username: "Benutzername",
            },
            gift: {
                input_placeholder: "Benutzername des Empfängers {gameTypeName}",
            },
            error: {
                page_not_found: "Seite nicht gefunden",
                cannot_add_package: "Du kannst dieses Paket nicht kaufen",
            },
            footer: {
                join_our_discord: "Tritt unserem Discord bei",
                copyright: "© 2024 {storeName}. Alle Rechte vorbehalten.",
                tebex: {
                    description:
                        "Diese Website und ihr Checkout-Prozess werden von unserem Online-Reseller & Händler, Tebex Limited, betrieben, der auch für bestellbezogene Anfragen und Rückerstattungen zuständig ist.",
                    impressum: "Impressum",
                    privacy_policy: "Datenschutzerklärung",
                    tos: "Nutzungsbedingungen",
                },
            },
            messages: {
                success: {
                    added_to_cart: "{name} in den Warenkorb gelegt",
                    removed_from_cart: "{name} aus dem Warenkorb entfernt",
                },
            },
            sidebar: {
                menu: "Menü",
            },
            titles: {
                login: "Anmelden",
                package: "{name}",
            },
            checkout: {
                completed: {
                    title: "Vielen Dank für deine Bestellung",
                    subtitle:
                        "Du solltest deine Artikel in wenigen Minuten erhalten",
                },
            },
            cart: {
                title: "Warenkorb",
                empty: "Dein Warenkorb ist leer",
                total: "Gesamt",
                item: {
                    quantity: "x{quantity}",
                    gift_to: "Geschenk an {username}",
                },
            },
            category: {
                image_alt: "Ein Bild für die Kategorie {name}",
            },
        },
    },
}));
