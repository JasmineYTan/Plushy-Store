import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import 'bootstrap/dist/css/bootstrap.css'
import './index.css';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';

import Login from './components/Login.tsx';
import Signup from './components/Signup.tsx';
import UserDashboard from './components/User-Dashboard.tsx';
import AdminDashboard from './components/Admin-Dashboard.tsx';

/* Routing setup */
const router = createBrowserRouter([ 
  { path: "/Login", element: <Login /> },
  { path: "/signup", element: <Signup /> },
  { path: "/user/dashboard/*", element: <UserDashboard /> },
  { path: "/admin/dashboard", element: <AdminDashboard /> }
]);

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
