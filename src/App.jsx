// import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
// import { Provider } from 'react-redux'
// import { store } from './store/store'
// import { ToastContainer } from 'react-toastify'
// import 'react-toastify/dist/ReactToastify.css'

// // Layout
// import MainLayout from './components/admin/Layout/MainLayout'

// // Admin Pages
// import Dashboard from './pages/admin/Dashboard'
// import Analytics from './pages/admin/Analytics'
// import Orders from './pages/admin/Orders'
// import Products from './pages/admin/Products'
// import Categories from './pages/admin/Categories'
// import Customers from './pages/admin/Customers'
// import Shopkeepers from './pages/admin/Shopkeepers'
// import DeliveryBoys from './pages/admin/DeliveryBoys'
// import Managers from './pages/admin/Managers'
// import SupportStaff from './pages/admin/SupportStaff'
// import Finance from './pages/admin/Finance'
// import Coupons from './pages/admin/Coupons'
// import Reviews from './pages/admin/Reviews'
// import Notifications from './pages/admin/Notifications'
// import WebsiteSettings from './pages/admin/WebsiteSettings'
// import CMS from './pages/admin/CMS'
// import StaffManagement from './pages/admin/StaffManagement'
// import Profile from './pages/admin/Profile'
// import Reports from './pages/admin/Reports'
// import ActivityLogs from './pages/admin/ActivityLogs'
// import Security from './pages/admin/Security'

// // Home Page
// import Home from './pages/Home/Home'

// // Auth Pages
// import Login from './components/Login'
// import Signup from './components/Signup'

// // Protected Route
// import ProtectedRoute from './components/auth/ProtectedRoute'

// function App() {
//   return (
//     <Provider store={store}>
//       <Router>
//         <ToastContainer 
//           position="top-right"
//           autoClose={3000}
//           hideProgressBar={false}
//           newestOnTop
//           closeOnClick
//           rtl={false}
//           pauseOnFocusLoss
//           draggable
//           pauseOnHover
//           theme="colored"
//         />
//         <Routes>
//           {/* Home Page - Accessible without login */}
//           <Route path="/" element={<Home />} />
          
//           {/* Auth Routes */}
//           <Route path="/login" element={<Login />} />
//           <Route path="/signup" element={<Signup />} />
          
//           {/* Admin Routes - Accessible without login (Demo Mode) */}
//           <Route element={<ProtectedRoute requireAuth={false} />}>
//             <Route element={<MainLayout />}>
//               <Route path="/admin" element={<Navigate to="/admin/dashboard" replace />} />
//               <Route path="/admin/dashboard" element={<Dashboard />} />
//               <Route path="/admin/analytics" element={<Analytics />} />
//               <Route path="/admin/orders" element={<Orders />} />
//               <Route path="/admin/products" element={<Products />} />
//               <Route path="/admin/categories" element={<Categories />} />
//               <Route path="/admin/customers" element={<Customers />} />
//               <Route path="/admin/shopkeepers" element={<Shopkeepers />} />
//               <Route path="/admin/delivery-boys" element={<DeliveryBoys />} />
//               <Route path="/admin/managers" element={<Managers />} />
//               <Route path="/admin/support-staff" element={<SupportStaff />} />
//               <Route path="/admin/finance" element={<Finance />} />
//               <Route path="/admin/coupons" element={<Coupons />} />
//               <Route path="/admin/reviews" element={<Reviews />} />
//               <Route path="/admin/notifications" element={<Notifications />} />
//               <Route path="/admin/website-settings" element={<WebsiteSettings />} />
//               <Route path="/admin/cms" element={<CMS />} />
//               <Route path="/admin/staff" element={<StaffManagement />} />
//               <Route path="/admin/reports" element={<Reports />} />
//               <Route path="/admin/profile" element={<Profile />} />
//               <Route path="/admin/activity-logs" element={<ActivityLogs />} />
//               <Route path="/admin/security" element={<Security />} />
//             </Route>
//           </Route>
          
//           {/* Fallback - Redirect to Home */}
//           <Route path="*" element={<Navigate to="/" replace />} />
//         </Routes>
//       </Router>
//     </Provider>
//   )
// }

// export default App
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { Provider } from 'react-redux'
import { store } from './store/store'
import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'

// Super Admin Layout
import MainLayout from './components/admin/Layout/MainLayout'

// Super Admin Pages
import Dashboard from './pages/admin/Dashboard'
import Analytics from './pages/admin/Analytics'
import Orders from './pages/admin/Orders'
import Products from './pages/admin/Products'
import Categories from './pages/admin/Categories'
import Customers from './pages/admin/Customers'
import Shopkeepers from './pages/admin/Shopkeepers'
import DeliveryBoys from './pages/admin/DeliveryBoys'
import Managers from './pages/admin/Managers'
import SupportStaff from './pages/admin/SupportStaff'
import Finance from './pages/admin/Finance'
import Coupons from './pages/admin/Coupons'
import Reviews from './pages/admin/Reviews'
import Notifications from './pages/admin/Notifications'
import WebsiteSettings from './pages/admin/WebsiteSettings'
import CMS from './pages/admin/CMS'
import StaffManagement from './pages/admin/StaffManagement'
import Profile from './pages/admin/Profile'
import Reports from './pages/admin/Reports'
import ActivityLogs from './pages/admin/ActivityLogs'
import Security from './pages/admin/Security'

