import { useTranslation } from 'react-i18next';
import { WhatsAppOutlined } from '@ant-design/icons';
import { useLocalizedNavigate } from '../hooks/useLocalizedNavigate';
import { whatsappHref } from '../data/contactInfo';

/** Fixed bottom bar: quote request + WhatsApp, on every page. */
const MobileBar = () => {
    const { t } = useTranslation();
    const navigate = useLocalizedNavigate();

    const goToQuote = () => {
        // Service pages and the contact page already carry a form of their own
        const form = document.querySelector('#svcd-quote, .contact-form-panel');
        if (form) form.scrollIntoView({ behavior: 'smooth' });
        else navigate('/contact', { state: { toForm: true } });
    };

    return (
        <div className="m-bar">
            <button type="button" className="m-btn" onClick={goToQuote}>
                {t('mobile.quote')}
            </button>
            <a
                className="m-btn m-btn--teal"
                href={whatsappHref(t('whatsapp.message'))}
                target="_blank"
                rel="noopener noreferrer"
            >
                <WhatsAppOutlined /> WhatsApp
            </a>
        </div>
    );
};

export default MobileBar;
