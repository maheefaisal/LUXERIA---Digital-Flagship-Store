import clsx from 'clsx';
import './Typography.css';

const Typography = ({
    variant = 'body',
    component,
    children,
    className,
    color = 'inherit',
    ...props
}) => {
    const Component = component ||
        (variant === 'h1' ? 'h1' :
            variant === 'h2' ? 'h2' :
                variant === 'h3' ? 'h3' :
                    variant === 'h4' ? 'h4' :
                        variant === 'caption' ? 'span' : 'p');

    return (
        <Component
            className={clsx('typography', `type-${variant}`, className)}
            style={{ color: color === 'gold' ? 'var(--color-gold-primary)' : color }}
            {...props}
        >
            {children}
        </Component>
    );
};

export default Typography;
