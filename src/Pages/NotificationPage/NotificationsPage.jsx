// import React, { useState, useEffect } from 'react';
// import {
//   Text,
//   Paper,
//   Tabs,
//   Divider,
//   Card,
//   Container,
//   Avatar,
//   Flex,
// } from '@mantine/core';
// import { IconAlertTriangle, IconBell } from '@tabler/icons-react';
// import dayjs from 'dayjs';
// import SockJS from 'sockjs-client';
// import { Client } from '@stomp/stompjs';

// const NotificationsPage = () => {
//   const [notifications, setNotifications] = useState([]);
//   // const shipperId = 1; // You can make this dynamic if needed
//   const shipperId = localStorage.getItem('userId');
//   useEffect(() => {
//     const socket = new SockJS('http://localhost:8089/ws');
//     const stompClient = new Client({
//       webSocketFactory: () => socket,
//       debug: (str) => console.log(str),
//       reconnectDelay: 5000,
//       onConnect: () => {
//         const topics = [
//           '/topic/bid-updates',
//           `/topic/shipper/${shipperId}/bids`,
//           `/topic/user/${shipperId}`,
//           `/topic/role/carrier`,
//           // Add more topics as needed
//         ];

//         topics.forEach((topic) => {
//           console.log('Subscribing to topic:', topic);

//           stompClient.subscribe(topic, (message) => {
//             const notification = JSON.parse(message.body);
//             setNotifications((prev) => [
//               {
//                 id: Date.now(),
//                 createdAt: new Date().toISOString(),
//                 relatedName: notification.relatedName || 'Live Notification',
//                 type: notification.type || 'GENERAL',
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
//   }, []);


//   const formatType = (type) => {
//     return type
//       .replace(/_/g, ' ')
//       .toLowerCase()
//       .replace(/\b\w/g, (char) => char.toUpperCase());
//   };

//   const groupedNotifications = notifications.reduce((acc, notification) => {
//     const dateKey = dayjs(notification.createdAt).format('YYYY-MM-DD');
//     if (!acc[dateKey]) {
//       acc[dateKey] = [];
//     }
//     acc[dateKey].push(notification);
//     return acc;
//   }, {});

//   const sortedDates = Object.keys(groupedNotifications).sort((a, b) =>
//     dayjs(b).diff(dayjs(a))
//   );

//   return (
//     <Container fluid style={{ marginTop: '20px', width: '100%' }}>
//       <Paper p="lg" mt="xs">
//         <Tabs defaultValue="Notifications" variant="outline">
//           <Tabs.List>
//             <Tabs.Tab value="Notifications">Notifications</Tabs.Tab>
//           </Tabs.List>

//           <Tabs.Panel value="Notifications">
//             <Paper p="lg">
//               {sortedDates.length > 0 ? (
//                 sortedDates.map((dateKey) => (
//                   <div key={dateKey}>
//                     <Text fw={600} size="lg" mb="sm">
//                       {dayjs(dateKey).format('MMMM DD, YYYY')}
//                     </Text>
//                     <Divider mb="md" />
//                     {groupedNotifications[dateKey].map((notification) => (
//                       <Card
//                         key={notification.id}
//                         mb="xs"
//                         shadow="sm"
//                         padding="xs"
//                         radius="md"
//                         withBorder
//                       >
//                         <Flex gap="md" align="center" justify="space-between">
//                           <Flex gap="md" align="center">
//                             <Avatar color="blue" radius="xl">
//                               <IconBell />
//                             </Avatar>
//                             <Flex direction="column">
//                               <Text fw={500}>
//                                 {notification.relatedName} (
//                                 {formatType(notification.type)})
//                               </Text>
//                               <Flex gap="md">
//                                 <Text c="dimmed">
//                                   Start Date:{' '}
//                                   {new Date(
//                                     notification.startDate
//                                   ).toLocaleDateString()}
//                                 </Text>
//                                 <Text c="dimmed">
//                                   End Date:{' '}
//                                   {new Date(
//                                     notification.endDate
//                                   ).toLocaleDateString()}
//                                 </Text>
//                               </Flex>
//                               {notification.message && (
//                                 <Text mt="sm">{notification.message}</Text>
//                               )}
//                             </Flex>
//                           </Flex>
//                           <Text>
//                             {new Date(
//                               notification.createdAt
//                             ).toLocaleTimeString()}
//                           </Text>
//                         </Flex>
//                       </Card>
//                     ))}
//                   </div>
//                 ))
//               ) : (
//                 <Text c="dimmed">No notifications available</Text>
//               )}
//             </Paper>
//           </Tabs.Panel>
//         </Tabs>
//       </Paper>
//     </Container>
//   );
// };

// export default NotificationsPage;

