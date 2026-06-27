import { Routes, Route, Navigate } from 'react-router-dom'
import AdminLayout from '../pages/admin-dashboard/components/Layout/AdminLayout'

// Pages
import Dashboard from '../pages/admin-dashboard/pages/Dashboard'
import Analytics from '../pages/admin-dashboard/pages/Analytics'
import Orders from '../pages/admin-dashboard/pages/Orders'
import Products from '../pages/admin-dashboard/pages/Products'
import Categories from '../pages/admin-dashboard/pages/Categories'
import Customers from '../pages/admin-dashboard/pages/Customers'
import Reviews from '../pages/admin-dashboard/pages/Reviews'
import Inventory from '../pages/admin-dashboard/pages/Inventory'
import Promotions from '../pages/admin-dashboard/pages/Promotions'
import Coupons from '../pages/admin-dashboard/pages/Coupons'
import Refunds from '../pages/admin-dashboard/pages/Refunds'
import Returns from '../pages/admin-dashboard/pages/Returns'
import Support from '../pages/admin-dashboard/pages/Support'
import Chat from '../pages/admin-dashboard/pages/Chat'
import Calendar from '../pages/admin-dashboard/pages/Calendar'
import Tasks from '../pages/admin-dashboard/pages/Tasks'
import Reports from '../pages/admin-dashboard/pages/Reports'
import Profile from '../pages/admin-dashboard/pages/Profile'

const AdminRoutes = () => {
  return (
    <Routes>
      <Route element={<AdminLayout />}>
        <Route path="/admin" element={<Navigate to="/admin/dashboard" replace />} />
        <Route path="/admin/dashboard" element={<Dashboard />} />
        <Route path="/admin/analytics" element={<Analytics />} />
        <Route path="/admin/orders" element={<Orders />} />
        <Route path="/admin/products" element={<Products />} />
        <Route path="/admin/categories" element={<Categories />} />
        <Route path="/admin/customers" element={<Customers />} />
        <Route path="/admin/reviews" element={<Reviews />} />
        <Route path="/admin/inventory" element={<Inventory />} />
        <Route path="/admin/promotions" element={<Promotions />} />
        <Route path="/admin/coupons" element={<Coupons />} />
        <Route path="/admin/refunds" element={<Refunds />} />
        <Route path="/admin/returns" element={<Returns />} />
        <Route path="/admin/support" element={<Support />} />
        <Route path="/admin/chat" element={<Chat />} />
        <Route path="/admin/calendar" element={<Calendar />} />
        <Route path="/admin/tasks" element={<Tasks />} />
        <Route path="/admin/reports" element={<Reports />} />
        <Route path="/admin/profile" element={<Profile />} />
      </Route>
    </Routes>
  )
}

export default AdminRoutes