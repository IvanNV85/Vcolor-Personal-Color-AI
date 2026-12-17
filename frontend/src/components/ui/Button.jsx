import { motion } from 'framer-motion';

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  type = 'button',
  ...props
}) {
  const base =
    'inline-flex items-center justify-center gap-2 rounded-full font-label-md transition-colors duration-200 disabled:opacity-50 disabled:pointer-events-none';

  const variants = {
    primary: 'bg-primary text-on-primary shadow-sm hover:bg-primary/90',
    'primary-container':
      'bg-primary-container text-on-primary-container hover:bg-primary hover:text-on-primary shadow-xs',
    secondary:
      'bg-surface-container-low text-on-surface border border-outline-variant/40 hover:bg-surface-container',
    outline:
      'border border-outline-variant/50 text-on-surface bg-transparent hover:bg-surface-container-low',
    ghost: 'text-on-surface-variant hover:bg-surface-container hover:text-on-surface',
  };

  const sizes = {
    sm: 'px-4 py-1.5 text-[12px]',
    md: 'px-6 py-2.5 text-[12px] tracking-wider uppercase',
    lg: 'px-7 py-3.5 text-[13px] tracking-wider uppercase',
  };

  return (
    <motion.button
      type={type}
      whileHover={{ y: -1 }}
      whileTap={{ scale: 0.97 }}
      transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
      className={`${base} ${variants[variant] || variants.primary} ${sizes[size] || sizes.md} ${className}`}
      {...props}
    >
      {children}
    </motion.button>
  );
}
