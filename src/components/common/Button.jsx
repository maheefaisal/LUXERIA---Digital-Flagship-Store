import { motion } from 'framer-motion';
import clsx from 'clsx';
import './Button.css';

const Button = ({ children, variant = 'primary', onClick, className, ...props }) => {
    return (
        <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className={clsx('luxury-btn', `btn-${variant}`, className)}
            onClick={onClick}
            {...props}
        >
            <span className="btn-content">{children}</span>
        </motion.button>
    );
};

export default Button;
