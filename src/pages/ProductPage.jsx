import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, Truck, ShieldCheck, ArrowRight } from 'lucide-react';
import Button from '../components/common/Button';
import ARViewer from '../components/sections/ARViewer';
import './ProductPage.css';

const ProductPage = () => {
    const [isAROpen, setIsAROpen] = useState(false);
    const [selectedColor, setSelectedColor] = useState('gold');

    const product = {
        name: "The Aviator Elite",
        price: "$450.00",
        description: "A timeless icon reinvented for the modern visionary. Featuring 24k gold-plated frames and hand-polished Italian acetate tips. The gradient lenses offer superior UV protection while enhancing visual clarity.",
        colors: [
            { id: 'gold', name: 'Gold / Green', value: '#D4AF37' },
            { id: 'silver', name: 'Silver / Grey', value: '#C0C0C0' },
            { id: 'black', name: 'Matte Black', value: '#1a1a1a' }
        ],
        features: [
            "24k Gold Plated Stainless Steel",
            "Zeiss Polarized Lenses",
            "Handcrafted in Italy",
            "Lifetime Warranty"
        ]
    };

    return (
        <div className="product-page">
            <div className="product-layout">
                <div className="product-gallery">
                    <img src="https://images.unsplash.com/photo-1572635196237-14b3f281503f?q=80&w=2080&auto=format&fit=crop" alt="Front View" />
                    <img src="https://images.unsplash.com/photo-1511499767150-a48a237f0083?q=80&w=2080&auto=format&fit=crop" alt="Side View" />
                    <img src="https://images.unsplash.com/photo-1625591348639-65fa7cf81524?q=80&w=2080&auto=format&fit=crop" alt="Detail View" />
                </div>

                <div className="product-details">
                    <div className="product-info-sticky">
                        <span className="detail-category">Signature Series</span>
                        <h1 className="detail-title">{product.name}</h1>
                        <div className="detail-price-row">
                            <span className="detail-price">{product.price}</span>
                            <div className="detail-rating">
                                {[1, 2, 3, 4, 5].map(i => <Star key={i} size={16} fill="var(--color-gold-primary)" color="var(--color-gold-primary)" />)}
                                <span>(128 Reviews)</span>
                            </div>
                        </div>

                        <p className="detail-description">{product.description}</p>

                        <div className="detail-options">
                            <span className="option-label">Color: {product.colors.find(c => c.id === selectedColor).name}</span>
                            <div className="color-selector">
                                {product.colors.map(color => (
                                    <button
                                        key={color.id}
                                        className={`color-btn ${selectedColor === color.id ? 'active' : ''}`}
                                        style={{ backgroundColor: color.value }}
                                        onClick={() => setSelectedColor(color.id)}
                                        aria-label={color.name}
                                    />
                                ))}
                            </div>
                        </div>

                        <div className="detail-actions">
                            <Button variant="primary" className="add-cart-btn">Add to Cart</Button>
                            <Button variant="outline" className="ar-btn" onClick={() => setIsAROpen(true)}>
                                Virtual Try-On
                            </Button>
                        </div>

                        <div className="detail-features">
                            {product.features.map((feature, idx) => (
                                <div key={idx} className="feature-item">
                                    <ShieldCheck size={18} color="var(--color-gold-primary)" />
                                    <span>{feature}</span>
                                </div>
                            ))}
                        </div>

                        <div className="shipping-info">
                            <Truck size={18} />
                            <span>Free Express Shipping & Returns</span>
                        </div>
                    </div>
                </div>
            </div>

            <AnimatePresence>
                {isAROpen && <ARViewer onClose={() => setIsAROpen(false)} />}
            </AnimatePresence>
        </div>
    );
};

export default ProductPage;
