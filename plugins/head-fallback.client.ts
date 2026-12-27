// Head images rendered on the server can fail before Vue hydrates and
// attaches @error, so fix any that already failed once the app is mounted.
export default defineNuxtPlugin((nuxtApp) => {
    nuxtApp.hook("app:mounted", () => {
        document
            .querySelectorAll<HTMLImageElement>("img[data-head]")
            .forEach((img) => {
                if (img.complete && img.naturalWidth === 0)
                    img.src = FALLBACK_HEAD;
            });
    });
});
