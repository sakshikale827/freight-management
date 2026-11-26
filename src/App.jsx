// import { MantineProvider } from '@mantine/core';
// import '@mantine/notifications/styles.css';
// import '@mantine/core/styles.css';
// import React, { useState } from 'react';
// import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
// import SignUp from './Pages/Authentication/SignUp';
// import SignIn from './Pages/Authentication/SignIn';
// import ForgotPassword from './Pages/Authentication/ForgotPassword';
// import Dashboard from './Pages/Dashboard/Dashboard';
// import WarehouseManagerForm from './Components/Forms/RegistrationForms/WarehouseManagerForm';
// import WarehouseForm from './Components/Forms/ShipperModule/AddEmployeeForm';
// import WearHouseDetails from './Pages/ShipementModule/WearHouseDetails';
// import AcceptBit from './Pages/ShipementModule/AcceptBit';
// import ShipmentDashboard from './Pages/ShipementModule/ShipmentDashboard';
// import ShipmentsTable from './Components/Table/Shipments/ShipmentsTable';
// import StorageManagement from './Pages/WarehouseModule/StorageManagement';
// import Shipmentmanagement from './Pages/WarehouseModule/ShipmentTracking'
// import AcceptedShipments from './Pages/CarrierModule/AcceptedShipments';
// import AvailableShipments from './Pages/CarrierModule/AvailableShipments';
// import '@mantine/dates/styles.css';
// import InvoiceModule from './Pages/CarrierModule/InvoiceModule';
// import CarrierDashboard from './Pages/CarrierModule/CarrierDashboard';
// import WarehouseStockTable from './Pages/ShipementModule/WarehouseStocks';
// import DriverManagement from './Pages/CarrierModule/DriverManagement/DriverManagement';
// import FuelManagement from './Pages/CarrierModule/FleetManagement/FuelManagement';
// import TripManagement from './Pages/CarrierModule/FleetManagement/TripManagement'
// import VehicleStatus from './Pages/CarrierModule/FleetManagement/VehicleStatus';
// import Acquisation from './Pages/CarrierModule/FleetManagement/VehicleAcquisitionDisposal';
// import Insurance from './Pages/CarrierModule/FleetManagement/Insurance';
// import ViewShipmentDetailsPage from './Pages/ShipementModule/ShipmentDetails';
// import ViewBidDetailsPage from './Pages/ShipementModule/ViewBidDetailsPage';
// import Layout from './Layout';
// import Invoices from './Pages/CustomerModule/CustomerInvoices';
// import Orders from './Pages/CustomerModule/Orders';
// import MyProfile from './Pages/CustomerModule/MyProfile';
// import RequestStockDetails from './Pages/ShipementModule/RequestStockDetails';
// import OrderStatus from './Pages/CarrierModule/FleetManagement/OrderStatus';
// import ShipmentForm from './Components/Forms/ShipperModule/ShipmentForm';
// import ShipmentInvoice from './Pages/ShipementModule/ShipmentInvoice';
// import CustomerInvoice from './Pages/CustomerModule/CustomerInvoices';
// import Settings from './Pages/Settings/Settings'
// import ResetPassword from './Pages/Authentication/ResetPassword';
// import OTPVerification from './Pages/Authentication/OTPVerification';
// import ChangePassword from './Pages/Authentication/ChangePassword';
// import ShipmentDetails from './Pages/ShipementModule/ShipmentDetails';
// import { Notifications } from '@mantine/notifications';
// import NotificationsPage from './Pages/NotificationPage/NotificationsPage';
// // import Notifications from './Pages/NotificationPage/NotificationsPage';
// const App = () => {
//   const [isSidebarOpen, setIsSidebarOpen] = useState(true);
//   const [primaryColor, setPrimaryColor] = useState(() => {
//     return localStorage.getItem('primaryColor') || 'blue';
//   });

