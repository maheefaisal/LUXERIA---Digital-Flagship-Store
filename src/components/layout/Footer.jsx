import { Instagram, Twitter, Facebook, ArrowRight } from 'lucide-react';
import Button from '../common/Button';
import Input from '../common/Input';
import './Footer.css';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="footer-content">
                <div className="footer-top">
                    <div className="footer-brand">
                        <h2 className="footer-logo">LUXERIA</h2>
                        <p className="footer-tagline">Exclusivity. Sophistication. Timeless.</p>
                    </div>
                    <div className="footer-newsletter">
                        <h4>Join The Inner Circle</h4>
                        <p>Unlock early access to limited collections and private events.</p>
                        <div className="newsletter-form">
                            <Input placeholder="Enter your email address" className="newsletter-input" />
                            <Button variant="outline" className="newsletter-btn">
                                Subscribe
                            </Button>
                        </div>
                    </div>
                </div>

                <div className="footer-divider"></div>

                <div className="footer-links-grid">
                    <div className="footer-column">
                        <h5>Shop</h5>
                        <ul>
                            <li><a href="#">New Arrivals</a></li>
                            <li><a href="#">Best Sellers</a></li>
                            <li><a href="#">Men's Collection</a></li>
                            <li><a href="#">Women's Collection</a></li>
                        </ul>
                    </div>
                    <div className="footer-column">
                        <h5>Service</h5>
                        <ul>
                            <li><a href="#">Concierge</a></li>
                            <li><a href="#">Shipping & Returns</a></li>
                            <li><a href="#">Order Tracking</a></li>
                            <li><a href="#">Size Guide</a></li>
                        </ul>
                    </div>
                    <div className="footer-column">
                        <h5>Legal</h5>
                        <ul>
                            <li><a href="#">Privacy Policy</a></li>
                            <li><a href="#">Terms of Service</a></li>
                            <li><a href="#">Accessibility</a></li>
                        </ul>
                    </div>
                    <div className="footer-column">
                        <h5>Connect</h5>
                        <div className="social-links">
                            <a href="#" aria-label="Instagram"><Instagram color="white" /></a>
                            <a href="#" aria-label="Twitter"><Twitter color="white" /></a>
                            <a href="#" aria-label="Facebook"><Facebook color="white" /></a>
                        </div>
                    </div>
                </div>

                <div className="footer-bottom">
                    <p>&copy; {new Date().getFullYear()} Luxeria Paris. All Rights Reserved.</p>
                    <div className="payment-methods">
                        <span>VISA</span>
                        <span>MASTERCARD</span>
                        <span>AMEX</span>
                        <span>STRIPE</span>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
