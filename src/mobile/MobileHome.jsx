import { useTranslation } from 'react-i18next';
import {
    ArrowRightOutlined,
    DownloadOutlined,
    FilePdfOutlined,
    PlayCircleFilled,
} from '@ant-design/icons';
import PageSEO from '../components/common/PageSEO';
import LocalizedLink from '../components/common/LocalizedLink';
import productsData from '../data/products.json';
import { getActiveServiceGroups } from '../data/serviceGroups';
import { isKzDomain } from '../i18n/langRouting';
import imgBlackBox from '../assets/images/millikarakutu.webp';

/* One real product per family, so the strip shows the breadth of the range */
const FEATURED_PRODUCTS = [
    'lhc-370',
    'aq-uwl-t9828',
    'metal-govdeli',
    'guc-serileri',
    'ethernet-koaksiyel',
    'fiber-optik',
]
    .map((key) => productsData.find((p) => p.id === key || p.categoryId === key))
    .filter((p) => p?.images?.[0]);

const KZ_FEATURED_GROUPS = ['endustri', 'makina'];

/** Phone version of the home page. Data and state live in HomePage.jsx. */
const MobileHome = ({
    heroImage,
    heroSlogan,
    heroSubtitle,
    stats,
    catalogs,
    galleryImages,
    onOpenPhoto,
    news,
    newsLoading,
    brands,
    video,
    lightbox,
}) => {
    const { t } = useTranslation();
    const isKz = isKzDomain();
    const groups = getActiveServiceGroups();
    const groupTitle = (g) => t(g.titleKey || `services.${g.key}.title`);
    const tallGroups = isKz
        ? KZ_FEATURED_GROUPS.map((key) => groups.find((g) => g.key === key))
        : [];
    const rowGroups = groups.filter((g) => !tallGroups.includes(g));

    return (
        <div className="m-home">
            <PageSEO titleKey="nav.home" descriptionKey="hero.subtitle" path="/" />

            <section className="m-hero">
                <img src={heroImage} alt="" fetchPriority="high" />
                <div>
                    <span className="m-eyebrow">AQUATIC</span>
                    <h1>{heroSlogan}</h1>
                    <p>{heroSubtitle}</p>
                    <LocalizedLink to="/services" className="m-btn">
                        {t('hero.cta')}
                    </LocalizedLink>
                    <LocalizedLink to="/contact" className="m-hero-link">
                        {t('hero.ctaContact')}
                    </LocalizedLink>
                </div>
            </section>

            {isKz && (
                <section id="home-kz-video" className="m-section m-section--subtle">
                    <h2>{t('kzVideo.title')}</h2>
                    <p>{t('kzVideo.subtitle')}</p>
                    {video.playing ? (
                        <video
                            key={video.src}
                            className="m-video"
                            src={video.src}
                            poster={video.poster}
                            controls
                            autoPlay
                            playsInline
                        />
                    ) : (
                        <button
                            type="button"
                            className="m-video"
                            aria-label={t('kzVideo.playLabel')}
                            onClick={video.onPlay}
                        >
                            <img src={video.poster} alt="" />
                            <PlayCircleFilled />
                        </button>
                    )}
                </section>
            )}

            <section id="home-stats" className="m-section">
                <dl className="m-stats">
                    {stats.map(({ value, label }) => (
                        <div key={label}>
                            <dt>{label}</dt>
                            <dd>{value}</dd>
                        </div>
                    ))}
                </dl>
            </section>

            <section id="home-category-showcase" className="m-section">
                <h2>{t(isKz ? 'categoryShowcase.kzTitle' : 'mobile.ourServices')}</h2>
                {tallGroups.map((g) => (
                    <LocalizedLink
                        key={g.key}
                        to={`/services/category/${g.key}`}
                        className="m-tall-card"
                    >
                        <img src={g.image} alt="" loading="lazy" />
                        <span>
                            <strong>{groupTitle(g)}</strong>
                            {t(`services.${g.key}.desc`)}
                            <em>
                                {t('services.viewLabel')} <ArrowRightOutlined />
                            </em>
                        </span>
                    </LocalizedLink>
                ))}
                {rowGroups.map((g) =>
                    isKz ? (
                        <LocalizedLink
                            key={g.key}
                            to={`/services/category/${g.key}`}
                            className="m-row"
                        >
                            <strong>{groupTitle(g)}</strong>
                            <ArrowRightOutlined />
                        </LocalizedLink>
                    ) : (
                        <LocalizedLink
                            key={g.key}
                            to={`/services/category/${g.key}`}
                            className="m-photo-row"
                        >
                            <img src={g.image} alt="" loading="lazy" />
                            <strong>{groupTitle(g)}</strong>
                            <ArrowRightOutlined />
                        </LocalizedLink>
                    )
                )}
            </section>

            {!isKz && (
                <>
                    <section className="m-section m-section--subtle">
                        <div className="m-section-head">
                            <h2>{t('products.title')}</h2>
                            <LocalizedLink to="/products">{t('mobile.viewAll')}</LocalizedLink>
                        </div>
                        <ul className="m-swipe">
                            {FEATURED_PRODUCTS.map((p) => (
                                <li key={p.id} className="m-product">
                                    <LocalizedLink to={`/products?p=${p.id}`}>
                                        <img src={p.images[0]} alt="" loading="lazy" />
                                        <h3>{p.name}</h3>
                                    </LocalizedLink>
                                    <LocalizedLink
                                        to="/contact"
                                        state={{ toForm: true, subject: p.name }}
                                        className="m-btn"
                                    >
                                        {t('mobile.quote')}
                                    </LocalizedLink>
                                </li>
                            ))}
                        </ul>
                    </section>

                    <section className="m-section">
                        <LocalizedLink to="/blackbox" className="m-blackbox">
                            <img src={imgBlackBox} alt="" loading="lazy" />
                            <span>
                                <strong>{t('blackbox.hero.title')}</strong>
                                {t('blackbox.hero.subtitle')}
                                <em>
                                    {t('services.viewLabel')} <ArrowRightOutlined />
                                </em>
                            </span>
                        </LocalizedLink>
                    </section>
                </>
            )}

            <section id="home-catalogs" className="m-section">
                <h2>{t('services.catalogs.title')}</h2>
                {catalogs.map(({ key, file }) => (
                    <a
                        key={key}
                        href={file}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="m-row"
                    >
                        <FilePdfOutlined />
                        <strong>{t(`services.catalogs.items.${key}.title`)}</strong>
                        <DownloadOutlined aria-label={t('services.catalogs.downloadLabel')} />
                    </a>
                ))}
            </section>

            <section id="home-gallery" className="m-section">
                <h2>{t('gallery.title')}</h2>
                <div className="m-gallery">
                    {galleryImages.slice(0, 5).map((src, i) => (
                        <button
                            key={src}
                            type="button"
                            aria-label={t('gallery.openLabel', { index: i + 1 })}
                            onClick={() => onOpenPhoto(i)}
                        >
                            <img src={src} alt="" loading="lazy" />
                        </button>
                    ))}
                </div>
                <button
                    type="button"
                    className="m-btn m-btn--outline"
                    onClick={() => onOpenPhoto(0)}
                >
                    {t('mobile.allPhotos', { count: galleryImages.length })}
                </button>
            </section>

            <section id="home-news" className="m-section">
                <h2>{t('news.title')}</h2>
                {news.length ? (
                    <ul className="m-news">
                        {news.map((item) => (
                            <li key={item.id}>
                                <a href={item.url} target="_blank" rel="noopener noreferrer">
                                    <small>
                                        {[item.date, item.source].filter(Boolean).join(' · ')}
                                    </small>
                                    {item.title}
                                </a>
                            </li>
                        ))}
                    </ul>
                ) : (
                    <p>{t(newsLoading ? 'news.loading' : 'news.error')}</p>
                )}
            </section>

            <section id="home-brands" className="m-section">
                <h2>{t('brands.title')}</h2>
                <div className="m-brands">
                    {brands.map(({ name, image }) => (
                        <img key={name} src={image} alt={name} loading="lazy" />
                    ))}
                </div>
            </section>

            {lightbox}
        </div>
    );
};

export default MobileHome;
