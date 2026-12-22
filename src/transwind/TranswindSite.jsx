import { useEffect, useState } from 'react';
import { Routes, Route, useParams, useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Helmet } from 'react-helmet-async';
import { Form, Input, Select, message } from 'antd';
import { ArrowRightOutlined, CloseOutlined, LoadingOutlined, MenuOutlined } from '@ant-design/icons';
import LocalizedLink from '../components/common/LocalizedLink';
import HoneypotField from '../components/common/HoneypotField';
import {
    SUPPORTED_LANGS,
    getDomainDefaultLang,
    localizePath,
    splitLangFromPath,
} from '../i18n/langRouting';
import { COIL_IMAGES, LOGO, MACHINES, TYPES } from './machines';
import './TranswindSite.css';

const LANG_LABELS = { tr: 'Türkçe', en: 'English', ru: 'Русский', kk: 'Қазақша', zh: '中文' };
const LANG_CODES = { tr: 'TR', en: 'EN', ru: 'RU', kk: 'KZ', zh: '中文' };
const EMAIL = 'bilgi@aquatic.com.kz';
const WHATSAPP_NUMBER = '905335581283';
/* x/y: label position on the components photo, in percent */
const COMPONENTS = [
    { unit: 'plc', text: 'hmi', x: 12, y: 47 },
    { unit: 'wireGuide', text: 'wireGuide', x: 51, y: 10 },
    { unit: 'mandrel', text: 'mandrelExpand', x: 45, y: 62 },
    { unit: 'tailstock', text: 'tailUnload', x: 66, y: 76 },
];
const itemKey = (machine, field) => `services.bobinSarim.items.${machine.key}.${field}`;
const whatsappUrl = (text) => `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;

const Seo = ({ title, description, noindex }) => {
    const { i18n } = useTranslation();
    const { pathname, search } = useLocation();
    const { barePath } = splitLangFromPath(pathname);
    const url = (lang) => window.location.origin + localizePath(lang, barePath);
    return (
        <Helmet key={pathname + search}>
            <html lang={i18n.language} />
            <title>{title}</title>
            <meta name="description" content={description} />
            {noindex && <meta name="robots" content="noindex, nofollow" />}
            <link rel="canonical" href={url(i18n.language)} />
            {SUPPORTED_LANGS.map((lang) => (
                <link key={lang} rel="alternate" hrefLang={lang} href={url(lang)} />
            ))}
        </Helmet>
    );
};

/* ScrollToTop leaves URLs with a hash alone, so scroll to the section here */
const useHashScroll = () => {
    const { hash, key } = useLocation();
    useEffect(() => {
        if (hash) document.getElementById(hash.slice(1))?.scrollIntoView();
    }, [hash, key]);
};

const LangSelect = ({ labels }) => {
    const { t } = useTranslation();
    const { pathname } = useLocation();
    const navigate = useNavigate();
    const { lang, barePath } = splitLangFromPath(pathname);
    return (
        <select
            className="tw-lang"
            aria-label={t('transwind.language')}
            value={lang}
            onChange={(e) => navigate(localizePath(e.target.value, barePath))}
        >
            {SUPPORTED_LANGS.map((l) => (
                <option key={l} value={l}>
                    {labels[l]}
                </option>
            ))}
        </select>
    );
};

const Header = () => {
    const { t } = useTranslation();
    const [open, setOpen] = useState(false);
    const close = () => setOpen(false);
    const links = (
        <>
            <LocalizedLink to="/#machines" onClick={close}>
                {t('transwind.machinesTitle')}
            </LocalizedLink>
            <LocalizedLink to="/#how" onClick={close}>
                {t('transwind.howTitle')}
            </LocalizedLink>
            <a href="#quote" onClick={close}>
                {t('nav.contact')}
            </a>
        </>
    );
    return (
        <header className="tw-header">
            <div className="tw-wrap tw-header-inner">
                <LocalizedLink to="/" className="tw-wordmark" onClick={close}>
                    <img src={LOGO} alt="Transwind" />
                </LocalizedLink>
                <nav className="tw-nav">{links}</nav>
                <div className="tw-header-actions">
                    <LangSelect labels={LANG_CODES} />
                    <a href="#quote" className="tw-btn">
                        {t('transwind.getQuote')}
                    </a>
                </div>
                <button
                    type="button"
                    className="tw-burger"
                    aria-expanded={open}
                    aria-controls="tw-mobile-nav"
                    aria-label={t(open ? 'transwind.closeMenu' : 'transwind.menu')}
                    onClick={() => setOpen(!open)}
                >
                    {open ? <CloseOutlined /> : <MenuOutlined />}
                </button>
            </div>
            <nav id="tw-mobile-nav" className="tw-mobile-nav" hidden={!open}>
                {links}
                <div className="tw-mobile-lang">
                    <span>{t('transwind.language')}</span>
                    <LangSelect labels={LANG_LABELS} />
                </div>
            </nav>
        </header>
    );
};

const QuoteSection = ({ machine }) => {
    const { t } = useTranslation();
    const [form] = Form.useForm();
    const [loading, setLoading] = useState(false);
    const required = [{ required: true, message: t('contact.required') }];

    const handleSubmit = async (values) => {
        if (values.website) return; // honeypot
        setLoading(true);
        try {
            const emailjs = await import('@emailjs/browser');
            await emailjs.send(
                import.meta.env.VITE_EMAILJS_SERVICE_ID,
                import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
                {
                    from_name: values.name,
                    from_email: values.email,
                    subject: `Transwind KZ: ${values.machine}`,
                    message: values.message,
                },
                import.meta.env.VITE_EMAILJS_PUBLIC_KEY
            );
            message.success(t('services.serviceDetail.formSuccess'));
            form.resetFields();
        } catch (error) {
            message.error(error?.text || t('services.serviceDetail.formError'));
        } finally {
            setLoading(false);
        }
    };

    return (
        <section className="tw-section tw-section--grey" id="quote">
            <div className="tw-wrap tw-quote-grid">
                <div>
                    <h2>{t('transwind.quoteTitle')}</h2>
                    <p className="tw-muted">{t('transwind.quoteText')}</p>
                    <dl className="tw-contact">
                        <dt>{t('services.serviceDetail.formEmail')}</dt>
                        <dd>
                            <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
                        </dd>
                        <dt>{t('contact.mobileLabel')}</dt>
                        {t('contact.mobile', { returnObjects: true }).map((phone) => (
                            <dd key={phone}>
                                <a href={`tel:${phone.replace(/\s/g, '')}`}>{phone}</a>
                            </dd>
                        ))}
                        <dt>{t('contact.address')}</dt>
                        <dd className="tw-address">{t('contact.almaty.address')}</dd>
                    </dl>
                </div>
                <Form
                    key={machine?.slug || 'home'}
                    className="tw-form"
                    form={form}
                    layout="vertical"
                    size="large"
                    requiredMark={false}
                    onFinish={handleSubmit}
                    initialValues={{ machine: machine ? t(itemKey(machine, 'title')) : undefined }}
                >
                    <div className="tw-form-row">
                        <Form.Item label={t('services.serviceDetail.formName')} name="name" rules={required}>
                            <Input autoComplete="name" placeholder={t('transwind.namePlaceholder')} />
                        </Form.Item>
                        <Form.Item
                            label={t('services.serviceDetail.formEmail')}
                            name="email"
                            rules={[...required, { type: 'email', message: t('contact.emailInvalid') }]}
                        >
                            <Input type="email" autoComplete="email" placeholder="name@example.kz" />
                        </Form.Item>
                    </div>
                    <Form.Item label={t('transwind.machine')} name="machine" rules={required}>
                        <Select
                            placeholder={t('transwind.machinePlaceholder')}
                            options={MACHINES.map((m) => ({
                                value: t(itemKey(m, 'title')),
                                label: t(itemKey(m, 'title')),
                            }))}
                        />
                    </Form.Item>
                    <Form.Item
                        label={t('services.serviceDetail.formDescription')}
                        name="message"
                        rules={required}
                    >
                        <Input.TextArea rows={4} placeholder={t('transwind.messagePlaceholder')} />
                    </Form.Item>
                    <HoneypotField />
                    <button type="submit" className="tw-btn tw-submit" disabled={loading}>
                        {loading && <LoadingOutlined />} {t('transwind.quoteSubmit')}
                    </button>
                </Form>
            </div>
        </section>
    );
};

const MachineCard = ({ machine, wide, hidden }) => {
    const { t } = useTranslation();
    return (
        <LocalizedLink
            to={`/machines/${machine.slug}`}
            className={`tw-card${wide ? ' tw-card--wide' : ''}`}
            hidden={hidden}
        >
            <div className="tw-card-image">
                <img src={machine.image} alt="" loading="lazy" />
            </div>
            <div className="tw-card-body">
                <h3>{t(itemKey(machine, 'title'))}</h3>
                <p>{t(itemKey(machine, 'desc'))}</p>
                <span className="tw-card-more">
                    {t('services.viewLabel')} <ArrowRightOutlined />
                </span>
            </div>
        </LocalizedLink>
    );
};

const Catalogue = () => {
    const { t } = useTranslation();
    const [params] = useSearchParams();
    const [type, setType] = useState(TYPES.includes(params.get('type')) ? params.get('type') : 'coil');
    const visible = MACHINES.filter((m) => m.type === type);
    return (
        <section className="tw-section" id="machines">
            <div className="tw-wrap">
                <h2>{t('transwind.finderTitle')}</h2>
                <div className="tw-filters" role="group" aria-label={t('transwind.finderTitle')}>
                    {TYPES.map((key) => (
                        <button
                            key={key}
                            type="button"
                            aria-pressed={key === type}
                            onClick={() => setType(key)}
                        >
                            {t(`transwind.types.${key}`)}
                        </button>
                    ))}
                </div>
                {/* every card stays in the DOM so all machine pages are linked */}
                <div className={`tw-grid${visible.length === 1 ? ' tw-grid--single' : ''}`}>
                    {MACHINES.map((m) => (
                        <MachineCard
                            key={m.slug}
                            machine={m}
                            wide={m === visible[0]}
                            hidden={m.type !== type}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
};

const Home = () => {
    const { t } = useTranslation();
    useHashScroll();
    return (
        <>
            <Seo
                title={`Transwind ${t('transwind.region')} | ${t('transwind.heroTitle')}`}
                description={t('transwind.heroText')}
            />
            <section className="tw-hero">
                <img
                    src="/images/transwind/home-hero.webp"
                    srcSet="/images/transwind/home-hero-m.webp 800w, /images/transwind/home-hero.webp 1152w"
                    sizes="100vw"
                    alt=""
                    width={1152}
                    height={648}
                    fetchPriority="high"
                />
                <div className="tw-wrap tw-hero-inner">
                    <h1>{t('transwind.heroTitle')}</h1>
                    <p>{t('transwind.heroText')}</p>
                    <div className="tw-actions">
                        <a href="#machines" className="tw-btn tw-btn--light">
                            {t('transwind.seeMachines')}
                        </a>
                        <a href="#quote" className="tw-hero-link">
                            {t('transwind.getQuote')}
                        </a>
                    </div>
                </div>
            </section>
            <Catalogue />
            <section className="tw-section tw-section--dark">
                <div className="tw-wrap">
                    <h2>{t('transwind.componentsTitle')}</h2>
                    <p className="tw-lead">{t('transwind.componentsText')}</p>
                    <div className="tw-components-photo">
                        <img
                            src="/images/transwind/home-components.webp"
                            alt=""
                            width={1200}
                            height={675}
                            loading="lazy"
                        />
                        {COMPONENTS.map(({ unit, x, y }, i) => (
                            <span
                                key={unit}
                                className="tw-callout"
                                style={{ left: `${x}%`, top: `${y}%` }}
                                aria-hidden="true"
                            >
                                <b>{i + 1}</b> <span>{t(`transwind.units.${unit}`)}</span>
                            </span>
                        ))}
                    </div>
                    <ol className="tw-components">
                        {COMPONENTS.map(({ unit, text }, i) => (
                            <li key={unit}>
                                <b aria-hidden="true">{i + 1}</b>
                                <div>
                                    <h3>{t(`transwind.units.${unit}`)}</h3>
                                    <p>{t(`transwind.features.${text}`)}</p>
                                </div>
                            </li>
                        ))}
                    </ol>
                </div>
            </section>
            <section className="tw-section" id="how">
                <div className="tw-wrap">
                    <h2>{t('transwind.howTitle')}</h2>
                    <ol className="tw-steps">
                        {t('transwind.steps', { returnObjects: true }).map((step, i) => (
                            <li key={step.title}>
                                <span>
                                    {t('transwind.step')} 0{i + 1}
                                </span>
                                <h3>{step.title}</h3>
                                <p>{step.text}</p>
                            </li>
                        ))}
                    </ol>
                </div>
            </section>
            <QuoteSection />
        </>
    );
};

const NotFound = () => {
    const { t } = useTranslation();
    return (
        <div className="tw-wrap tw-notfound">
            <Seo title="Transwind" description={t('transwind.heroText')} noindex />
            <h1>404</h1>
            <LocalizedLink to="/">{t('transwind.allMachines')}</LocalizedLink>
        </div>
    );
};

const Gallery = ({ machine, title }) => {
    const [active, setActive] = useState(0);
    const { images } = machine;
    return (
        <div className={`tw-gallery${images.length > 1 ? ' tw-gallery--thumbs' : ''}`}>
            <div className="tw-frame">
                <img src={images[active]} alt={title} />
            </div>
            {images.length > 1 && (
                <div className="tw-thumbs">
                    {images.map((src, i) => (
                        <button
                            key={src}
                            type="button"
                            aria-label={`${title} ${i + 1}`}
                            aria-pressed={i === active}
                            onClick={() => setActive(i)}
                        >
                            <img src={src} alt="" />
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
};

const SECTIONS = [
    ['overview', 'transwind.overview'],
    ['features', 'transwind.sectionFeatures'],
    ['materials', 'transwind.materials'],
    ['quote', 'transwind.quoteNav'],
];

const SectionNav = () => {
    const { t } = useTranslation();
    const [active, setActive] = useState('overview');
    useEffect(() => {
        // the current section is the one crossing a line 40% down the screen
        const observer = new IntersectionObserver(
            (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
            { rootMargin: '-40% 0px -60% 0px' }
        );
        SECTIONS.forEach(([id]) => {
            const section = document.getElementById(id);
            if (section) observer.observe(section);
        });
        return () => observer.disconnect();
    }, []);
    return (
        <nav className="tw-section-nav" aria-label={t('transwind.sections')}>
            <div className="tw-wrap">
                {SECTIONS.map(([id, label]) => (
                    <a key={id} href={`#${id}`} aria-current={id === active ? 'true' : undefined}>
                        {t(label)}
                    </a>
                ))}
            </div>
        </nav>
    );
};

