// import { RingProgress, Text, SimpleGrid, Paper, Center, Group, rem, useMantineTheme } from '@mantine/core';
// import { IconShieldCheck, IconAlertTriangle, IconFileText } from '@tabler/icons-react';

// export function PolicyClaimCards() {
//   const theme = useMantineTheme();
  
//   // Mocked data since backend calls are removed
//   const activePoliciesData = { stats: 10, progress: 70 };
//   const expiringSoonData = { stats: 3, progress: 20 };
//   const claimsFiledData = { stats: 5, progress: 40 };

//   const data = [
//     {
//       label: 'Active Policies',
//       stats: `${activePoliciesData.stats} (${activePoliciesData.progress}%)`,
//       progress: activePoliciesData.progress,
//       color: 'teal', 
//       icon: IconShieldCheck,
//     },
//     {
//       label: 'Expiring Soon',
//       stats: expiringSoonData.stats,
//       progress: expiringSoonData.progress,
//       color: 'orange',
//       icon: IconAlertTriangle,
//     },
//     {
//       label: 'Claims Pending',
//       stats: claimsFiledData.stats,
//       progress: claimsFiledData.progress,
//       color: 'blue',
//       icon: IconFileText,
//     },
//   ];

//   const cards = data.map((item) => {
//     const Icon = item.icon;
//     const colorShade = theme.colors[item.color][theme.colorScheme === 'dark' ? 4 : 6];

//     return (
//       <Paper withBorder radius="md" p="xs" key={item.label}>
//         <Group>
//           <RingProgress
//             size={80}
//             roundCaps
//             thickness={8}
//             sections={[{ value: item.progress || 1, color: colorShade }]}
//             label={
//               <Center>
//                 <Icon style={{ width: rem(20), height: rem(20) }} stroke={1.5} />
//               </Center>
//             }
//           />
//           <div>
//             <Text color="dimmed" size="xs" transform="uppercase" weight={700}>
//               {item.label}
//             </Text>
//             <Text weight={900} size="xl">
//               {item.stats}
//             </Text>
//           </div>
//         </Group>
//       </Paper>
//     );
//   });

//   return <SimpleGrid cols={{ base: 1, sm: 3 }}>{cards}</SimpleGrid>;
// }

// export default PolicyClaimCards;


import {
  RingProgress,
  Text,
  SimpleGrid,
  Paper,
  Center,
  Group,
  rem,
  useMantineTheme,
} from '@mantine/core';
import { IconShieldCheck, IconAlertTriangle, IconFileText } from '@tabler/icons-react';
import { useEffect, useState } from 'react';
import axios from 'axios';

export function PolicyClaimCards() {
  const theme = useMantineTheme();
  const [summary, setSummary] = useState({
    activePolicies: 0,
    expiringSoon: 0,
    claimsPending: 0,
  });

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get('http://localhost:9090/carrier/insurance/summary');
        // const response = await axios.get('http://localhost:9090/carrier/insurance/summary/all');
        setSummary(response.data);
      } catch (error) {
        console.error('Error fetching summary data:', error);
      }
    };

    fetchData();
  }, []);

  const total = summary.activePolicies + summary.expiringSoon + summary.claimsPending || 1;

  const data = [
    {
      label: 'Active Policies',
      stats: summary.activePolicies,
      progress: Math.round((summary.activePolicies / total) * 100),
      color: 'teal',
      icon: IconShieldCheck,
    },
    {
      label: 'Expiring Soon',
      stats: summary.expiringSoon,
      progress: Math.round((summary.expiringSoon / total) * 100),
      color: 'orange',
      icon: IconAlertTriangle,
    },
    {
      label: 'Claims Pending',
      stats: summary.claimsPending,
      progress: Math.round((summary.claimsPending / total) * 100),
      color: 'blue',
      icon: IconFileText,
    },
  ];

  const cards = data.map((item) => {
    const Icon = item.icon;
    const colorShade = theme.colors[item.color][theme.colorScheme === 'dark' ? 4 : 6];

    return (
      <Paper withBorder radius="md" p="xs" key={item.label}>
        <Group>
          <RingProgress
            size={80}
            roundCaps
            thickness={8}
            sections={[{ value: item.progress || 1, color: colorShade }]}
            label={
              <Center>
                <Icon style={{ width: rem(20), height: rem(20) }} stroke={1.5} />
              </Center>
            }
          />
          <div>
            <Text color="dimmed" size="xs" transform="uppercase" weight={700}>
              {item.label}
            </Text>
            <Text weight={900} size="xl">
              {item.stats} ({item.progress}%)
            </Text>
          </div>
        </Group>
      </Paper>
    );
  });

  return <SimpleGrid cols={{ base: 1, sm: 3 }}>{cards}</SimpleGrid>;
}

export default PolicyClaimCards;
