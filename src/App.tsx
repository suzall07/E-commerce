import { useEffect } from 'react';
import AppRouter from './routes/AppRouter';
import { useAuthStore } from './store/AuthStore';
import ErrorBoundary from './components/ErrorBoundary';
import Navbar from './components/Navbar'; // Make sure this line exists

function App() {
  const initializeAuth = useAuthStore(state => state.initializeAuth);

  useEffect(() => {
    initializeAuth();
  }, [initializeAuth]);

  return (
    <ErrorBoundary>
      <Navbar /> {/* Make sure this line exists */}
      <AppRouter />
    </ErrorBoundary>
  );
}

export default App;