// Admin Dashboard Pages
import AdminDashboard from './pages/admin-dashboard/pages/Dashboard'
import AdminAnalytics from './pages/admin-dashboard/pages/Analytics'
import AdminOrders from './pages/admin-dashboard/pages/Orders'
import AdminProducts from './pages/admin-dashboard/pages/Products'
import AdminCategories from './pages/admin-dashboard/pages/Categories'
import AdminCustomers from './pages/admin-dashboard/pages/Customers'
import AdminReviews from './pages/admin-dashboard/pages/Reviews'
import AdminInventory from './pages/admin-dashboard/pages/Inventory'
import AdminPromotions from './pages/admin-dashboard/pages/Promotions'
import AdminCoupons from './pages/admin-dashboard/pages/Coupons'
import AdminRefunds from './pages/admin-dashboard/pages/Refunds'
import AdminReturns from './pages/admin-dashboard/pages/Returns'
import AdminSupport from './pages/admin-dashboard/pages/Support'
import AdminChat from './pages/admin-dashboard/pages/Chat'
import AdminCalendar from './pages/admin-dashboard/pages/Calendar'
import AdminTasks from './pages/admin-dashboard/pages/Tasks'
import AdminReports from './pages/admin-dashboard/pages/Reports'
import AdminProfile from './pages/admin-dashboard/pages/Profile'

// Admin Layout
import AdminLayout from './pages/admin-dashboard/components/Layout/AdminLayout'

// Home Page
import Home from './pages/Home/Home'

// Auth Pages
import Login from './components/Login'
import Signup from './components/Signup'

// Protected Route
import ProtectedRoute from './components/auth/ProtectedRoute'

function App() {
  return (
    <Provider store={store}>
      <Router>
        <ToastContainer 
          position="top-right"
          autoClose={3000}
          hideProgressBar={false}
          newestOnTop
          closeOnClick
          rtl={false}
          pauseOnFocusLoss
          draggable
          pauseOnHover
          theme="colored"
        />
        <Routes>
          {/* Home Page */}
          <Route path="/" element={<Home />} />
          
          {/* Auth Routes */}
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          
          {/* Super Admin Routes - Demo Mode */}
          <Route element={<ProtectedRoute requireAuth={false} />}>
            <Route element={<MainLayout />}>
              <Route path="/admin" element={<Navigate to="/admin/dashboard" replace />} />
              <Route path="/admin/dashboard" element={<Dashboard />} />
              <Route path="/admin/analytics" element={<Analytics />} />
              <Route path="/admin/orders" element={<Orders />} />
              <Route path="/admin/products" element={<Products />} />
              <Route path="/admin/categories" element={<Categories />} />
              <Route path="/admin/customers" element={<Customers />} />
              <Route path="/admin/shopkeepers" element={<Shopkeepers />} />
              <Route path="/admin/delivery-boys" element={<DeliveryBoys />} />
              <Route path="/admin/managers" element={<Managers />} />
              <Route path="/admin/support-staff" element={<SupportStaff />} />
              <Route path="/admin/finance" element={<Finance />} />
              <Route path="/admin/coupons" element={<Coupons />} />
              <Route path="/admin/reviews" element={<Reviews />} />
              <Route path="/admin/notifications" element={<Notifications />} />
              <Route path="/admin/website-settings" element={<WebsiteSettings />} />
              <Route path="/admin/cms" element={<CMS />} />
              <Route path="/admin/staff" element={<StaffManagement />} />
              <Route path="/admin/reports" element={<Reports />} />
              <Route path="/admin/profile" element={<Profile />} />
              <Route path="/admin/activity-logs" element={<ActivityLogs />} />
              <Route path="/admin/security" element={<Security />} />
            </Route>
          </Route>

          {/* Admin Dashboard Routes */}
          <Route element={<ProtectedRoute requireAuth={false} />}>
            <Route element={<AdminLayout />}>
              <Route path="/admin-dashboard" element={<Navigate to="/admin-dashboard/dashboard" replace />} />
              <Route path="/admin-dashboard/dashboard" element={<AdminDashboard />} />
              <Route path="/admin-dashboard/analytics" element={<AdminAnalytics />} />
              <Route path="/admin-dashboard/orders" element={<AdminOrders />} />
              <Route path="/admin-dashboard/products" element={<AdminProducts />} />
              <Route path="/admin-dashboard/categories" element={<AdminCategories />} />
              <Route path="/admin-dashboard/customers" element={<AdminCustomers />} />
              <Route path="/admin-dashboard/reviews" element={<AdminReviews />} />
              <Route path="/admin-dashboard/inventory" element={<AdminInventory />} />
              <Route path="/admin-dashboard/promotions" element={<AdminPromotions />} />
              <Route path="/admin-dashboard/coupons" element={<AdminCoupons />} />
              <Route path="/admin-dashboard/refunds" element={<AdminRefunds />} />
              <Route path="/admin-dashboard/returns" element={<AdminReturns />} />
              <Route path="/admin-dashboard/support" element={<AdminSupport />} />
              <Route path="/admin-dashboard/chat" element={<AdminChat />} />
              <Route path="/admin-dashboard/calendar" element={<AdminCalendar />} />
              <Route path="/admin-dashboard/tasks" element={<AdminTasks />} />
              <Route path="/admin-dashboard/reports" element={<AdminReports />} />
              <Route path="/admin-dashboard/profile" element={<AdminProfile />} />
            </Route>
          </Route>
          
          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Router>
    </Provider>
  )
}

export default App