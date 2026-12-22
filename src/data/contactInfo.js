import { isKzDomain } from '../i18n/langRouting';

export const WHATSAPP_NUMBER = '905335581283'; // +90 533 558 12 83

export const whatsappHref = (text) =>
    `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;

/** aquatic.kz shows the Kazakhstan email instead of the TR one. */
export const getContactEmail = () =>
    isKzDomain() ? 'bilgi@aquatic.com.kz' : 'bilgi@aquatic.com.tr';

export const telHref = (number) => `tel:${number.replace(/\s/g, '')}`;
