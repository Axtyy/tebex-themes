// Head images rendered on the server can fail before Vue hydrates and
// attaches @error. Catch those failures at the document level, and sweep
// once the app is mounted for any that failed even earlier.
export default defineNuxtPlugin((nuxtApp) => {
    const fix = (img: HTMLImageElement) => {
        if (img.src !== FALLBACK_HEAD) img.src = FALLBACK_HEAD;
    };

    document.addEventListener(
        "error",
        (event) => {
            const target = event.target;
            if (
                target instanceof HTMLImageElement &&
                target.hasAttribute("data-head")
            ) {
                fix(target);
            }
        },
        true,
    );

    nuxtApp.hook("app:mounted", () => {
        document
            .querySelectorAll<HTMLImageElement>("img[data-head]")
            .forEach((img) => {
                if (img.complete && img.naturalWidth === 0) fix(img);
            });
    });
});
