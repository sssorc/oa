import { START_LOCATION } from 'vue-router';

export function scrollBehavior(to, from, savedPosition) {
    if (savedPosition) return savedPosition;
    // The page is readable before the app starts, so don't move someone who has already scrolled
    if (from === START_LOCATION) return false;
    if (to.hash) return { el: to.hash };
    return { top: 0 };
}
