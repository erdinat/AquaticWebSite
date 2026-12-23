import { useTranslation } from 'react-i18next';
import { EnvironmentOutlined, MailOutlined, PhoneOutlined } from '@ant-design/icons';
import LocalizedLink from '../components/common/LocalizedLink';
import { getContactEmail, getPhoneGroups, telHref } from '../data/contactInfo';
import { isKzDomain } from '../i18n/langRouting';
import AquaticLogo from '../assets/images/logo.webp';

const LINKS = [
    ['nav.corporate', '/corporate'],
    ['nav.services', '/services'],
    ['nav.products', '/products'],
    ['nav.blackbox', '/blackbox'],
    ['nav.careers', '/careers'],
    ['nav.contact', '/contact'],
    ['footer.privacyPolicy', '/privacy'],
];

const MobileFooter = () => {
    const { t } = useTranslation();
    const email = getContactEmail();
    // The local office leads on each domain
    const offices = isKzDomain() ? ['almaty', 'headOffice'] : ['headOffice', 'almaty'];

    return (
        <footer className="m-footer">
            <img src={AquaticLogo} alt="Aquatic" width={135} height={40} loading="lazy" />
            <nav className="m-footer-links" aria-label={t('footer.quickLinks')}>
                {LINKS.map(([key, path]) => (
                    <LocalizedLink key={path} to={path}>
                        {t(key)}
                    </LocalizedLink>
                ))}
                <button
                    type="button"
                    onClick={() => window.dispatchEvent(new Event('open-cookie-preferences'))}
                >
                    {t('footer.cookiePreferences')}
                </button>
            </nav>
            <div className="m-footer-contact">
                <a href={`mailto:${email}`}>
                    <MailOutlined /> {email}
                </a>
                {getPhoneGroups(t)[0].numbers.map((number) => (
                    <a key={number} href={telHref(number)}>
                        <PhoneOutlined /> {number}
                    </a>
                ))}
                {offices.map((office) => (
                    <p key={office}>
                        <EnvironmentOutlined />
                        <span>
                            <strong>{t(`contact.${office}.title`)}</strong>
                            {t(`contact.${office}.address`)}
                        </span>
                    </p>
                ))}
            </div>
            <p className="m-footer-copy">
                © {new Date().getFullYear()} Aquatic. {t('footer.rights')}
            </p>
        </footer>
    );
};

export default MobileFooter;