// import React, { useEffect, useState } from 'react';
// import {
//   Text,
//   Paper,
//   Tabs,
//   Divider,
//   Card,
//   Container,
//   Avatar,
//   Flex,
//   Loader,
// } from '@mantine/core';
// import { IconBell } from '@tabler/icons-react';
// import dayjs from 'dayjs';

// const NotificationsPage = () => {
//   const [notifications, setNotifications] = useState([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     fetch('http://localhost:9090/emails?userId=1')
//       .then((res) => res.json())
//       .then((data) => {
//         setNotifications(data);
//         setLoading(false);
//       })
//       .catch((error) => {
//         console.error('Failed to fetch notifications:', error);
//         setLoading(false);
//       });
//   }, []);

//   const formatType = (type) => {
//     return type
//       .replace(/_/g, ' ')
//       .toLowerCase()
//       .replace(/\b\w/g, (char) => char.toUpperCase());
//   };

//   const groupedNotifications = notifications.reduce((acc, notification) => {
//     const dateKey = dayjs(notification.timestamp).format('YYYY-MM-DD');
//     if (!acc[dateKey]) {
//       acc[dateKey] = [];
//     }
//     acc[dateKey].push(notification);
//     return acc;
//   }, {});

//   const sortedDates = Object.keys(groupedNotifications).sort((a, b) =>
//     dayjs(b).diff(dayjs(a))
//   );

//   return (
//     <Container fluid style={{ marginTop: '20px', width: '100%' }}>
//       <Paper p="lg" mt="xs">
//         <Tabs defaultValue="Notifications" variant="outline">
//           <Tabs.Panel value="Notifications">
//             <Paper p="lg">
//               {loading ? (
//                 <Loader />
//               ) : sortedDates.length > 0 ? (
//                 sortedDates.map((dateKey) => (
//                   <div key={dateKey}>
//                     <Text fw={600} size="lg" mb="sm">
//                       {dayjs(dateKey).format('MMMM DD, YYYY')}
//                     </Text>
//                     <Divider mb="md" />
//                     {groupedNotifications[dateKey].map((notification) => (
//                       <Card
//                         key={notification.id}
//                         mb="xs"
//                         shadow="sm"
//                         padding="xs"
//                         radius="md"
//                         withBorder
//                         style={{ backgroundColor: notification.read ? '#f8f9fa' : '#e7f5ff' }}
//                       >
//                         <Flex gap="md" align="center" justify="space-between">
//                           <Flex gap="md" align="center">
//                             <Avatar color="blue" radius="xl">
//                               <IconBell />
//                             </Avatar>
//                             <Flex direction="column">
//                               <Text fw={500}>
//                                 {notification.message}
//                               </Text>
//                             </Flex>
//                           </Flex>
//                           <Text size="sm" c="dimmed">
//                             {dayjs(notification.timestamp).format('HH:mm')}
//                           </Text>
//                         </Flex>
//                       </Card>
//                     ))}
//                   </div>
//                 ))
//               ) : (
//                 <Text c="dimmed">No notifications available</Text>
//               )}
//             </Paper>
//           </Tabs.Panel>
//         </Tabs>
//       </Paper>
//     </Container>
//   );
// };

// export default NotificationsPage;


