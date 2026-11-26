// import {
//   Avatar,
//   Menu,
//   TextInput,
//   ActionIcon,
//   Flex,
//   Button,
//   Indicator,
// } from "@mantine/core";
// import {
//   IconPower,
//   IconSearch,
//   IconUserCircle,
//   IconMenu2,
//   IconBell,
//   IconDashboard,
//   IconSettings,
//   IconTruck,
//   IconBuildingWarehouse,
//   IconFileInvoice,
//   IconShoppingCart,
//   IconPackage,
//   IconCheck,
//   IconUsers,
// } from "@tabler/icons-react";
// import { Box, Text, Group, ScrollArea, Divider } from "@mantine/core";
// import { IconTools } from "@tabler/icons-react";
// import { useNavigate } from "react-router-dom";
// import { useAuth } from "../../AuthContext.jsx";
// import { roleModules, commonModules } from "../../rolesConfig.js";

// // Map icon names to components
// const iconMap = {
//   IconDashboard: <IconDashboard size={15} />,
//   IconSettings: <IconSettings size={15} />,
//   IconTruck: <IconTruck size={15} />,
//   IconBuildingWarehouse: <IconBuildingWarehouse size={15} />,
//   IconFileInvoice: <IconFileInvoice size={15} />,
//   IconShoppingCart: <IconShoppingCart size={15} />,
//   IconPackage: <IconPackage size={15} />,
//   IconCheck: <IconCheck size={15} />,
//   IconUsers: <IconUsers size={15} />,
//   IconUserCircle: <IconUserCircle size={15} />,
//   IconBell: <IconBell size={15} />,
// };

// export default function Header({ isSidebarOpen, setIsSidebarOpen }) {
//   const navigate = useNavigate();
//   const { role } = useAuth();

//   const handleLogout = () => {
//     localStorage.removeItem("authToken");
//     localStorage.removeItem("userData");
//     navigate("/signin");
//   };

//   // Get accessible modules for the user's role
//   const accessibleModules = role ? [...(roleModules[role] || []), ...commonModules] : commonModules;

//   return (
//     <div
//       style={{
//         width: "100%",
//         display: "flex",
//         justifyContent: "space-between",
//         alignItems: "center",
//         padding: "10px",
//         borderBottom: "1px solid grey",
//       }}
//     >
//       {/* Left section: open button and search */}
//       <Flex align="center" gap={20}>
//         {!isSidebarOpen && (
//           <ActionIcon
//             onClick={() => setIsSidebarOpen(true)}
//             variant="default"
//             size="lg"
//           >
//             <IconMenu2 size={20} />
//           </ActionIcon>
//         )}
//       </Flex>

//       <Flex gap={50}>

//         <Flex gap={15}>
//           <Menu shadow="md" offset={11}>
//             <Menu.Target>
//               <Indicator label="3" size={16} offset={3} color="red" withBorder>
//                 <ActionIcon variant="light" size="lg" color="blue" radius="sm">
//                   <IconBell size={20} />
//                 </ActionIcon>
//               </Indicator>
//             </Menu.Target>

//             <Menu.Dropdown style={{ width: 340 }}>
//               <Box px="sm" py={8}>
//                 <Text size="sm" weight={500} mb="xs">
//                   Notifications
//                 </Text>
//               </Box>
//               <Divider />

//               <ScrollArea h={130}>
//                 <Box p="sm">
//                   <Group align="flex-start" spacing="xs" style={{ cursor: "pointer" }}>
//                     <IconTruck size={18} />
//                     <Text size="sm">New shipment assigned</Text>
//                   </Group>
//                   <Divider my="xs" />

//                   <Group align="flex-start" spacing="xs" style={{ cursor: "pointer" }}>
//                     <IconTools size={18} />
//                     <Text size="sm">Maintenance due in 2 days</Text>
//                   </Group>
//                   <Divider my="xs" />

//                   <Group align="flex-start" spacing="xs" style={{ cursor: "pointer" }}>
//                     <IconPackage size={18} />
//                     <Text size="sm">Package delivered successfully</Text>
//                   </Group>
//                 </Box>
//               </ScrollArea>