//   const handleSetColor = (color) => {
//     setPrimaryColor(color);
//     localStorage.setItem('primaryColor', color); // Optional
//   };
//   return (
//     <MantineProvider withGlobalStyles
//       withNormalizeCSS
//       theme={{
//         primaryColor: primaryColor,
//       }}
//       // key={primaryColor} 
//     >
//       <Notifications />
//       <Router>
//         <Routes>

//           <Route path="/signup" element={<SignUp />} />
//           <Route path='/signin' element={<SignIn />} />
//           <Route path='/acceptwarehouseinvitation' element={<WarehouseManagerForm />} />
//           <Route path="/forgot-password" element={<ForgotPassword />} />
//           <Route path="/reset-password" element={<ResetPassword />} />
//           <Route path="/verify-otp" element={<OTPVerification />} />
//           <Route path="/change-password" element={<ChangePassword />} />

//           <Route
//             element={
//               <Layout
//                 isSidebarOpen={isSidebarOpen}
//                 setIsSidebarOpen={setIsSidebarOpen}
//                 setColor={handleSetColor}
//               />
//             }
//           >
//             <Route path='/dashboard' element={<Dashboard />} />
//             <Route path='/warehousemanagement' element={<WearHouseDetails />} />
//             <Route path='/warehousestocks' element={<WarehouseStockTable />} />
//             <Route path='/shipments' element={<ShipmentsTable />} />
//             <Route path='/acceptBit' element={<AcceptBit />} />
//             <Route path='/shipmentdashboard' element={<ShipmentDashboard />} />
//             <Route path='/storagemanagement' element={<StorageManagement />} />
//             <Route path="/shipments/:shipmentId" element={<ShipmentDetails />} />
//             <Route path='/shipmenttracking' element={<Shipmentmanagement />} />
//             <Route path='/availableshipments' element={<AvailableShipments />} />
//             <Route path='/acceptedshipments' element={<AcceptedShipments />} />
//             <Route path='/invoicegenerate' element={<InvoiceModule />} />
//             <Route path='/carrierdashboard' element={<CarrierDashboard />} />
//             <Route path='/drivermanagement' element={<DriverManagement />} />
//             <Route path='/fuelmanagement' element={<FuelManagement />} />
//             <Route path='/tripmanagementscheduling' element={<TripManagement />} />
//             <Route path='/vehiclestatus' element={<VehicleStatus />} />
//             <Route path='/orderstatus' element={<OrderStatus />} />
//             <Route path='/vehicleaquisation' element={<Acquisation />} />
//             <Route path='/insurance' element={<Insurance />} />
//             <Route path="/shipment/:shipmentId" element={<ViewShipmentDetailsPage />} />
//             {/* <Route path="/bid-details/:bidId" element={<ViewBidDetailsPage />} /> */}
//             <Route path="/bids/:id" element={<ViewBidDetailsPage />} />
//             <Route path="/invoices" element={<CustomerInvoice />} />
//             <Route path="/orders" element={<Orders />} />
//             <Route path="/myProfile" element={<MyProfile />} />
//             <Route path="/request/:requestId" element={<RequestStockDetails />} />
//             <Route path='/shipmentInvoice' element={<ShipmentInvoice />} />
//             <Route path='/notifications' element={<NotificationsPage />} />
//             <Route path='/settings' element={<Settings setColor={handleSetColor} />} />
//           </Route>
//         </Routes>
//       </Router>
//     </MantineProvider>
//   );
// };
// export default App;