import React, { useEffect, useState } from 'react';
import {
  Text,
  Paper,
  Tabs,
  Divider,
  Card,
  Container,
  Avatar,
  Flex,
  Loader,
  ActionIcon,
  Tooltip,
  Center,
} from '@mantine/core';
import { useNavigate } from 'react-router-dom';
import { IconBell, IconX } from '@tabler/icons-react';
import dayjs from 'dayjs';
import { IconCheck } from '@tabler/icons-react';
import { Notification } from '@mantine/core';
import PageHeader from '../../Components/PageHeader/PageHeader';
import { notifications } from '@mantine/notifications';
const NotificationsPage = () => {
  const [allnotifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const userId = localStorage.getItem("userId");
  const role = localStorage.getItem("role");

  const fetchNotifications = () => {
    fetch(`http://localhost:9090/notification?userId=${userId}&role=${role}`)
      .then((res) => res.json())
      .then((data) => {
        // Sort all notifications by timestamp descending
        const sorted = data.sort((a, b) =>
          dayjs(b.timestamp).diff(dayjs(a.timestamp))
        );
        setNotifications(sorted);
        setLoading(false);
      })
      .catch((error) => {
        console.error('Failed to fetch notifications:', error);
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchNotifications();
  }, []);

  const handleDelete = (id) => {
    fetch(`http://localhost:9090/notification/${id}`, {
      method: 'DELETE',
    })
      .then((res) => {
        if (res.ok) {
          setNotifications((prev) => prev.filter((n) => n.id !== id));
          notifications.show({
            position: 'top-right',
            message: 'Notification Deleted Successfully! 🌟',
          });
        } else {
          console.error('Failed to delete notification:', res.statusText);
          notifications.error({
            position: 'top-right',
            message: 'Failed to delete notification',
          });
        }
      })
      .catch((error) => {
        console.error('Error deleting notification:', error);
        notifications.error({
            position: 'top-right',
            message: 'Error deleting notification',
          });
      });
  };

  // Group notifications by date
  const groupedNotifications = allnotifications.reduce((acc, notification) => {
    const dateKey = dayjs(notification.timestamp).format('YYYY-MM-DD');
    if (!acc[dateKey]) acc[dateKey] = [];
    acc[dateKey].push(notification);
    return acc;
  }, {});

  // Sort dates descending
  const sortedDates = Object.keys(groupedNotifications).sort((a, b) =>
    dayjs(b).diff(dayjs(a))
  );

  const navigate = useNavigate();

  const handleNotificationClick = (type) => {
    switch (type) {
      case 'WAREHOUSE_REQUEST_CONFIRMED':
        navigate('/warehousestocks');
        break;
      case 'BID_PLACED':
        navigate('/acceptBit');
        break;
      case 'BID_ACCEPTED':
        navigate('/acceptedshipments');
        break;
      case 'INVOICE_CREATED':
        navigate('/shipmentInvoice');
        break;
      case 'INVOICE_SEND':
        navigate('/invoices');
        break;
      case 'REQUEST_CREATED':
        navigate('/storagemanagement');
        break;
      case 'SHIPMENT_CREATED':
        navigate('/availableshipments');
        break;
      case 'TRIP_DELAYED':
        navigate('/tripmanagementscheduling');
        break;
      case 'INSURANCE_EXPIRY':
        navigate('/insurance');
        break;
      case 'INSURANCE_RENEWAL_CONFIRMATION':
        navigate('/insurance');
        break;
      case 'CLAIM_UPDATE':
        navigate('/insurance');
        break;

      // case 'BID_REJECTED':
      //   navigate('/acceptedshipments');
      //   break;

      // case 'TRIP_ASSIGNED':
      //   navigate('/trackShipment');
      //   break;

      default:
        console.warn('No route defined for notification type:', type);
        break;
    }
  };


  return (
    <Container fluid style={{ marginTop: '20px', width: '100%' }}>
      <PageHeader title="Notifications" withActions={true} mt={15} />

      <Paper p="lg" mt="xs">
        <Tabs defaultValue="Notifications" variant="outline">
          <Tabs.Panel value="Notifications">
            <Paper p="lg">
              {loading ? (
                <Loader />
              ) : sortedDates.length > 0 ? (
                sortedDates.map((dateKey) => (
                  <div key={dateKey}>
                    <Text fw={600} size="lg" mb="sm">
                      {dayjs(dateKey).format('MMMM DD, YYYY')}
                    </Text>
                    <Divider mb="md" />

                    {groupedNotifications[dateKey]
                      .sort((a, b) => dayjs(b.timestamp).diff(dayjs(a.timestamp)))
                      .map((notification) => {
                        // Set icon and color based on notification type or content
                        const isError = notification.type === 'error';
                        const isSuccess = notification.type === 'success';
                        const icon = isError ? <IconX /> : isSuccess ? <IconCheck /> : <IconBell />;
                        const color = isError ? 'red' : isSuccess ? 'teal' : 'blue';

                        return (
                          <Notification
                            key={notification.id}
                            icon={icon}
                            color={color}
                            title={notification.title || 'Notification'}
                            withCloseButton={false}
                            mb="xs"

                          >
                            <Flex justify="space-between" align="center">
                              <Text onClick={() => handleNotificationClick(notification.type)}
                                style={{ cursor: 'pointer' }}>{notification.message}</Text>
                              {/* {notification.type} */}
                              <Flex align="center" gap="xs">
                                <Text size="sm" c="dimmed">
                                  {dayjs(notification.timestamp).format('HH:mm')}
                                </Text>
                                <Tooltip label="Delete notification">
                                  <ActionIcon
                                    color="red"
                                    variant="subtle"
                                    onClick={() => handleDelete(notification.id)}
                                  >
                                    <IconX size={20} />
                                  </ActionIcon>
                                </Tooltip>
                              </Flex>
                            </Flex>
                          </Notification>
                        );
                      })}
                  </div>
                ))
              ) : (
                <Center c="dimmed">No notifications available</Center>
              )}
            </Paper>

          </Tabs.Panel>
        </Tabs>
      </Paper>
    </Container>
  );
};

export default NotificationsPage;
