import React from 'react';
import { Layout } from 'antd';
import AppHeader from './AppHeader';
import AppFooter from './AppFooter';
import WhatsAppButton from '../common/WhatsAppButton';
import CookieConsent from '../common/CookieConsent';
import { useIsMobile } from '../../hooks/useIsMobile';
import MobileHeader from '../../mobile/MobileHeader';
import MobileFooter from '../../mobile/MobileFooter';
import MobileBar from '../../mobile/MobileBar';
import '../../mobile/mobile.css';

const { Content } = Layout;

/**
 * MainLayout wraps all pages with the sticky header and footer.
 * Uses Ant Design's Layout component for structured page layout.
 * Phones (<768px) get their own shell and the .m-app styles (src/mobile).
 */
const MainLayout = ({ children }) => {
    const isMobile = useIsMobile();

    return (
        <Layout
            className={isMobile ? 'm-app' : undefined}
            style={{ minHeight: '100vh', background: 'var(--color-bg)' }}
        >
            {isMobile ? <MobileHeader /> : <AppHeader />}
            <Content style={{ marginTop: 0 }}>
                <div className="page-enter">{children}</div>
            </Content>
            {isMobile ? <MobileFooter /> : <AppFooter />}
            {isMobile ? <MobileBar /> : <WhatsAppButton />}
            <CookieConsent />
        </Layout>
    );
};

export default MainLayout;
