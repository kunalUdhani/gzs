import { memo } from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';

/**
 * PublicLayout
 * Shared layer for public pages. Renders Navbar, content, and Footer.
 */
const PublicLayout = memo(({
    navAccent = 'yellow',
    navLogoVariant,
    navLoginVariant,
    navIsDark = false,
    footerAccent = 'yellow',
    footerVariant = 'light',
    children,
}) => (
    <>
        <Navbar
            accent={navAccent}
            logoVariant={navLogoVariant ?? navAccent}
            loginVariant={navLoginVariant ?? navAccent}
            isDark={navIsDark}
        />
        <main>{children ?? <Outlet />}</main>
        <Footer accent={footerAccent} variant={footerVariant} />
    </>
));

export default PublicLayout;
