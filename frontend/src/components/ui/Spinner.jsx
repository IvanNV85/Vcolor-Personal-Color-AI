export function Spinner({ size = 'md', className = '' }) {
  const sizes = {
    sm: 'w-4 h-4 border-2',
    md: 'w-6 h-6 border-2',
    lg: 'w-10 h-10 border-[3px]',
  };
  return (
    <span
      className={`inline-block rounded-full border-primary/30 border-t-primary animate-spin ${sizes[size] || sizes.md} ${className}`}
      role="status"
      aria-label="Đang tải"
    />
  );
}
