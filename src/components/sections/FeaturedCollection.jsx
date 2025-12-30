import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import Button from '../common/Button';
import './FeaturedCollection.css';

const products = [
    {
        id: 1,
        name: "The Aviator Elite",
        price: "$450.00",
        image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?q=80&w=2080&auto=format&fit=crop",
        category: "Signature Series"
    },
    {
        id: 2,
        name: "Midnight Wayfarer",
        price: "$380.00",
        image: "https://images.unsplash.com/photo-1625591348639-65fa7cf81524?q=80&w=2080&auto=format&fit=crop",
        category: "Urban Collection"
    },
    {
        id: 3,
        name: "Gold Rim Classic",
        price: "$520.00",
        image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?q=80&w=2080&auto=format&fit=crop",
        category: "Limited Edition"
    }
];

const ProductCard = ({ product, index }) => (
    <motion.div
        className="product-card"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: index * 0.2 }}
    >
        <Link to={`/product/${product.id}`} style={{ textDecoration: 'none' }}>
            <div className="product-image-wrapper">
                <img src={product.image} alt={product.name} className="product-image" />
                <div className="product-overlay">
                    <Button variant="primary" className="quick-view-btn">Quick View</Button>
                </div>
            </div>
            <div className="product-info">
                <span className="product-category">{product.category}</span>
                <h3 className="product-name">{product.name}</h3>
                <span className="product-price">{product.price}</span>
            </div>
        </Link>
    </motion.div>
);

const FeaturedCollection = () => {
    return (
        <section className="featured-section">
            <div className="featured-header">
                <motion.h2
                    className="section-title"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                >
                    Curated Excellence
                </motion.h2>
                <Button variant="text" className="view-all-btn">
                    View All Collections <ArrowRight size={16} style={{ marginLeft: '0.5rem' }} />
                </Button>
            </div>

            <div className="products-grid">
                {products.map((product, index) => (
                    <ProductCard key={product.id} product={product} index={index} />
                ))}
            </div>
        </section>
    );
};

export default FeaturedCollection;
