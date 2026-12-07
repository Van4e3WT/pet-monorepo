import { createBrowserRouter } from 'react-router';
import { RouterProvider } from 'react-router/dom';

import '@packages/ui/styles/base.scss';

import { routesConfig } from '~/pages/routes';

export default function App() {
  return <RouterProvider router={createBrowserRouter(routesConfig)} />;
}
