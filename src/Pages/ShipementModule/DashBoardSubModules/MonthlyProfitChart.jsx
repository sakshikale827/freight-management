// // import { RingProgress, Text } from '@mantine/core';

// // const MonthlyProfitChart = () => (
// //   <div style={{ width: '100%', height: '300px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
// //     <h3 style={{ marginBottom: '12px' }}>Monthly Profits</h3>

// //     <RingProgress
// //       size={140}
// //       thickness={14}
// //       roundCaps
// //       sections={[
// //         { value: 30, color: 'yellow' },
// //         { value: 50, color: 'green' },
// //         { value: 20, color: 'blue' },
// //       ]}
// //       label={
// //         <Text align="center" size="md" weight={700}>
// //           $34,444
// //         </Text>
// //       }
// //     />

// //     <Text size="sm" mt="sm">
// //       Offline: 30%, Affiliate: 50%, Online: 20%
// //     </Text>
// //   </div>
// // );

// // export default MonthlyProfitChart;


// // import { RingProgress, Text, Tooltip, Group, Stack } from '@mantine/core';
// // import { useHover } from '@mantine/hooks';

// // const MonthlyProfitChart = ({ data = [
// //   { value: 30, color: 'yellow', label: 'Offline', tooltip: 'Offline Sales: 30%' },
// //   { value: 50, color: 'green', label: 'Affiliate', tooltip: 'Affiliate Sales: 50%' },
// //   { value: 20, color: 'blue', label: 'Online', tooltip: 'Online Sales: 20%' },
// // ], totalProfit = '$34,444' }) => {
// //   const { hovered, ref } = useHover();

// //   return (
// //     <div className="w-full max-w-md p-6 bg-white rounded-lg shadow-md flex flex-col items-center justify-center transition-all duration-300 hover:shadow-lg">
// //       <h3 className="text-lg font-semibold text-gray-800 mb-4">Monthly Profits</h3>

// //       <Tooltip.Group>
// //         <div ref={ref} className="relative">
// //           <RingProgress
// //             size={160}
// //             thickness={16}
// //             roundCaps
// //             sections={data.map((section) => ({
// //               value: section.value,
// //               color: section.color,
// //             }))}
// //             label={
// //               <Text ta="center" size="lg" fw={700} c="gray.8">
// //                 {totalProfit}
// //               </Text>
// //             }
// //             className="transition-transform duration-300 hover:scale-105"
// //           />
// //           {hovered && (
// //             <Tooltip label={data.find((d) => d.value === Math.max(...data.map((s) => s.value))).tooltip} position="top">
// //               <div className="absolute inset-0" />
// //             </Tooltip>
// //           )}
// //         </div>
// //       </Tooltip.Group>

// //       <Stack gap="sm" mt="lg" align="center">
// //         <Group gap="lg">
// //           {data.map((section) => (
// //             <Tooltip key={section.label} label={section.tooltip}>
// //               <Group gap={4} align="center">
// //                 <div className={`w-3 h-3 rounded-full bg-${section.color}-500`} />
// //                 <Text size="sm" c="gray.6">{`${section.label}: ${section.value}%`}</Text>
// //               </Group>
// //             </Tooltip>
// //           ))}
// //         </Group>
// //         {/* <Text size="xs" c="gray.5" ta="center">
// //           Hover over segments or legend for details
// //         </Text> */}
// //       </Stack>
// //     </div>
// //   );
// // };

// // export default MonthlyProfitChart;
// import { RingProgress, Text, Tooltip, Group, Stack } from '@mantine/core';
// import { useState } from 'react';

// const MonthlyProfitChart = ({ data = [], totalProfit }) => {
//   const [selectedLabel, setSelectedLabel] = useState(null);

//   const handleClick = (label) => {
//     setSelectedLabel((prev) => (prev === label ? null : label));
//   };
//   return (
//     <div>

//       <RingProgress
//         size={170}
//         thickness={18}
//         roundCaps
//         sections={data.map((section) => ({
//           value: section.value,
//           color: section.color,
//           tooltip: section.tooltip,
//           onClick: () => handleClick(section.label),
//         }))}
//         label={
//           <Text ta="center" size="lg" fw={700} c="gray.8">
//             {totalProfit}
//           </Text>
//         }
//         style={{ cursor: 'pointer' }}
//       />

//       <Stack gap="sm" mt="lg" align="center">
//         <Group gap="lg">
//           {data.map((section) => (
//             <Tooltip
//               key={section.label}
//               label={section.tooltip}
//               opened={selectedLabel === section.label}
//               position="bottom"
//             >
//               <Group
//                 gap={4}
//                 align="center"
//                 onClick={() => handleClick(section.label)}
//                 style={{ cursor: 'pointer' }}
//               >
//                 <div
//                   className="w-3 h-3 rounded-full"
//                   style={{ backgroundColor: section.color }}
//                 />
//                 <Text size="sm" c="gray.6">{`${section.label}: ₹${section.value.toFixed(1)}`}</Text>
//               </Group>
//             </Tooltip>
//           ))}
//         </Group>
//       </Stack>
//     </div>
//   );
// };

// export default MonthlyProfitChart;