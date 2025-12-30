import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Search, ShoppingBag, User, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import clsx from 'clsx';
import './Navbar.css';

const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'Collections', path: '/collections' },
        { name: 'Men', path: '/collections/men' },
        { name: 'Women', path: '/collections/women' },
        { name: 'Heritage', path: '/heritage' },
        { name: 'Journal', path: '/journal' },
    ];

    return (
        <>
            <motion.nav
                className={clsx('navbar', { 'navbar-scrolled': isScrolled })}
                initial={{ y: -100 }}
                animate={{ y: 0 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            >
                <div className="navbar-container">
                    <div className="navbar-left">
                        <button className="mobile-menu-btn" onClick={() => setIsMobileMenuOpen(true)}>
                            <Menu color="white" />
                        </button>
                        <div className="desktop-links">
                            {navLinks.map((link) => (
                                <Link key={link.name} to={link.path} className="nav-link">
                                    {link.name}
                                </Link>
                            ))}
                        </div>
                    </div>

                    <div className="navbar-center">
                        <Link to="/" className="brand-logo">LUXERIA</Link>
                    </div>

                    <div className="navbar-right">
                        <button className="icon-btn" aria-label="Search">
                            <Search color="white" size={20} />
                        </button>
                        <button className="icon-btn" aria-label="Account">
                            <User color="white" size={20} />
                        </button>
                        <button className="icon-btn" aria-label="Cart">
                            <ShoppingBag color="white" size={20} />
                            <span className="cart-badge">0</span>
                        </button>
                    </div>
                </div>
            </motion.nav>

            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div
                        className="mobile-menu-overlay"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                    >
                        <div className="mobile-menu-content">
                            <button className="close-menu-btn" onClick={() => setIsMobileMenuOpen(false)}>
                                <X color="white" size={32} />
                            </button>
                            <nav className="mobile-nav-links">
                                {navLinks.map((link, index) => (
                                    <motion.div
                                        key={link.name}
                                        initial={{ y: 50, opacity: 0 }}
                                        animate={{ y: 0, opacity: 1 }}
                                        transition={{ delay: index * 0.1 }}
                                    >
                                        <Link
                                            to={link.path}
                                            className="mobile-nav-link"
                                            onClick={() => setIsMobileMenuOpen(false)}
                                        >
                                            {link.name}
                                        </Link>
                                    </motion.div>
                                ))}
                            </nav>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
};

export default Navbar;
