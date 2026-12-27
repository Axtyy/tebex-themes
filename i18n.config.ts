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
            header: {
                store: "Store",
                packages: "Packages",
            },
            index: {
                categories: "Store categories",
                category_eyebrow: "Shop",
                empty: "No packages are available right now. Check back soon!",
                hero: {
                    eyebrow: "Official store",
                    title_suffix: "Store",
                    instant: "Delivered in-game within minutes",
                    gift: "Gift any package to a friend",
                    support: "Every purchase supports the server",
                },
            },
            ranks: {
                eyebrow: "Ranks",
                most_popular: "Most popular",
                more_perks: "+{n} more perk | +{n} more perks",
                compare: "Compare all perks",
                hide_compare: "Hide comparison",
                perk: "Perk",
            },
            package: {
                sale: "Sale",
                subscription: "per period",
                view: "View {name}",
                less: "Decrease quantity",
                more: "Increase quantity",
            },
            setup: {
                title: "Connect your Tebex store",
                body: "This storefront needs your Tebex public token. Add it to your .env file (or your host's environment variables) and restart.",
                hint: "Find it in the Tebex creator panel under Integrations > API keys.",
            },
            buttons: {
                checkout: "Checkout",
                add_to_cart: "Add to basket",
                add_another: "Add another",
                add_gift_to_cart: "Add gift to basket",
                buy_rank: "Buy rank",
                in_basket: "In basket",
                gift: "Gift",
                login: "Login",
                logout: "Log out",
                copied: "Copied!",
                copy_ip: "Copy server IP",
                play_now: "Play now",
                home: "Website",
                menu: "Menu",
                close: "Close",
                apply: "Apply",
                remove: "Remove",
            },
            auth: {
                login: {
                    title: "Enter your {gameTypeName} username",
                },
                logout: {
                    title: "Are you sure you want to log out?",
                },
                login_redirect: {
                    title: "Choose how to log in",
                    method: "Login with {name}",
                },
                login_complete: {
                    title: "Logged in successfully",
                },
                username: "Username",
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
                join_our_discord: "Join our Discord",
                website: "Website",
                cta_title: "See you in-game",
                cta_body: "Copy the IP, hop on and enjoy your new perks.",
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
                    added_to_cart: "{name} added to your basket",
                    removed_from_cart: "{name} removed from your basket",
                    code_applied: "Code applied",
                },
            },
            sidebar: {
                menu: "Menu",
            },
            titles: {
                home: "Store",
                login: "Login",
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
                title: "Basket",
                items: "No items | 1 item | {n} items",
                empty: "Your basket is empty",
                empty_hint: "Pick a rank or package to get started.",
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
