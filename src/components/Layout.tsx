import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import { lazy, Suspense } from 'react';
import Preloader from './Preloader';

// Extras that aren't needed for the first paint load after it.
const ChatBot = lazy(() => import('./ChatBot'));
const CursorGlow = lazy(() => import('./CursorGlow'));

function Layout() {
  return (
    <div className="min-h-screen flex flex-col bg-neutral-50">
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
      <Suspense fallback={null}>
        <CursorGlow />
        <ChatBot />
      </Suspense>
      <Preloader />
    </div>
  );
}

export default Layout;
