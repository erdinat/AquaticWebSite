import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useLocation, useNavigate } from 'react-router-dom';
import {
    ArrowRightOutlined,
    CloseOutlined,
    DownOutlined,
    MenuOutlined,
    PhoneOutlined,
    UpOutlined,
} from '@ant-design/icons';
import LocalizedLink from '../components/common/LocalizedLink';
import { getActiveServiceGroups } from '../data/serviceGroups';
import { telHref } from '../data/contactInfo';
import { localizePath, splitLangFromPath } from '../i18n/langRouting';
import AquaticLogo from '../assets/images/logo.webp';

const LANGUAGES = [
    { key: 'tr', code: 'TR', label: 'Türkçe' },
    { key: 'en', code: 'EN', label: 'English' },
    { key: 'kk', code: 'KZ', label: 'Қазақша' },
    { key: 'ru', code: 'RU', label: 'Русский' },
    { key: 'zh', code: '中文', label: '中文' },
];

const NAV = [
    ['nav.home', '/'],
    ['nav.corporate', '/corporate'],
    ['nav.services', '/services'],
    ['nav.products', '/products'],
    ['nav.blackbox', '/blackbox'],
    ['nav.contact', '/contact'],
];

const MobileMenu = ({ lang, barePath, onLanguage, onClose }) => {
    const { t } = useTranslation();
    const dialogRef = useRef(null);
    const [servicesOpen, setServicesOpen] = useState(barePath.startsWith('/services'));

    // showModal() gives focus trapping, Escape and an inert page for free
    useEffect(() => {
        const dialog = dialogRef.current;
        if (!dialog.open) dialog.showModal();
        document.documentElement.style.overflow = 'hidden';
        return () => {
            document.documentElement.style.overflow = '';
        };
    }, []);

    const phone = t('contact.telFax', { returnObjects: true })[0];

    return (
        <dialog ref={dialogRef} className="m-menu" aria-label={t('mobile.menu')} onClose={onClose}>
            <div className="m-menu-head">
                <img src={AquaticLogo} alt="Aquatic" width={135} height={40} />
                <button
                    type="button"
                    className="m-icon-btn"
                    aria-label={t('mobile.closeMenu')}
                    onClick={onClose}
                >
                    <CloseOutlined />
                </button>
            </div>

            <nav className="m-menu-nav" aria-label={t('mobile.menu')}>
                {NAV.map(([labelKey, path]) =>
                    path === '/services' ? (
                        <div key={path}>
                            <button
                                type="button"
                                className="m-menu-row"
                                aria-expanded={servicesOpen}
                                onClick={() => setServicesOpen((open) => !open)}
                            >
                                {t(labelKey)}
                                {servicesOpen ? <UpOutlined /> : <DownOutlined />}
                            </button>
                            {servicesOpen && (
                                <div className="m-menu-sub">
                                    <LocalizedLink to="/services" onClick={onClose}>
                                        {t('mobile.allServices')}
                                    </LocalizedLink>
                                    {getActiveServiceGroups().map((group) => (
                                        <LocalizedLink
                                            key={group.key}
                                            to={`/services/category/${group.key}`}
                                            onClick={onClose}
                                        >
                                            {t(group.titleKey || `services.${group.key}.title`)}
                                        </LocalizedLink>
                                    ))}
                                </div>
                            )}
                        </div>
                    ) : (
                        <LocalizedLink
                            key={path}
                            to={path}
                            className="m-menu-row"
                            aria-current={barePath === path ? 'page' : undefined}
                            onClick={onClose}
                        >
                            {t(labelKey)}
                            <ArrowRightOutlined />
                        </LocalizedLink>
                    )
                )}
            </nav>

            <div className="m-menu-foot">
                <div className="m-menu-langs">
                    {LANGUAGES.map(({ key, code, label }) => (
                        <button
                            key={key}
                            type="button"
                            lang={key}
                            aria-label={label}
                            aria-pressed={key === lang}
                            onClick={() => onLanguage(key)}
                        >
                            {code}
                        </button>
                    ))}
                </div>
                <a className="m-menu-phone" href={telHref(phone)}>
                    <PhoneOutlined /> {phone}
                </a>
            </div>
        </dialog>
    );
};

const MobileHeader = () => {
    const { t } = useTranslation();
    const location = useLocation();
    const navigate = useNavigate();
    const [open, setOpen] = useState(false);
    const { lang, barePath } = splitLangFromPath(location.pathname);

    const changeLanguage = (next) => navigate(localizePath(next, barePath) + location.search);

    return (
        <header className="m-header">
            <LocalizedLink to="/" className="m-header-logo">
                <img src={AquaticLogo} alt="Aquatic" width={135} height={40} />
            </LocalizedLink>
            <div className="m-lang">
                <span aria-hidden="true">
                    {LANGUAGES.find(({ key }) => key === lang).code} <DownOutlined />
                </span>
                {/* transparent native picker over the visible label */}
                <select
                    aria-label={t('mobile.language')}
                    value={lang}
                    onChange={(e) => changeLanguage(e.target.value)}
                >
                    {LANGUAGES.map(({ key, label }) => (
                        <option key={key} value={key}>
                            {label}
                        </option>
                    ))}
                </select>
            </div>
            <button
                type="button"
                className="m-icon-btn"
                aria-label={t('mobile.openMenu')}
                aria-haspopup="dialog"
                onClick={() => setOpen(true)}
            >
                <MenuOutlined />
            </button>
            {open && (
                <MobileMenu
                    lang={lang}
                    barePath={barePath}
                    onLanguage={changeLanguage}
                    onClose={() => setOpen(false)}
                />
            )}
        </header>
    );
};

export default MobileHeader;
