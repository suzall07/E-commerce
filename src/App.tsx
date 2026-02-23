import { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import AppRouter from './routes/AppRouter';
import { useAuthStore } from './store/AuthStore';
import ErrorBoundary from './components/ErrorBoundary';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';

function App() {
  const initializeAuth = useAuthStore(state => state.initializeAuth);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    initializeAuth();
  }, [initializeAuth]);

  // Only show sidebar on the products page
  const showSidebar = location.pathname === '/products';

  // Close sidebar when navigating or when it's not needed
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setIsSidebarOpen(false);
  }, [location.pathname]);

  return (
    <ErrorBoundary>
      <div className="min-h-screen bg-surface-gray flex flex-col">
        <Navbar 
          onMenuClick={showSidebar ? () => setIsSidebarOpen(true) : undefined} 
        />
        
        <div className={`flex flex-1 w-full ${showSidebar ? 'max-w-7xl mx-auto' : ''}`}>
          {showSidebar && (
            <Sidebar 
              isOpen={isSidebarOpen} 
              onClose={() => setIsSidebarOpen(false)} 
            />
          )}
          
          <main className="flex-1 w-full overflow-x-hidden">
            <AppRouter />
          </main>
        </div>
      </div>
    </ErrorBoundary>
  );
}

export default App;