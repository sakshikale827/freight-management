import {
  IconGauge,
  IconPackage,
  IconTruckDelivery,
  IconBuildingWarehouse,
  IconBell,
  IconFileText,
  IconMenu2,
  IconX,
  IconSettings,
  IconShoppingCart,
  IconCheck,
  IconUsers,
  IconUserCircle,
} from '@tabler/icons-react';
import { Code, Group, ScrollArea, ThemeIcon, rem } from '@mantine/core';
import { LinksGroup } from '../NavbarLinksGroup/NavbarLinksGroup';
import { Logo } from './Logo';
import classes from "./NavbarNested.module.css";
import { useRef } from 'react';
import { ActionIcon } from '@mantine/core';
import { useMediaQuery } from '@mantine/hooks';
import { useAuth } from '../../AuthContext';
import { roleModules, commonModules } from '../../rolesConfig';

// Map icon names from rolesConfig.js to @tabler/icons-react components
const iconMap = {
  IconDashboard: IconGauge,
  IconSettings: IconSettings,
  IconTruck: IconTruckDelivery,
  IconBuildingWarehouse: IconBuildingWarehouse,
  IconFileInvoice: IconFileText,
  IconShoppingCart: IconShoppingCart,
  IconPackage: IconPackage,
  IconCheck: IconCheck,
  IconUsers: IconUsers,
  IconUserCircle: IconUserCircle,
  IconBell: IconBell,
};

export function Sidebar({ sidebarWidth = "300px", isOpen, setIsSidebarOpen }) {
  const isMobile = useMediaQuery('(max-width: 768px)');
  const divRef = useRef(null);
  const { role } = useAuth();
  const userRole = role?.toLowerCase();

  // Log role for debugging
  console.log('Sidebar: userRole =', userRole);

  // Define navigation data based on role
  const navData = [];

  if (userRole === 'shipper') {
    navData.push({
      label: 'Dashboard',
      icon: iconMap.IconDashboard,
      link: '/dashboard',
    });
    navData.push({
      label: 'Shipment Management',
      icon: iconMap.IconTruck,
      links: [
        { label: 'Dashboard', link: '/shipmentdashboard' },
        { label: 'Add employee', link: '/warehousemanagement' },
        { label: 'Warehouse Stocks', link: '/warehousestocks' },
        { label: 'Create Shipment', link: '/shipments' },
        { label: 'Accepted Bids', link: '/acceptBit' },
        { label: 'Invoice', link: '/shipmentInvoice' },
        { label: 'Track Shipment (Live GPS)', link: '/' },
        { label: 'Confirm Delivery (Optional)', link: '/' },
      ],
    });
    // navData.push({
    //   label: 'Warehouse Management',
    //   icon: iconMap.IconBuildingWarehouse,
    //   links: [
    //     { label: 'Dashboard', link: '/' },
    //     { label: 'Stock Management', link: '/storagemanagement' },
    //     { label: 'Shipment Tracking', link: '/shipmenttracking' },
    //   ],
    // });
    navData.push({
      label: 'Settings',
      icon: iconMap.IconSettings,
      link: '/settings',
    });
  } else if (userRole === 'customer') {
    navData.push({
      label: 'Customer Management',
      icon: iconMap.IconFileInvoice,
      links: [
        { label: 'Invoices', link: '/invoices' },
        { label: 'Order Tracking', link: '/orderstatus' },
        { label: 'My Orders', link: '/orders' },
      ],
    });
  } else if (userRole === 'warehouse_manager') {
    navData.push({
      label: 'Warehouse Management',
      icon: iconMap.IconBuildingWarehouse,
      links: [
        { label: 'Dashboard', link: '/' },
        { label: 'Stock Management', link: '/storagemanagement' },
        { label: 'Shipment Tracking', link: '/shipmenttracking' },
      ],
    });
  } else if (userRole === 'carrier') {
    navData.push({
      label: 'Carrier Management',
      icon: iconMap.IconTruck,
      links: [
        { label: 'Dashboard', link: '/carrierdashboard' },
        { label: 'Available Shipments', link: '/availableshipments' },
        { label: 'Accepted Shipments', link: '/acceptedshipments' },
        { label: 'Driver Management', link: '/drivermanagement' },
        { label: 'Vehicle Acquisition & Disposal', link: '/vehicleaquisation' },
        { label: 'Insurance Management', link: '/insurance' },
        { label: 'Fuel Management', link: '/fuelmanagement' },
        { label: 'Trip Management and Scheduling', link: '/tripmanagementscheduling' },
        { label: 'Vehicle Tracking', link: '/vehiclestatus' },
        { label: 'Generate Invoice', link: '/invoicegenerate' },
      ],
    });
    navData.push({
      label: 'Settings',
      icon: iconMap.IconSettings,
      link: '/settings',
    });
  }

  // Add common modules, filtering My Profile for customer only
  commonModules.forEach((module) => {
    if (module.path === '/myProfile' && userRole !== 'customer') {
      return; // Skip My Profile for shipper and carrier
    }
    const icon = iconMap[module.icon];
    if (!icon) {
      console.warn(`Sidebar: Missing icon for module ${module.name}, icon: ${module.icon}`);
    }
    navData.push({
      label: module.name,
      icon: icon,
      link: module.path,
    });
  });

  // Move Settings to the bottom for any role
  const settingsIndex = navData.findIndex((item) => item.link === '/settings');
  if (settingsIndex !== -1) {
    const [settings] = navData.splice(settingsIndex, 1);
    navData.push(settings);
  }

  // Log navData for debugging
  console.log('Sidebar: navData =', navData);

  const links = navData.map((item) => (
    <LinksGroup {...item} key={item.label} isOpen={isOpen} />
  ));

  return (
    <>
      {/* Sidebar Navigation */}
      {isOpen && (
        <nav
          className={classes.navbar}
          ref={divRef}
          style={{
            width: sidebarWidth,
            transition: "width 0.3s ease",
            overflow: "hidden",
            borderRight: "1px solid #ccc",
            height: "100vh",
            position: isMobile ? "fixed" : "sticky",
            top: 0,
            left: 0,
            zIndex: isMobile ? 1000 : 'auto',
          }}
        >
          {/* Header with Close Button */}
          <div className={classes.header}>
            <Group align="center" justify="space-between" px="md" py="sm">
              <Logo style={{ width: rem(160), height: rem(30) }} />
              <ActionIcon
                onClick={() => setIsSidebarOpen(false)}
                size="lg"
                variant="light"
              >
                <IconX size={24} />
              </ActionIcon>
            </Group>
          </div>

          {/* Navigation Links */}
          <ScrollArea className={classes.links} style={{ flex: 1 }}>
            <div className={classes.linksInner} style={{ padding: "10px" }}>
              {links}
            </div>
          </ScrollArea>
        </nav>
      )}
    </>
  );
}



