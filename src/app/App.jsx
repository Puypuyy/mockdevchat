import AppProviders from './AppProviders';
import AppRouter from './router';

/**
 * Root application component.
 * Wraps all providers and mounts the router.
 */
export default function App() {
  return (
    <AppProviders>
      <AppRouter />
    </AppProviders>
  );
}