//               <Divider />
//               <Box p="sm">
//                 <Text size="sm" color="blue" style={{ cursor: "pointer" }}>
//                   View all notifications
//                 </Text>
//               </Box>
//             </Menu.Dropdown>
//           </Menu>

//           {/* Right section: User Menu */}
//           <Menu shadow="md">
//             <Menu.Target>
//               <Avatar radius="xl" size="md" style={{ cursor: "pointer" }} />
//             </Menu.Target>
//             <Menu.Dropdown>
//               <Menu.Label>Profile</Menu.Label>
//               {accessibleModules.map((module) => (
//                 <Menu.Item
//                   key={module.name}
//                   leftSection={iconMap[module.icon]}
//                   onClick={() => navigate(module.path)}
//                 >
//                   {module.name}
//                 </Menu.Item>
//               ))}
//               <Menu.Item
//                 color="red"
//                 leftSection={<IconPower size={15} />}
//                 onClick={handleLogout}
//               >
//                 Log Out
//               </Menu.Item>
//             </Menu.Dropdown>
//           </Menu>
//         </Flex>
//       </Flex>
//     </div>
//   );
// }




// import React, { useState, useEffect } from "react";
// import {
//   Avatar,
//   Menu,
//   ActionIcon,
//   Flex,
//   Indicator,
//   Box,
//   Text,
//   Group,
//   ScrollArea,
//   Divider,
// } from "@mantine/core";
// import {
//   IconPower,
//   IconMenu2,
//   IconBell,
//   IconUserCircle,
//   IconDashboard,
//   IconSettings,
//   IconTruck,
//   IconBuildingWarehouse,
//   IconFileInvoice,
//   IconShoppingCart,
//   IconPackage,
//   IconCheck,
//   IconUsers,
// } from "@tabler/icons-react";
// import { useNavigate } from "react-router-dom";
// import { useAuth } from "../../AuthContext.jsx";
// import { roleModules, commonModules } from "../../rolesConfig.js";
// import SockJS from "sockjs-client";
// import { Client } from "@stomp/stompjs";
// import dayjs from "dayjs";

// // Map icon names to components
// const iconMap = {
//   IconDashboard: <IconDashboard size={15} />,
//   IconSettings: <IconSettings size={15} />,
//   IconTruck: <IconTruck size={15} />,
//   IconBuildingWarehouse: <IconBuildingWarehouse size={15} />,
//   IconFileInvoice: <IconFileInvoice size={15} />,
//   IconShoppingCart: <IconShoppingCart size={15} />,
//   IconPackage: <IconPackage size={15} />,
//   IconCheck: <IconCheck size={15} />,
//   IconUsers: <IconUsers size={15} />,
//   IconUserCircle: <IconUserCircle size={15} />,
//   IconBell: <IconBell size={15} />,
// };

// export default function Header({ isSidebarOpen, setIsSidebarOpen }) {
//   const navigate = useNavigate();
//   const { role } = useAuth();
//   const [notifications, setNotifications] = useState([]);
//   const shipperId = localStorage.getItem("userId");

//   // WebSocket setup for notifications
//   useEffect(() => {
//     const socket = new SockJS("http://localhost:8082/ws");
//     const stompClient = new Client({
//       webSocketFactory: () => socket,
//       debug: (str) => console.log(str),
//       reconnectDelay: 5000,
//       onConnect: () => {
//         const topics = [
//           "/topic/bid-updates",
//           `/topic/shipper/${shipperId}/bids`,
//           `/topic/user/${shipperId}`,
//           "/topic/role/carrier",
//         ];

//         topics.forEach((topic) => {
//           console.log("Subscribing to topic:", topic);
//           stompClient.subscribe(topic, (message) => {
//             const notification = JSON.parse(message.body);
//             setNotifications((prev) => [
//               {
//                 id: Date.now(),
//                 createdAt: new Date().toISOString(),
//                 relatedName: notification.relatedName || "Live Notification",
//                 type: notification.type || "GENERAL",
//                 startDate: notification.startDate || new Date().toISOString(),
//                 endDate: notification.endDate || new Date().toISOString(),
//                 message: notification.message,
//               },
//               ...prev,
//             ]);
//           });
//         });
//       },
//     });