// import {
//   IconGauge,
//   IconPackage,
//   IconTruckDelivery,
//   IconBuildingWarehouse,
//   IconBell,
//   IconFileText,
//   IconMenu2,
//   IconX,
//   IconSettings,
//   IconShoppingCart,
//   IconCheck,
//   IconUsers,
//   IconUserCircle,
// } from '@tabler/icons-react';
// import { Code, Group, ScrollArea, ThemeIcon, rem } from '@mantine/core';
// import { LinksGroup } from '../NavbarLinksGroup/NavbarLinksGroup';
// import { Logo } from './Logo';
// import classes from "./NavbarNested.module.css";
// import { useRef } from 'react';
// import { ActionIcon } from '@mantine/core';
// import { useMediaQuery } from '@mantine/hooks';
// import { useAuth } from '../../AuthContext';
// import { roleModules, commonModules } from '../../rolesConfig';

// // Map icon names from rolesConfig.js to @tabler/icons-react components
// const iconMap = {
//   IconDashboard: IconGauge,
//   IconSettings: IconSettings,
//   IconTruck: IconTruckDelivery,
//   IconBuildingWarehouse: IconBuildingWarehouse,
//   IconFileInvoice: IconFileText,
//   IconShoppingCart: IconShoppingCart,
//   IconPackage: IconPackage,
//   IconCheck: IconCheck,
//   IconUsers: IconUsers,
//   IconUserCircle: IconUserCircle,
//   IconBell: IconBell,
// };

// export function Sidebar({ sidebarWidth = "300px", isOpen, setIsSidebarOpen }) {
//   const isMobile = useMediaQuery('(max-width: 768px)');
//   const divRef = useRef(null);
//   const { role } = useAuth();
//   const userRole = role?.toLowerCase();

//   // Define navigation data based on role
//   const navData = [];

