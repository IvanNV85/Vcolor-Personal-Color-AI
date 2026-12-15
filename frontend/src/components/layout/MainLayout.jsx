import { Header } from './Header';
import { Footer } from './Footer';

export function MainLayout({ children, mainClassName = '' }) {
  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface">
      <Header />
      <main className={`w-full flex-1 pt-20 bg-surface overflow-x-hidden ${mainClassName}`}>
        {children}
      </main>
      <Footer />
    </div>
  );
}
