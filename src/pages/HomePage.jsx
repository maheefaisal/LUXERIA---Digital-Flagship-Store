import Hero from '../components/sections/Hero';
import FeaturedCollection from '../components/sections/FeaturedCollection';
import Story from '../components/sections/Story';

const HomePage = () => {
    return (
        <div className="home-page">
            <Hero />
            <FeaturedCollection />
            <Story />
        </div>
    );
};

export default HomePage;
