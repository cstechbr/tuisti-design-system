export interface ToastOptions { type?: 'info' | 'ok' | 'warn' | 'danger'; duration?: number }
export declare function toast(message: string, options?: ToastOptions): HTMLDivElement | undefined;
export declare function setTheme(theme: 'light' | 'dark'): void;
export declare function selectTab(tab: Element): void;
export declare function refresh(): void;
