import { motion } from 'framer-motion';
import Button from '../common/Button';
import './Story.css';

const Story = () => {
    return (
        <section className="story-section">
            <div className="story-container">
                <motion.div
                    className="story-image-wrapper"
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                >
                    <img
                        src="https://images.unsplash.com/photo-1548171915-e79a380a2a4b?q=80&w=1968&auto=format&fit=crop"
                        alt="Artisan Craftsmanship"
                        className="story-image"
                    />
                </motion.div>

                <motion.div
                    className="story-content"
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                >
                    <span className="story-label">Heritage</span>
                    <h2 className="story-title">The Art of Vision</h2>
                    <p className="story-text">
                        Every pair of Luxeria sunglasses is a testament to centuries-old Italian craftsmanship
                        blended with avant-garde innovation. From the initial sketch to the final polish,
                        our artisans dedicate over 100 hours to perfect a single frame.
                    </p>
                    <p className="story-text">
                        We believe that true luxury lies in the details—the weight of the acetate, the
                        precision of the hinge, and the clarity of the lens.
                    </p>
                    <Button variant="outline" className="story-btn">Discover Our Story</Button>
                </motion.div>
            </div>
        </section>
    );
};

export default Story;