const MachinePage = () => {
    const { slug } = useParams();
    const machine = MACHINES.find((m) => m.slug === slug);
    // key: gallery and section state start over on another machine
    return machine ? <MachineDetail key={slug} machine={machine} /> : <NotFound />;
};

const MachineDetail = ({ machine }) => {
    const { t, i18n } = useTranslation();
    useHashScroll();
    const introKey = `transwind.intro.${machine.key}`;
    const title = t(itemKey(machine, 'title'));
    const others = MACHINES.filter((m) => m !== machine);
    const related = [
        ...others.filter((m) => m.type === machine.type),
        ...others.filter((m) => m.type !== machine.type),
    ].slice(0, 3);
    return (
        <div className="tw-machine">
            <Seo title={`${title} | Transwind`} description={t(itemKey(machine, 'desc'))} />
            <section className="tw-overview" id="overview">
                <div className="tw-wrap">
                    <nav className="tw-breadcrumb" aria-label={t('transwind.breadcrumb')}>
                        <LocalizedLink to="/#machines">{t('transwind.machinesTitle')}</LocalizedLink>
                        <span aria-hidden="true">/</span>
                        <LocalizedLink to={`/?type=${machine.type}#machines`}>
                            {t(`transwind.types.${machine.type}`)}
                        </LocalizedLink>
                        <span aria-hidden="true">/</span>
                        <span aria-current="page">{title}</span>
                    </nav>
                    <div className="tw-overview-grid">
                        <Gallery machine={machine} title={title} />
                        <div className="tw-summary">
                            <h1>{title}</h1>
                            <p className="tw-lead">{t(itemKey(machine, 'desc'))}</p>
                            <div className="tw-actions">
                                <a href="#quote" className="tw-btn">
                                    {t('transwind.getQuote')}
                                </a>
                                <a
                                    href={whatsappUrl(t('transwind.whatsappMachine', { machine: title }))}
                                    className="tw-btn tw-btn--outline"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    {t('transwind.whatsappLong')}
                                </a>
                            </div>
                            <p className="tw-muted">
                                {t(i18n.exists(introKey) ? introKey : itemKey(machine, 'detail'))}
                            </p>
                            <p className="tw-muted">{t('transwind.supply.body')}</p>
                        </div>
                    </div>
                </div>
            </section>
            <SectionNav />
            <section className="tw-section" id="features">
                <div className="tw-wrap">
                    <h2>{t('transwind.sectionFeatures')}</h2>
                    <ul className="tw-units">
                        {machine.features.map(({ unit, text, image }) => (
                            <li key={unit}>
                                {image && <img src={image} alt="" loading="lazy" />}
                                <div>
                                    <h3>{t(`transwind.units.${unit}`)}</h3>
                                    <p>{t(`transwind.features.${text}`)}</p>
                                </div>
                            </li>
                        ))}
                    </ul>
                    {machine.suitableCoils && (
                        <>
                            <h3 className="tw-coils-title">{t('transwind.suitableCoils')}</h3>
                            <div className="tw-coils">
                                {COIL_IMAGES.map((src) => (
                                    <img key={src} src={src} alt="" loading="lazy" />
                                ))}
                            </div>
                        </>
                    )}
                </div>
            </section>
            <section className="tw-section tw-section--grey" id="materials">
                <div className="tw-wrap">
                    <h2>{t('transwind.materialsTitle')}</h2>
                    <p className="tw-lead">{t(`services.detail.${machine.detailSlug}.materialsBody`)}</p>
                    <ul className="tw-materials">
                        {t(`services.detail.${machine.detailSlug}.materials`, { returnObjects: true }).map(
                            (material) => (
                                <li key={material}>{material}</li>
                            )
                        )}
                    </ul>
                </div>
            </section>
            <section className="tw-section">
                <div className="tw-wrap">
                    <h2>{t('transwind.relatedTitle')}</h2>
                    <div className="tw-grid">
                        {related.map((m) => (
                            <MachineCard key={m.slug} machine={m} />
                        ))}
                    </div>
                </div>
            </section>
            <QuoteSection machine={machine} />
        </div>
    );
};

