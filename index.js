import './js/tuisti.js';
import './js/extra.js';
import './js/blocks.js';

const api = () => (typeof window === 'undefined' ? undefined : window.Tuisti);

export const toast = (message, options) => api()?.toast(message, options);
export const setTheme = (theme) => api()?.setTheme(theme);
export const selectTab = (tab) => api()?.selectTab(tab);
export const refresh = () => api()?.refresh();