//     stompClient.activate();

//     return () => {
//       stompClient.deactivate();
//     };
//   }, [shipperId]);

//   const handleLogout = () => {
//     localStorage.removeItem("authToken");
//     localStorage.removeItem("userData");
//     navigate("/signin");
//   };

//   // Get accessible modules for the user's role
//   const accessibleModules = role
//     ? [...(roleModules[role] || []), ...commonModules]
//     : commonModules;

//   const formatType = (type) => {
//     return type
//       .replace(/_/g, " ")
//       .toLowerCase()
//       .replace(/\b\w/g, (char) => char.toUpperCase());
//   };

//   return (
//     <div
//       style={{
//         width: "100%",
//         display: "flex",
//         justifyContent: "space-between",
//         alignItems: "center",
//         padding: "10px",
//         borderBottom: "1px solid grey",
//       }}
//     >
//       {/* Left section: open button */}
//       <Flex align="center" gap={20}>
//         {!isSidebarOpen && (
//           <ActionIcon
//             onClick={() => setIsSidebarOpen(true)}
//             variant="default"
//             size="lg"
//           >
//             <IconMenu2 size={20} />
//           </ActionIcon>
//         )}
//       </Flex>

//       <Flex gap={50}>
//         <Flex gap={15}>
//           <Menu shadow="md" offset={11}>
//             <Menu.Target>
//               <Indicator
//                 label={notifications.length}
//                 size={16}
//                 offset={3}
//                 color="red"
//                 withBorder
//               >
//                 <ActionIcon variant="light" size="lg" color="blue" radius="sm">
//                   <IconBell size={20} />
//                 </ActionIcon>
//               </Indicator>
//             </Menu.Target>

//             <Menu.Dropdown style={{ width: 340 }}>
//               <Box px="sm" py={8}>
//                 <Text size="sm" weight={500} mb="xs">
//                   Notifications
//                 </Text>
//               </Box>
//               <Divider />

//               <ScrollArea h={130}>
//                 <Box p="sm">
//                   {notifications.length > 0 ? (
//                     notifications.slice(0, 5).map((notification) => (
//                       <React.Fragment key={notification.id}>
//                         <Group
//                           align="flex-start"
//                           spacing="xs"
//                           style={{ cursor: "pointer" }}
//                         >
//                           <IconBell size={18} />
//                           <Flex direction="column">
//                             <Text size="sm" weight={500}>
//                               {notification.relatedName} (
//                               {formatType(notification.type)})
//                             </Text>
//                             <Text size="xs" color="dimmed">
//                               {new Date(
//                                 notification.createdAt
//                               ).toLocaleTimeString()}
//                             </Text>
//                             {notification.message && (
//                               <Text size="sm">{notification.message}</Text>
//                             )}
//                           </Flex>
//                         </Group>
//                         <Divider my="xs" />
//                       </React.Fragment>
//                     ))
//                   ) : (
//                     <Text size="sm" color="dimmed">
//                       No notifications available
//                     </Text>
//                   )}
//                 </Box>
//               </ScrollArea>

//               <Divider />
//               <Box p="sm">
//                 <Text
//                   size="sm"
//                   color="blue"
//                   style={{ cursor: "pointer" }}
//                   onClick={() => navigate("/notifications")}
//                 >
//                   View all notifications
//                 </Text>
//               </Box>
//             </Menu.Dropdown>
//           </Menu>

//           {/* Right section: User Menu */}
//           <Menu shadow="md">
//             <Menu.Target>
//               <Avatar radius="xl" size="md" style={{ cursor: "pointer" }} />
//             </Menu.Target>
//             <Menu.Dropdown>
//               <Menu.Label>Profile</Menu.Label>
//               {accessibleModules.map((module) => (
//                 <Menu.Item
//                   key={module.name}
//                   leftSection={iconMap[module.icon]}
//                   onClick={() => navigate(module.path)}
//                 >
//                   {module.name}
//                 </Menu.Item>
//               ))}
//               <Menu.Item
//                 color="red"
//                 leftSection={<IconPower size={15} />}
//                 onClick={handleLogout}
//               >
//                 Log Out
//               </Menu.Item>
//             </Menu.Dropdown>
//           </Menu>
//         </Flex>
//       </Flex>
//     </div>
//   );
// }