const MobileBar = () => {
    const { t } = useTranslation();
    return (
        <div className="tw-mobile-bar">
            <a href="#quote" className="tw-btn">
                {t('transwind.getQuote')}
            </a>
            <a
                href={whatsappUrl(t('transwind.whatsappMessage'))}
                className="tw-btn tw-btn--outline"
                target="_blank"
                rel="noopener noreferrer"
            >
                {t('transwind.whatsapp')}
            </a>
        </div>
    );
};

const TranswindSite = () => {
    const { t } = useTranslation();
    const prefixes = [
        '',
        ...SUPPORTED_LANGS.filter((l) => l !== getDomainDefaultLang()).map((l) => `/${l}`),
    ];
    return (
        <div className="tw-site">
            <Header />
            <main>
                <Routes>
                    {prefixes.flatMap((p) => [
                        <Route key={`${p}/`} path={p || '/'} element={<Home />} />,
                        <Route key={`${p}/m`} path={`${p}/machines/:slug`} element={<MachinePage />} />,
                    ])}
                    <Route path="*" element={<NotFound />} />
                </Routes>
            </main>
            <footer className="tw-footer">
                <div className="tw-wrap">
                    <div className="tw-footer-top">
                        <span className="tw-footer-name">Transwind {t('transwind.region')}</span>
                        <nav>
                            <LocalizedLink to="/#machines">{t('transwind.machinesTitle')}</LocalizedLink>
                            <LocalizedLink to="/#how">{t('transwind.howTitle')}</LocalizedLink>
                            <a href="#quote">{t('nav.contact')}</a>
                            <a href="https://aquatic.com.kz/privacy">{t('privacyPolicy.title')}</a>
                        </nav>
                    </div>
                    <p>{t('transwind.operator')}</p>
                </div>
            </footer>
            <MobileBar />
        </div>
    );
};

export default TranswindSite;
