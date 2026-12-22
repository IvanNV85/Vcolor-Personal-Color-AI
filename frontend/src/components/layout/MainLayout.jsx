export function MainLayout({ children, mainClassName = '' }) {
  return <div className={`w-full pt-20 ${mainClassName}`}>{children}</div>;
}
