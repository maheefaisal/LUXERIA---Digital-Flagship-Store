import clsx from 'clsx';
import './Input.css';

const Input = ({ label, type = 'text', placeholder, className, ...props }) => {
    return (
        <div className={clsx('input-group', className)}>
            {label && <label className="input-label">{label}</label>}
            <input
                type={type}
                className="luxury-input"
                placeholder={placeholder}
                {...props}
            />
            <span className="input-highlight"></span>
        </div>
    );
};

export default Input;
