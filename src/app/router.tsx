import { createBrowserRouter } from 'react-router-dom';
import { InventoryPage } from '@/pages/InventoryPage';

export const router = createBrowserRouter(
  [
    {
      path: '/',
      element: <InventoryPage />,
    },
    {
      path: '*',
      element: <div style={{ padding: 24 }}>Page not found</div>,
    },
  ],
  {
    basename: '/inventory-tracker',
  }
);
