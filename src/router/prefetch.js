/**
 * Downloads a page's code when someone hovers, focuses, or touches a link to it, so the click itself doesn't wait on the network.
 */
export function prefetchOnIntent(router) {
    if (navigator.connection?.saveData) return;

    const prefetch = (event) => {
        const link = event.target.closest?.('a[href]');
        if (!link || link.origin !== window.location.origin || link.target === '_blank') return;

        for (const record of router.resolve(link.pathname).matched) {
            const component = record.components?.default;
            // Pages are loader functions until first visited. Repeat calls reuse the same import
            if (typeof component === 'function') component().catch(() => {});
        }
    };

    for (const type of ['pointerover', 'focusin', 'touchstart']) {
        document.addEventListener(type, prefetch, { passive: true });
    }
}
