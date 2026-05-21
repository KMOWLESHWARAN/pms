import { Route, Routes } from 'react-router-dom';
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';
import Dashboard from "./pages/dashboard/Dashboard";
import ProtectedRoutes from './components/ProtectedRoutes';
import ProductList from './pages/products/ProductList';
import AdminLayout from './layouts.jsx/AdminLayout';
import CategoryPage from './pages/categories/CategoryPage';
import Pricing from './pages/pricing/Pricing';
import Inventory from './pages/inventory/Inventory';
import Orders from './pages/orders/Orders';
import Reports from './pages/reports/Reports';
import Customers from './pages/customers/Customers';
import Roles from './pages/roles/Roles';
import Settings from './pages/settings/Settings';
import { Toaster } from 'react-hot-toast';

function App() {
  return (
    <>
      <Toaster position='top-right'/>
      <Routes>
        {/* Authentication */}
        <Route path='/' element={<Login />} />
        <Route path='/register' element={<Register />} />

        {/* Dashboard Modules */}
        <Route path='/dashboard' element={<AdminLayout><ProtectedRoutes><Dashboard /></ProtectedRoutes></AdminLayout>} />
        <Route path='/products' element={<AdminLayout><ProtectedRoutes><ProductList /></ProtectedRoutes></AdminLayout>} />
        <Route path="/categories" element={<AdminLayout><ProtectedRoutes><CategoryPage /></ProtectedRoutes></AdminLayout>} />
        <Route path="/pricing" element={<AdminLayout><ProtectedRoutes><Pricing /></ProtectedRoutes></AdminLayout>} />
        <Route path="/inventory" element={<AdminLayout><ProtectedRoutes><Inventory /></ProtectedRoutes></AdminLayout>} />
        <Route path="/orders" element={<AdminLayout><ProtectedRoutes><Orders /></ProtectedRoutes></AdminLayout>} />
        <Route path="/reports" element={<AdminLayout><ProtectedRoutes><Reports /></ProtectedRoutes></AdminLayout>} />
        <Route path="/customers" element={<AdminLayout><ProtectedRoutes><Customers /></ProtectedRoutes></AdminLayout>} />
        <Route path="/roles" element={<AdminLayout><ProtectedRoutes><Roles /></ProtectedRoutes></AdminLayout>} />
        <Route path="/settings" element={<AdminLayout><ProtectedRoutes><Settings /></ProtectedRoutes></AdminLayout>} />
      </Routes>
    </>
  )
}

export default App