//   if (userRole === 'shipper') {
//     navData.push({
//       label: 'Dashboard',
//       icon: iconMap.IconDashboard,
//       link: '/dashboard',
//     });
//     navData.push({
//       label: 'Shipment Management',
//       icon: iconMap.IconTruck,
//       links: [
//         { label: 'Dashboard', link: '/shipmentdashboard' },
//         { label: 'Add employee', link: '/warehousemanagement' },
//         { label: 'Warehouse Stocks', link: '/warehousestocks' },
//         { label: 'Create Shipment', link: '/shipments' },
//         { label: 'Accepted Bids', link: '/acceptBit' },
//         { label: 'Invoice', link: '/shipmentInvoice' },
//         { label: 'Track Shipment (Live GPS)', link: '/' },
//         { label: 'Confirm Delivery (Optional)', link: '/' },
//       ],
//     });
//     navData.push({
//       label: 'Warehouse Management',
//       icon: iconMap.IconBuildingWarehouse,
//       links: [
//         { label: 'Dashboard', link: '/' },
//         { label: 'Stock Management', link: '/storagemanagement' },
//         { label: 'Shipment Tracking', link: '/shipmenttracking' },
//       ],
//     });
//     navData.push({
//       label: 'Settings',
//       icon: iconMap.IconSettings,
//       link: '/settings',
//     });
//   } else if (userRole === 'customer') {
//     navData.push({
//       label: 'Customer Management',
//       icon: iconMap.IconFileInvoice,
//       links: [
//         { label: 'Order Tracking', link: '/orderstatus' },
//         { label: 'Invoices', link: '/invoices' },
//         { label: 'My Orders', link: '/orders' },
//       ],
//     });
//   } else if (userRole === 'carrier') {
//     navData.push({
//       label: 'Carrier Management',
//       icon: iconMap.IconTruckDelivery,
//       links: [
//         { label: ' Dashboard', link: '/carrierdashboard' },
//         { label: 'Available Shipments', link: '/availableshipments' },
//         { label: 'Accepted Shipments', link: '/acceptedshipments' },
//         { label: 'Driver Management', link: '/drivermanagement' },
//         { label: 'Vehicle Acquisition & Disposal', link: '/vehicleaquisation' },
//         { label: 'Insurance Management', link: '/insurance' },
//         { label: 'Fuel Management', link: '/fuelmanagement' },
//         { label: 'Trip Management and Scheduling', link: '/tripmanagementscheduling' },
//         { label: 'Vehicle Tracking', link: '/vehiclestatus' },
//         { label: 'Generate Invoice', link: '/invoicegenerate' },
//       ],
//     });
//   }

//   // Add common modules, filtering My Profile for customer only
//   commonModules.forEach((module) => {
//     if (module.path === '/myProfile' && userRole !== 'customer') {
//       return; // Skip My Profile for shipper and carrier
//     }
//     navData.push({
//       label: module.name,
//       icon: iconMap[module.icon],
//       link: module.path,
//     });
//   });

//   // Move Settings to the bottom for any role
//   const settingsIndex = navData.findIndex((item) => item.link === '/settings');
//   if (settingsIndex !== -1) {
//     const [settings] = navData.splice(settingsIndex, 1);
//     navData.push(settings);
//   }

//   const links = navData.map((item) => (
//     <LinksGroup {...item} key={item.label} isOpen={isOpen} />
//   ));

//   return (
//     <>
//       {/* Sidebar Navigation */}
//       {isOpen && (
//         <nav
//           className={classes.navbar}
//           ref={divRef}
//           style={{
//             width: sidebarWidth,
//             transition: "width 0.3s ease",
//             overflow: "hidden",
//             borderRight: "1px solid #ccc",
//             height: "100vh",
//             position: isMobile ? "fixed" : "sticky",
//             top: 0,
//             left: 0,
//             zIndex: isMobile ? 1000 : 'auto',
//           }}
//         >
//           {/* Header with Close Button */}
//           <div className={classes.header}>
//             <Group align="center" justify="space-between" px="md" py="sm">
//               <Logo style={{ width: rem(160), height: rem(30) }} />
//               <ActionIcon
//                 onClick={() => setIsSidebarOpen(false)}
//                 size="lg"
//                 variant="light"
//               >
//                 <IconX size={24} />
//               </ActionIcon>
//             </Group>
//           </div>

//           {/* Navigation Links */}
//           <ScrollArea className={classes.links} style={{ flex: 1 }}>
//             <div className={classes.linksInner} style={{ padding: "10px" }}>
//               {links}
//             </div>
//           </ScrollArea>
//         </nav>
//       )}
//     </>
//   );
// }



