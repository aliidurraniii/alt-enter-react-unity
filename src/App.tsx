import { ErrorBoundary } from 'react-error-boundary';

import { AuthProvider } from './features/auth';
import { AppRoutes } from './routes';

function App() {
  return (
    <ErrorBoundary FallbackComponent={() => <div>Something went wrong</div>}>
      <AuthProvider>
        <AppRoutes />
      </AuthProvider>
    </ErrorBoundary>
  );
}

export default App;
