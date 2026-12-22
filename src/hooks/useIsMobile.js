import { useSyncExternalStore } from 'react';

/* Phones only — from 768px up the desktop/tablet design is used unchanged. */
const query = window.matchMedia('(max-width: 767px)');

const subscribe = (onChange) => {
    query.addEventListener('change', onChange);
    return () => query.removeEventListener('change', onChange);
};

export const useIsMobile = () => useSyncExternalStore(subscribe, () => query.matches);
