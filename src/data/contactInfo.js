import { isKzDomain } from '../i18n/langRouting';

const TR_WHATSAPP = '+90 533 558 12 83';

/** The one phone + WhatsApp number of every Kazakhstan site (aquatic.com.kz and
 * Transwind here; the static kz-sites/ copies carry it in their own HTML). */
export const KZ_PHONE = '+7 702 829 60 61';

export const whatsappHref = (text, number = isKzDomain() ? KZ_PHONE : TR_WHATSAPP) =>
    `https://wa.me/${number.replace(/\D/g, '')}?text=${encodeURIComponent(text)}`;

/** aquatic.kz shows the Kazakhstan email instead of the TR one. */
export const getContactEmail = () =>
    isKzDomain() ? 'bilgi@aquatic.com.kz' : 'bilgi@aquatic.com.tr';

/** Labelled phone numbers of the current domain: [{ label, numbers }]. */
export const getPhoneGroups = (t) =>
    isKzDomain()
        ? [{ label: t('contact.mobileLabel'), numbers: [KZ_PHONE] }]
        : ['telFax', 'mobile'].map((kind) => ({
              label: t(`contact.${kind}Label`),
              numbers: t(`contact.${kind}`, { returnObjects: true }),
          }));

export const telHref = (number) => `tel:${number.replace(/\s/g, '')}`;