import React, { useState, useEffect } from "react";
import {
  Avatar,
  Menu,
  ActionIcon,
  Flex,
  Indicator,
  Box,
  Text,
  Group,
  ScrollArea,
  Divider,
  Tooltip,
} from "@mantine/core";
import {
  IconPower,
  IconMenu2,
  IconBell,
  IconUserCircle,
  IconDashboard,
  IconSettings,
  IconTruck,
  IconBuildingWarehouse,
  IconFileInvoice,
  IconShoppingCart,
  IconPackage,
  IconCheck,
  IconUsers,
  IconRefresh,
} from "@tabler/icons-react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../AuthContext.jsx";
import { roleModules, commonModules } from "../../rolesConfig.js";
import SockJS from "sockjs-client";
import { Client } from "@stomp/stompjs";
import dayjs from "dayjs";
import relativeTime from "dayjs/plugin/relativeTime";
dayjs.extend(relativeTime);
// Map icon names to components
const iconMap = {
  IconDashboard: <IconDashboard size={15} />,
  IconSettings: <IconSettings size={15} />,
  IconTruck: <IconTruck size={15} />,
  IconBuildingWarehouse: <IconBuildingWarehouse size={15} />,
  IconFileInvoice: <IconFileInvoice size={15} />,
  IconShoppingCart: <IconShoppingCart size={15} />,
  IconPackage: <IconPackage size={15} />,
  IconCheck: <IconCheck size={15} />,
  IconUsers: <IconUsers size={15} />,
  IconUserCircle: <IconUserCircle size={15} />,
  IconBell: <IconBell size={15} />,
};

