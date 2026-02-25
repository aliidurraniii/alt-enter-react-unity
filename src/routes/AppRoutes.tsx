import { Suspense } from 'react';

import { createBrowserRouter, Navigate, RouterProvider } from '@libs/router';

import {
  Analytics,
  CustomerAnalytics,
  CustomerDetail,
  DashboardLayout,
  GameDetail,
  GamePage,
  GamePlay,
  Games,
  Login,
  ProtectedRoute,
  Signup,
  Users,
} from '../features';

export const AppRoutes = () => {
  const router = createBrowserRouter([
    { path: '/login', element: <Login /> },
    { path: '/signup', element: <Signup /> },
    {
      path: '/dashboard',
      element: (
        <ProtectedRoute>
          <DashboardLayout />
        </ProtectedRoute>
      ),
      children: [
        { index: true, element: <Analytics /> },
        { path: 'users', element: <Users /> },
        { path: 'games', element: <Games /> },
        { path: 'games/:gameId', element: <GameDetail /> },
        { path: 'customers', element: <CustomerAnalytics /> },
        { path: 'customers/:customerId', element: <CustomerDetail /> },
      ],
    },
    {
      path: '/game',
      children: [
        { index: true, element: <GamePage /> },
        { path: ':gameId', element: <GameDetail /> },
      ],
    },
    { path: '/play/:gameId', element: <GamePlay /> },
    { path: '/', element: <Navigate to="/dashboard" replace /> },
    { path: '*', element: <Navigate to="/dashboard" replace /> },
  ]);

  return (
    <Suspense fallback={<div>Loading...</div>}>
      <RouterProvider router={router} />
    </Suspense>
  );
};
