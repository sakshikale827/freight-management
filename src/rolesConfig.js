export const roleModules = {
    shipper: [
      { name: "Dashboard", path: "/dashboard", icon: "IconDashboard" },
      { name: "Settings", path: "/settings", icon: "IconSettings" },
      { name: "Shipment Management", path: "/shipments", icon: "IconTruck" },
      // { name: "Warehouse Management", path: "/warehousemanagement", icon: "IconBuildingWarehouse" },
    ],
    customer: [
      { name: "Invoices", path: "/invoices", icon: "IconFileInvoice" },
      { name: "Orders", path: "/orders", icon: "IconShoppingCart" },
    ],
    warehouse_manager: [
      { name: "Warehouse Management", path: "/warehousemanagement", icon: "IconBuildingWarehouse" },
       { name: "storagemanagement", path: "/storagemanagement", icon: "IconShoppingCart" },
    ],
    carrier: [
      { name: "Carrier Dashboard", path: "/carrierdashboard", icon: "IconDashboard" },
      { name: "Available Shipments", path: "/availableshipments", icon: "IconPackage" },
      { name: "Accepted Shipments", path: "/acceptedshipments", icon: "IconCheck" },
      { name: "Driver Management", path: "/drivermanagement", icon: "IconUsers" },
      { name: "Settings", path: "/settings", icon: "IconSettings" },

    ],
    // Add other roles as needed
  };
  
  // Common modules accessible to all authenticated users
  export const commonModules = [
    { name: "My Profile", path: "/myProfile", icon: "IconUserCircle" },
    { name: "Notifications", path: "/notifications", icon: "IconBell" },
  ];