export default function Header({ isSidebarOpen, setIsSidebarOpen }) {
  const navigate = useNavigate();
  // const { role } = useAuth();
  const [notifications, setNotifications] = useState([]);
  const userId = localStorage.getItem("userId");
  const role = localStorage.getItem("role");

  // WebSocket setup for notifications
  useEffect(() => {
    const socket = new SockJS("http://localhost:8089/ws");
    const stompClient = new Client({
      webSocketFactory: () => socket,
      debug: (str) => console.log(str),
      reconnectDelay: 5000,
      onConnect: () => {
        const topics = [
          "/topic/bid-updates",
          `/topic/shipper/${userId}/bids`,
          `/topic/user/${userId}`,
          `/topic/role/${role}`,
        ];

        topics.forEach((topic) => {
          console.log("Subscribing to topic:", topic);
          stompClient.subscribe(topic, (message) => {
            const notification = JSON.parse(message.body);
            setNotifications((prev) => [
              {
                id: Date.now(),
                createdAt: new Date().toISOString(),
                relatedName: notification.relatedName || "Live Notification",
                type: notification.type || "GENERAL",
                startDate: notification.startDate || new Date().toISOString(),
                endDate: notification.endDate || new Date().toISOString(),
                message: notification.message,
              },
              ...prev,
            ]);
          });
        });
      },
    });

    stompClient.activate();

    return () => {
      stompClient.deactivate();
    };
  }, [userId]);

  const handleLogout = () => {
    localStorage.removeItem("authToken");
    localStorage.removeItem("userData");
    navigate("/signin");
  };

  // Get accessible modules for the user's role
  const accessibleModules = role
    ? [...(roleModules[role] || []), ...commonModules]
    : commonModules;


  return (
    <div
      style={{
        width: "100%",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "10px",
        borderBottom: "1px solid grey",
      }}
    >
      {/* Left section: open button */}
      <Flex align="center" gap={20}>
        {!isSidebarOpen && (
          <ActionIcon
            onClick={() => setIsSidebarOpen(true)}
            variant="default"
            size="lg"
          >
            <IconMenu2 size={20} />
          </ActionIcon>
        )}
      </Flex>

      <Flex gap={50}>
        <Flex gap={15}>
          <Menu shadow="md" offset={11}>
            <Menu.Target>
              <Indicator
                label={notifications.length}
                size={16}
                offset={3}
                color="red"
                withBorder
              >
                <ActionIcon variant="light" size="lg" color="blue" radius="sm">
                  <IconBell size={20} />
                </ActionIcon>
              </Indicator>
            </Menu.Target>

            <Menu.Dropdown style={{ width: 380, borderRadius: "10px", boxShadow: "0 4px 12px rgba(0,0,0,0.1)" }}>
              <Flex justify={'space-between'} px="md" py="sm">
                <Text size="lg" fw={600} color="gray.8">
                  🔔 Notifications
                </Text>
              </Flex>
              <Divider />
              <ScrollArea h={250} scrollbarSize={6}>
                <Box p="md">
                  {notifications.length > 0 ? (
                    notifications.slice(0, 5).map((notification, index) => {
                      const iconColor = notification.type === "ALERT" ? "red" : "blue";
                      const isNew = index === 0; // For demo purposes, mark the latest as new

                      return (
                        <React.Fragment key={notification.id}>
                          <Group
                            align="flex-start"
                            spacing="sm"
                            style={{
                              cursor: "pointer",
                              padding: "12px",
                              borderRadius: "8px",
                              backgroundColor: isNew ? "#f3f9ff" : "white",
                              transition: "background-color 0.2s, transform 0.2s",
                              ":hover": {
                                backgroundColor: "#edf2f7",
                                transform: "scale(1.01)",
                              },
                            }}
                            onClick={() => navigate("/notifications")}
                          >
                            <Indicator
                              disabled={!isNew}
                              inline
                              color="teal"
                              size={10}
                              offset={-5}
                              position="top-end"
                            >
                              <IconBell size={20} color={iconColor} />
                            </Indicator>
                            <Flex direction="column" style={{ flex: 1 }}>
                              <Flex justify="space-between">
                                <Text size="xs" color="gray.6" style={{ marginTop: "4px" }}>
                                  {dayjs(notification.createdAt).fromNow()}
                                </Text>
                              </Flex>
                              <Text
                                size="sm"
                                color="gray.7"
                                mt={4}
                                style={{ lineHeight: "1.5" }}
                              >
                                {notification.message}
                              </Text>
                            </Flex>
                          </Group>
                          <Divider my="sm" style={{ borderColor: "#f1f3f5" }} />
                        </React.Fragment>
                      );
                    })
                  ) : (
                    <Box
                      py="lg"
                      style={{
                        textAlign: "center",
                        color: "#adb5bd",
                        fontStyle: "italic",
                      }}
                    >
                      <Text size="sm">You're all caught up. No new notifications 🎉</Text>
                    </Box>
                  )}
                </Box>
              </ScrollArea>

              <Divider style={{ borderColor: "#e9ecef" }} />
              <Box p="sm">
                <Text
                  size="sm"
                  color="blue.6"
                  fw={500}
                  style={{ cursor: "pointer" }}
                  onClick={() => navigate("/notifications")}
                >
                  View all notifications →
                </Text>
              </Box>
            </Menu.Dropdown>

          </Menu>

          {/* Right section: User Menu */}
          <Menu shadow="md">
            <Menu.Target>
              <Avatar radius="xl" size="md" style={{ cursor: "pointer" }} />
            </Menu.Target>
            <Menu.Dropdown>
              <Menu.Label>Profile</Menu.Label>
              {accessibleModules.map((module) => (
                <Menu.Item
                  key={module.name}
                  leftSection={iconMap[module.icon]}
                  onClick={() => navigate(module.path)}
                >
                  {module.name}
                </Menu.Item>
              ))}
              <Menu.Item
                color="red"
                leftSection={<IconPower size={15} />}
                onClick={handleLogout}
              >
                Log Out
              </Menu.Item>
            </Menu.Dropdown>
          </Menu>
        </Flex>
      </Flex>
    </div>
  );
}