import { useLayoutEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { ArrowLeftOutlined, InfoCircleOutlined, SearchOutlined } from '@ant-design/icons';
import PageSEO from '../components/common/PageSEO';
import LocalizedLink from '../components/common/LocalizedLink';
import productsData from '../data/products.json';
import categoriesData from '../data/categories.json';
import { getCategoryIcon } from '../data/productCategoryVisuals';

const STEP = 12;
const CONCEPT_CATEGORY = 'subsea-lights-lasers';

/* "IŞIK", "ışık" and "isik" should all find the same products */
const fold = (text) =>
    text
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/ı/g, 'i');

const ProductImage = ({ product }) =>
    product.images?.[0] ? (
        <img src={product.images[0]} alt="" loading="lazy" />
    ) : (
        <span className="m-product-placeholder" aria-hidden="true">
            {getCategoryIcon(product.categoryId)}
        </span>
    );

const QuoteLink = ({ product, children }) => (
    <LocalizedLink to="/contact" state={{ toForm: true, subject: product.name }} className="m-btn">
        {children}
    </LocalizedLink>
);

/** Phone version of /products: search + filters + grid, and a full-page
 * product view kept in the URL (?p=id) so the phone's back button works. */
const MobileProducts = () => {
    const { t } = useTranslation();
    const navigate = useNavigate();
    const [params, setParams] = useSearchParams();
    const [category, setCategory] = useState('all');
    const [search, setSearch] = useState('');
    const [limit, setLimit] = useState(STEP);
    const listScroll = useRef(null);

    const active = productsData.find((p) => p.id === params.get('p'));
    const activeId = active?.id;

    useLayoutEffect(() => {
        if (activeId) window.scrollTo({ top: 0, behavior: 'instant' });
        else if (listScroll.current !== null) {
            window.scrollTo({ top: listScroll.current, behavior: 'instant' });
            listScroll.current = null;
        }
    }, [activeId]);

    const withProduct = (id) => (prev) => {
        const next = new URLSearchParams(prev);
        if (id) next.set('p', id);
        else next.delete('p');
        return next;
    };
    const open = (id) => {
        listScroll.current = window.scrollY;
        setParams(withProduct(id));
    };
    const close = () => {
        if (listScroll.current !== null) navigate(-1);
        else setParams(withProduct(null), { replace: true });
    };

    const categoryName = (id) => t(categoriesData.find((c) => c.id === id)?.nameKey, id);
    const description = (p) => t(`products.descriptions.${p.id}`, p.shortDescription);
    const conceptNote = (
        <p className="m-note">
            <InfoCircleOutlined /> <span>{t('products.conceptNote')}</span>
        </p>
    );
    const seo = (
        <PageSEO titleKey="nav.products" descriptionKey="products.subtitle" path="/products" />
    );

    if (active) {
        return (
            <div className="m-page m-product-detail">
                {seo}
                <button type="button" className="m-back" onClick={close}>
                    <ArrowLeftOutlined /> {t('mobile.backToProducts')}
                </button>
                <div className="m-product-photo">
                    <ProductImage product={active} />
                </div>
                <span className="m-eyebrow">{categoryName(active.categoryId)}</span>
                <h1>{active.name}</h1>
                <p>{description(active)}</p>
                <QuoteLink product={active}>{t('mobile.quote')}</QuoteLink>
                <h2>{t('products.specsTitle')}</h2>
                {active.categoryId === CONCEPT_CATEGORY && conceptNote}
                <table className="m-specs">
                    <tbody>
                        {Object.entries(active.specs || {}).map(([key, value]) => (
                            <tr key={key}>
                                <th scope="row">{key}</th>
                                <td>{value}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        );
    }

    const words = fold(search).split(/\s+/).filter(Boolean);
    const results = productsData.filter((p) => {
        if (category !== 'all' && p.categoryId !== category) return false;
        const haystack = fold(`${p.name} ${categoryName(p.categoryId)} ${description(p)}`);
        return words.every((word) => haystack.includes(word));
    });

    const filterBy = (id) => {
        setCategory(id);
        setLimit(STEP);
    };

    return (
        <div className="m-page">
            {seo}
            <h1>{t('nav.products')}</h1>
            <label className="m-search">
                <SearchOutlined />
                <input
                    type="search"
                    value={search}
                    placeholder={t('mobile.searchProducts')}
                    aria-label={t('mobile.searchProducts')}
                    onChange={(e) => {
                        setSearch(e.target.value);
                        setLimit(STEP);
                    }}
                />
            </label>
            <div className="m-chips" role="group" aria-label={t('products.filterTitle')}>
                {['all', ...categoriesData.map((c) => c.id)].map((id) => (
                    <button
                        key={id}
                        type="button"
                        aria-pressed={category === id}
                        onClick={() => filterBy(id)}
                    >
                        {id === 'all' ? t('products.categories.all') : categoryName(id)}
                    </button>
                ))}
            </div>
            {category === CONCEPT_CATEGORY && conceptNote}
            <div aria-live="polite">
                {!results.length && <p className="m-empty">{t('mobile.noResults')}</p>}
            </div>
            <ul className="m-product-grid">
                {results.slice(0, limit).map((p) => (
                    <li key={p.id} className="m-product">
                        <button type="button" onClick={() => open(p.id)}>
                            <ProductImage product={p} />
                            <h2>{p.name}</h2>
                        </button>
                        <QuoteLink product={p}>{t('mobile.quote')}</QuoteLink>
                    </li>
                ))}
            </ul>
            {results.length > limit && (
                <button
                    type="button"
                    className="m-btn m-btn--outline"
                    onClick={() => setLimit((n) => n + STEP)}
                >
                    {t('mobile.showMore', { count: results.length - limit })}
                </button>
            )}
        </div>
    );
};

export default MobileProducts;
