import { configure, event, pageview } from 'vue-gtag';

const tagId = 'G-LPV4BWE4E7';

const loadGtag = () => {
    const script = document.createElement('script');
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${tagId}`;
    document.head.appendChild(script);
};

// Events queue in dataLayer straight away; the script that sends them waits until the page has loaded and gone idle
export const initAnalytics = () => {
    configure({ tagId, resource: { inject: false } });

    const whenIdle = () => ('requestIdleCallback' in window ? requestIdleCallback(loadGtag, { timeout: 2000 }) : setTimeout(loadGtag, 200));

    if (document.readyState === 'complete') {
        whenIdle();
    } else {
        window.addEventListener('load', whenIdle, { once: true });
    }
};

export const trackCalculatorSubmit = (calculatorType) => {
    event('submit_calculator', {
        calculator: calculatorType,
    });
};

export const trackUrlCopy = (calculatorType) => {
    event('copy_url', {
        calculator: calculatorType,
    });
};

export const trackDiscordCopy = (calculatorType) => {
    event('copy_for_discord');
};

export const trackBookmark = (calculatorType) => {
    event('bookmark_devig');
};

export const trackThemeChange = (theme) => {
    event('set_theme', {
        theme,
    });
};

export const trackPageView = (path) => {
    pageview({
        page_path: path,
        page_title: document.title,
    });
};
