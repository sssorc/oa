import { ViteSSG } from 'vite-ssg';
import App from './App.vue';
import { START_LOCATION } from 'vue-router';
import { routes } from './router';
import { prefetchOnIntent } from './router/prefetch';
import { scrollBehavior } from './router/scrollBehavior';
import { initAnalytics, trackPageView } from '@/utils/analytics';
// Self-hosted fonts
import './assets/css/fonts.css';
import '@fontsource/jetbrains-mono/latin-400.css';
import '@fontsource/jetbrains-mono/latin-700.css';
import './assets/css/main.css';

const setup = ({ router, isClient }) => {
    if (!isClient) return;

    // Initialize Google Analytics only in production
    if (import.meta.env.PROD) {
        initAnalytics();
    }

    // Track page views on route changes
    router.afterEach((to) => {
        // Wait for the new page's title, which is applied after the route renders
        setTimeout(() => trackPageView(to.fullPath), 100);
    });

    prefetchOnIntent(router);

    // A tab left open across a deploy points at page chunks that no longer exist, so load the page from the server
    router.onError((error, to, from) => {
        if (from !== START_LOCATION && /dynamically imported module|module script failed|preload CSS/i.test(error.message)) {
            window.location.assign(to.fullPath);
        }
    });
};

// Without `hydration`, vite-ssg discards the prerendered HTML and renders the whole page again in the browser
export const createApp = ViteSSG(App, { routes, scrollBehavior }, setup, { hydration: true });
