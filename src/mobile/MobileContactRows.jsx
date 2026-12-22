import { useTranslation } from 'react-i18next';
import {
    ClockCircleOutlined,
    MailOutlined,
    PhoneOutlined,
    WhatsAppOutlined,
} from '@ant-design/icons';
import { getContactEmail, telHref, whatsappHref } from '../data/contactInfo';

const MobileContactRows = () => {
    const { t } = useTranslation();
    const email = getContactEmail();
    const phones = ['telFax', 'mobile'].flatMap((kind) =>
        t(`contact.${kind}`, { returnObjects: true }).map((number) => ({
            number,
            label: t(`contact.${kind}Label`),
        }))
    );

    return (
        <div className="m-contact-rows">
            {phones.map(({ number, label }) => (
                <a key={number} href={telHref(number)}>
                    <PhoneOutlined />
                    <span>
                        <small>{label}</small>
                        {number}
                    </span>
                </a>
            ))}
            <a href={`mailto:${email}`}>
                <MailOutlined />
                <span>
                    <small>{t('contact.email')}</small>
                    {email}
                </span>
            </a>
            <a
                className="m-contact-whatsapp"
                href={whatsappHref(t('whatsapp.message'))}
                target="_blank"
                rel="noopener noreferrer"
            >
                <WhatsAppOutlined />
                <span>WhatsApp</span>
            </a>
            <p>
                <ClockCircleOutlined />
                <span>
                    <small>{t('contact.hours')}</small>
                    {t('contact.hoursValue')}
                </span>
            </p>
        </div>
    );
};

export default MobileContactRows;