// import { MantineProvider } from '@mantine/core';
// import '@mantine/notifications/styles.css';
// import '@mantine/core/styles.css';
// import React, { useState } from 'react';
// import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
// import SignUp from './Pages/Authentication/SignUp';
// import SignIn from './Pages/Authentication/SignIn';
// import ForgotPassword from './Pages/Authentication/ForgotPassword';
// import Dashboard from './Pages/Dashboard/Dashboard';
// import WarehouseManagerForm from './Components/Forms/RegistrationForms/WarehouseManagerForm';
// import WarehouseForm from './Components/Forms/ShipperModule/AddEmployeeForm';
// import WearHouseDetails from './Pages/ShipementModule/WearHouseDetails';
// import AcceptBit from './Pages/ShipementModule/AcceptBit';
// import ShipmentDashboard from './Pages/ShipementModule/ShipmentDashboard';
// import ShipmentsTable from './Components/Table/Shipments/ShipmentsTable';
// import StorageManagement from './Pages/WarehouseModule/StorageManagement';
// import Shipmentmanagement from './Pages/WarehouseModule/ShipmentTracking';
// import AcceptedShipments from './Pages/CarrierModule/AcceptedShipments';
// import AvailableShipments from './Pages/CarrierModule/AvailableShipments';
// import '@mantine/dates/styles.css';
// import InvoiceModule from './Pages/CarrierModule/InvoiceModule';
// import CarrierDashboard from './Pages/CarrierModule/CarrierDashboard';
// import WarehouseStockTable from './Pages/ShipementModule/WarehouseStocks';
// import DriverManagement from './Pages/CarrierModule/DriverManagement/DriverManagement';
// import FuelManagement from './Pages/CarrierModule/FleetManagement/FuelManagement';
// import TripManagement from './Pages/CarrierModule/FleetManagement/TripManagement';
// import VehicleStatus from './Pages/CarrierModule/FleetManagement/VehicleStatus';
// import Acquisation from './Pages/CarrierModule/FleetManagement/VehicleAcquisitionDisposal';
// import Insurance from './Pages/CarrierModule/FleetManagement/Insurance';
// import ViewShipmentDetailsPage from './Pages/ShipementModule/ShipmentDetails';
// import ViewBidDetailsPage from './Pages/ShipementModule/ViewBidDetailsPage';
// import Layout from './Layout';
// import Invoices from './Pages/CustomerModule/CustomerInvoices';
// import Orders from './Pages/CustomerModule/Orders';
// import MyProfile from './Pages/CustomerModule/MyProfile';
// import RequestStockDetails from './Pages/ShipementModule/RequestStockDetails';
// import OrderStatus from './Pages/CarrierModule/FleetManagement/OrderStatus';
// import ShipmentForm from './Components/Forms/ShipperModule/ShipmentForm';
// import ShipmentInvoice from './Pages/ShipementModule/ShipmentInvoice';
// import CustomerInvoice from './Pages/CustomerModule/CustomerInvoices';
// import Settings from './Pages/Settings/Settings';
// import ResetPassword from './Pages/Authentication/ResetPassword';
// import OTPVerification from './Pages/Authentication/OTPVerification';
// import ChangePassword from './Pages/Authentication/ChangePassword';
// import ShipmentDetails from './Pages/ShipementModule/ShipmentDetails';
// import { Notifications } from '@mantine/notifications';
// import NotificationsPage from './Pages/NotificationPage/NotificationsPage';
// import { AuthProvider } from './AuthContext';
// import ProtectedRoute from './ProtectedRoute';
// import Unauthorized from './Components/Unauthorized';

// const App = () => {
//   const [isSidebarOpen, setIsSidebarOpen] = useState(true);
//   const [primaryColor, setPrimaryColor] = useState(() => {
//     return localStorage.getItem('primaryColor') || 'blue';
//   });

//   const handleSetColor = (color) => {
//     setPrimaryColor(color);
//     localStorage.setItem('primaryColor', color);
//   };

//   return (
//     <MantineProvider
//       withGlobalStyles
//       withNormalizeCSS
//       theme={{
//         primaryColor: primaryColor,
//       }}
//     >
//       <Notifications />
//       <AuthProvider>
//         <Router>
//           <Routes>
//             {/* Unprotected Routes (Authentication) */}
//             <Route path="/signup" element={<SignUp />} />
//             <Route path="/signin" element={<SignIn />} />
//             <Route path="/acceptwarehouseinvitation" element={<WarehouseManagerForm />} />
//             <Route path="/forgot-password" element={<ForgotPassword />} />
//             <Route path="/reset-password" element={<ResetPassword />} />
//             <Route path="/verify-otp" element={<OTPVerification />} />
//             <Route path="/change-password" element={<ChangePassword />} />
//             <Route path="/unauthorized" element={<Unauthorized />} />