// import {
//   IconGauge,
//   IconPackage,
//   IconTruckDelivery,
//   IconBuildingWarehouse,
//   IconBell,
//   IconFileText,
//   IconMenu2,
//   IconX,
//   IconSettings,
// } from '@tabler/icons-react';
// import { Code, Group, ScrollArea, ThemeIcon, rem } from '@mantine/core';
// import { LinksGroup } from '../NavbarLinksGroup/NavbarLinksGroup';
// import { Logo } from './Logo';
// import classes from "./NavbarNested.module.css";
// import { useRef } from 'react';
// import { ActionIcon } from '@mantine/core';
// import { useMediaQuery } from '@mantine/hooks';

// const mockdata = [
//   { label: 'Dashboard', icon: IconGauge, link: '/' },
//   {
//     label: 'Shipment Management',
//     icon: IconPackage,
//     links: [
//       { label: ' Dashboard', link: '/shipmentdashboard' },
//       { label: ' Add employee', link: '/warehousemanagement' },
//       { label: ' Warehouse Stocks', link: '/warehousestocks' },
//       { label: ' Create Shipment', link: '/shipments' },
//       { label: ' Accepted Bids', link: '/acceptBit' },
//       { label: ' Invoice', link: '/shipmentInvoice' },
//       { label: ' Track Shipment (Live GPS)', link: '/' },
//       { label: ' Confirm Delivery (Optional)', link: '/' },
//     ],
//   },
//   {
//     label: 'Warehouse Management',
//     icon: IconBuildingWarehouse,
//     links: [
//       { label: ' Dashboard', link: '/' },
//       { label: 'Stock Management', link: '/storagemanagement' },
//       { label: 'Shipment Tracking ', link: '/shipmenttracking' },
//     ],
//   },
//   {
//     label: 'Carrier Management',
//     icon: IconTruckDelivery,
//     links: [
//       { label: ' Dashboard', link: '/carrierdashboard' },
//       { label: 'Available Shipments', link: '/availableshipments' },
//       { label: 'Accepted Shipments', link: '/acceptedshipments' },
//       { label: 'Driver Management', link: '/drivermanagement' },
//       { label: 'Vehicle Acquisition & Disposal', link: '/vehicleaquisation' },
//       { label: 'Insurance Management', link: '/insurance' },
//       { label: 'Fuel Management', link: '/fuelmanagement' },
//       { label: 'Trip Management and Scheduling', link: '/tripmanagementscheduling' },
//       { label: 'Vehicle Tracking', link: '/vehiclestatus' },
//       // { label: 'Live Tracking Updates', link: '/' },
//       { label: 'Generate Invoice', link: '/invoicegenerate' },
//     ],
//   },

//   {
//     label: 'Customer Management',
//     icon: IconFileText,
//     links: [
//       { label: 'Order Tracking', link: '/orderstatus' },
//       { label: 'Invoices', link: '/invoices' },
//       { label: 'My Orders', link: '/orders' },
//       // { label: 'My Profile', link: '/myProfile' },
//     ],
//   },
//   //
//   {
//     label: 'Notifications',
//     icon: IconBell,
//     link: "/notifications"
//   },
//   {
//     label: ' Settings',
//     icon: IconSettings,
//     link: "/settings"
//   },
// ];
// export function Sidebar({ sidebarWidth = "300px", isOpen, setIsSidebarOpen }) {
//   const isMobile = useMediaQuery('(max-width: 768px)');
//   const divRef = useRef(null);
//   const links = mockdata.map((item) => (
//     <LinksGroup {...item} key={item.label} isOpen={isOpen} />
//   ));

//   return (
//     <>
//       {/* Sidebar Navigation */}
//       {isOpen && (
//         <nav
//           className={classes.navbar}
//           ref={divRef}
//           style={{
//             width: sidebarWidth,
//             transition: "width 0.3s ease",
//             overflow: "hidden",
//             borderRight: "1px solid #ccc",
//             height: "100vh",
//             position: isMobile ? "fixed" : "sticky",
//             top: 0,
//             left: 0,
//             zIndex: isMobile ? 1000 : 'auto',
//           }}
//         >
//           {/* Header with Close Button */}
//           <div className={classes.header}>
//             <Group align="center" justify="space-between" px="md" py="sm">
//               <Logo style={{ width: rem(160), height: rem(30) }} />
//               <ActionIcon
//                 onClick={() => setIsSidebarOpen(false)}
//                 size="lg"
//                 variant="light"
//               >
//                 <IconX size={24} />
//               </ActionIcon>
//             </Group>
//           </div>

//           {/* Navigation Links */}
//           <ScrollArea className={classes.links} style={{ flex: 1 }}>
//             <div className={classes.linksInner} style={{ padding: "10px" }}>
//               {links}
//             </div>
//           </ScrollArea>
//         </nav>
//       )}
//     </>
//   );
// }