//             {/* Protected Routes with Layout */}
//             <Route
//               element={
//                 <Layout
//                   isSidebarOpen={isSidebarOpen}
//                   setIsSidebarOpen={setIsSidebarOpen}
//                   setColor={handleSetColor}
//                 />
//               }
//             >
//               {/* Shipper Role Routes */}
//               <Route element={<ProtectedRoute allowedRoles={["shipper"]} />}>

//                 {/* Shipment Management Routes */}
//                 <Route path="/shipments" element={<ShipmentsTable />} />
//                 <Route path="/acceptBit" element={<AcceptBit />} />
//                 <Route path="/shipmentdashboard" element={<ShipmentDashboard />} />
//                 <Route path="/shipmenttracking" element={<Shipmentmanagement />} />
//                 <Route path="/shipmentInvoice" element={<ShipmentInvoice />} />
//                 <Route path="/shipments/:shipmentId" element={<ShipmentDetails />} />
//                 <Route path="/shipment/:shipmentId" element={<ViewShipmentDetailsPage />} />
//                 <Route path="/bids/:id" element={<ViewBidDetailsPage />} />
//                 {/* Warehouse Management Routes */}
//                 <Route path="/warehousemanagement" element={<WearHouseDetails />} />
//                 <Route path="/warehousestocks" element={<WarehouseStockTable />} />
//                 <Route path="/storagemanagement" element={<StorageManagement />} />
//                 <Route path="/request/:requestId" element={<RequestStockDetails />} />
//               </Route>

//               {/* Customer Role Routes */}
//               <Route element={<ProtectedRoute allowedRoles={["customer"]} />}>
//                 <Route path="/invoices" element={<CustomerInvoice />} />
//                 <Route path="/orders" element={<Orders />} />
//               </Route>

//               {/* Carrier Role Routes */}
//               <Route element={<ProtectedRoute allowedRoles={["carrier"]} />}>
//                 <Route path="/availableshipments" element={<AvailableShipments />} />
//                 <Route path="/acceptedshipments" element={<AcceptedShipments />} />
//                 <Route path="/invoicegenerate" element={<InvoiceModule />} />
//                 <Route path="/carrierdashboard" element={<CarrierDashboard />} />
//                 <Route path="/drivermanagement" element={<DriverManagement />} />
//                 <Route path="/fuelmanagement" element={<FuelManagement />} />
//                 <Route path="/tripmanagementscheduling" element={<TripManagement />} />
//                 <Route path="/vehiclestatus" element={<VehicleStatus />} />
//                 <Route path="/orderstatus" element={<OrderStatus />} />
//                 <Route path="/vehicleaquisation" element={<Acquisation />} />
//                 <Route path="/insurance" element={<Insurance />} />
//               </Route>

//               {/* Routes Accessible to All Authenticated Users */}
//               <Route element={<ProtectedRoute allowedRoles={["shipper", "customer", "carrier"]} />}>
//                 <Route path="/myProfile" element={<MyProfile />} />
//                 <Route path="/notifications" element={<NotificationsPage />} />
//                 <Route path="/dashboard" element={<Dashboard />} />
//                 <Route path="/settings" element={<Settings setColor={handleSetColor} />} />
//               </Route>

//               {/* Default Route */}
//               <Route path="/" element={<Dashboard />} />
//             </Route>
//           </Routes>
//         </Router>
//       </AuthProvider>
//     </MantineProvider>
//   );
// };

// export default App;


//final 

import { MantineProvider } from '@mantine/core';
import '@mantine/notifications/styles.css';
import '@mantine/core/styles.css';
import React, { useState, useContext, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import SignUp from './Pages/Authentication/SignUp';
import SignIn from './Pages/Authentication/SignIn';
import ForgotPassword from './Pages/Authentication/ForgotPassword';
import Dashboard from './Pages/Dashboard/Dashboard';
import WarehouseManagerForm from './Components/Forms/RegistrationForms/WarehouseManagerForm';
import WearHouseDetails from './Pages/ShipementModule/WearHouseDetails';
import AcceptBit from './Pages/ShipementModule/AcceptBit';
import ShipmentDashboard from './Pages/ShipementModule/ShipmentDashboard';
import ShipmentsTable from './Components/Table/Shipments/ShipmentsTable';
import StorageManagement from './Pages/WarehouseModule/StorageManagement';
import Shipmentmanagement from './Pages/WarehouseModule/ShipmentTracking';
import AcceptedShipments from './Pages/CarrierModule/AcceptedShipments';
import AvailableShipments from './Pages/CarrierModule/AvailableShipments';
import '@mantine/dates/styles.css';
import '@mantine/charts/styles.css'
import InvoiceModule from './Pages/CarrierModule/InvoiceModule';
import CarrierDashboard from './Pages/CarrierModule/CarrierDashboard';
import WarehouseStockTable from './Pages/ShipementModule/WarehouseStocks';
import DriverManagement from './Pages/CarrierModule/DriverManagement/DriverManagement';
import FuelManagement from './Pages/CarrierModule/FleetManagement/FuelManagement';
import TripManagement from './Pages/CarrierModule/FleetManagement/TripManagement';
import VehicleStatus from './Pages/CarrierModule/FleetManagement/VehicleStatus';
import Acquisation from './Pages/CarrierModule/FleetManagement/VehicleAcquisitionDisposal';
import Insurance from './Pages/CarrierModule/FleetManagement/Insurance';
import ViewShipmentDetailsPage from './Pages/ShipementModule/ShipmentDetails';
import ViewBidDetailsPage from './Pages/ShipementModule/ViewBidDetailsPage';
import Layout from './Layout';
import Invoices from './Pages/CustomerModule/CustomerInvoices';
import Orders from './Pages/CustomerModule/Orders';
import MyProfile from './Pages/CustomerModule/MyProfile';
import RequestStockDetails from './Pages/ShipementModule/RequestStockDetails';
import OrderStatus from './Pages/CarrierModule/FleetManagement/OrderStatus';
import ShipmentInvoice from './Pages/ShipementModule/ShipmentInvoice';
import Settings from './Pages/Settings/Settings';
import ResetPassword from './Pages/Authentication/ResetPassword';
import OTPVerification from './Pages/Authentication/OTPVerification';
import ChangePassword from './Pages/Authentication/ChangePassword';
import ShipmentDetails from './Pages/ShipementModule/ShipmentDetails';
import { Notifications } from '@mantine/notifications';
import NotificationsPage from './Pages/NotificationPage/NotificationsPage';
import { AuthProvider, useAuth } from './AuthContext';
import ProtectedRoute from './ProtectedRoute';
import 'leaflet/dist/leaflet.css';
// Home component to redirect based on role
const Home = () => {
  const { role } = useAuth();

  switch (role.toLowerCase()) {
    case "shipper": return <Navigate to="/dashboard" replace />;
    case "carrier": return <Navigate to="/carrierdashboard" replace />;
    case "customer": return <Navigate to="/invoices" replace />;
    case "warehouse_manager": return <Navigate to="/storagemanagement" replace />;
    default: return <Navigate to="/signin" replace />;
  }
};

const App = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [primaryColor, setPrimaryColor] = useState(() => {
    return localStorage.getItem('primaryColor') || 'blue';
  });

  const handleSetColor = (color) => {
    setPrimaryColor(color);
    localStorage.setItem('primaryColor', color);
  };

  return (
    <MantineProvider
      withGlobalStyles
      withNormalizeCSS
      theme={{
        primaryColor: primaryColor,
      }}
    >
      <Notifications />
      <AuthProvider>
        <Router>
          <Routes>
            {/* Unprotected Routes (Authentication) */}
            <Route path="/signup" element={<SignUp />} />
            <Route path="/signin" element={<SignIn />} />
            <Route path="/acceptwarehouseinvitation" element={<WarehouseManagerForm />} />
            <Route path="/forgot-password" element={<ForgotPassword />} />
            <Route path="/reset-password" element={<ResetPassword />} />
            <Route path="/verify-otp" element={<OTPVerification />} />
            <Route path="/change-password" element={<ChangePassword />} />
            <Route index element={<Home />} />


            {/* Default Route */}
            {/* Protected Routes with Layout */}
            <Route
              element={
                <Layout
                  isSidebarOpen={isSidebarOpen}
                  setIsSidebarOpen={setIsSidebarOpen}
                  setColor={handleSetColor}
                />
              }
            >
              {/* Shipper Role Routes */}
              <Route element={<ProtectedRoute allowedRoles={["shipper"]} />}>
                <Route path="/dashboard" element={<Dashboard />} />
                {/* <Route path="/settings" element={<Settings setColor={handleSetColor} />} /> */}
                <Route path="/shipments" element={<ShipmentsTable />} />
                <Route path="/acceptBit" element={<AcceptBit />} />
                <Route path="/shipmentdashboard" element={<ShipmentDashboard />} />
                {/* <Route path="/shipmenttracking" element={<Shipmentmanagement />} /> */}
                <Route path="/shipmentInvoice" element={<ShipmentInvoice />} />
                
                <Route path="/shipment/:shipmentId" element={<ViewShipmentDetailsPage />} />
                <Route path="/bids/:id" element={<ViewBidDetailsPage />} />
                <Route path="/warehousemanagement" element={<WearHouseDetails />} />
                <Route path="/warehousestocks" element={<WarehouseStockTable />} />
                {/* <Route path="/storagemanagement" element={<StorageManagement />} /> */}
                <Route path="/request/:requestId" element={<RequestStockDetails />} />
                {/* <Route path="/settings" element={<Settings setColor={handleSetColor} />} /> */}
              </Route>

              {/* Customer Role Routes */}
              <Route element={<ProtectedRoute allowedRoles={["customer"]} />}>
                <Route path="/invoices" element={<Invoices />} />
                <Route path="/orders" element={<Orders />} />
              </Route>

              {/* warehouse manager Role Routes */}
              <Route element={<ProtectedRoute allowedRoles={["warehouse_manager"]} />}>
                <Route path="/warehousemanagement" element={<WearHouseDetails />} />
                <Route path="/storagemanagement" element={<StorageManagement />} />
                <Route path="/shipmenttracking" element={<Shipmentmanagement />} />

              </Route>

              {/* Carrier Role Routes */}
              <Route element={<ProtectedRoute allowedRoles={["carrier"]} />}>
                <Route path="/availableshipments" element={<AvailableShipments />} />
                {/* <Route path="/settings" element={<Settings setColor={handleSetColor} />} /> */}
                <Route path="/acceptedshipments" element={<AcceptedShipments />} />
                <Route path="/invoicegenerate" element={<InvoiceModule />} />
                <Route path="/carrierdashboard" element={<CarrierDashboard />} />
                <Route path="/drivermanagement" element={<DriverManagement />} />
                <Route path="/fuelmanagement" element={<FuelManagement />} />
                <Route path="/tripmanagementscheduling" element={<TripManagement />} />
                <Route path="/vehiclestatus" element={<VehicleStatus />} />
                <Route path="/orderstatus" element={<OrderStatus />} />
                <Route path="/vehicleaquisation" element={<Acquisation />} />
                <Route path="/insurance" element={<Insurance />} />
                <Route path="/shipments/:shipmentId" element={<ShipmentDetails />} />
              </Route>

              {/* Routes Accessible to All Authenticated Users */}
              <Route element={<ProtectedRoute allowedRoles={["shipper", "customer", "carrier", "warehouse_manager"]} />}>
                <Route path="/myProfile" element={<MyProfile />} />
                <Route path='settings' element={<Settings setColor={handleSetColor} />} />
                <Route path="/notifications" element={<NotificationsPage />} />
              </Route>

              {/* 404 fallback */}
              <Route path="*" element={<Navigate to="/" />} />
            </Route>

          </Routes>
        </Router>
      </AuthProvider>
    </MantineProvider>
  );
};

export default App;