// import { LineChart } from '@mantine/charts';
// import { Card, Title } from '@mantine/core';
// import axios from 'axios';
// import { useEffect, useState } from 'react';

// const ShipmentChart = () => {
//   const [data, setData] = useState([
//     { month: '1', shipments: 0, label: 'Jan' },
//     { month: '2', shipments: 0, label: 'Feb' },
//     { month: '3', shipments: 0, label: 'Mar' },
//     { month: '4', shipments: 0, label: 'Apr' },
//     { month: '5', shipments: 0, label: 'May' },
//     { month: '6', shipments: 0, label: 'Jun' },
//     { month: '7', shipments: 0, label: 'Jul' },
//     { month: '8', shipments: 0, label: 'Aug' },
//     { month: '9', shipments: 0, label: 'Sep' },
//     { month: '10', shipments: 0, label: 'Oct' },
//     { month: '11', shipments: 0, label: 'Nov' },
//     { month: '12', shipments: 0, label: 'Dec' },
//   ]);

//   const shipperId = localStorage.getItem('userId');

//   useEffect(() => {
//     axios
//       .get(`http://localhost:8083/dashboard/shipments/monthly-stats/${shipperId}`)
//       .then((response) => {
//         const apiData = response.data; // [{ month: 5, count: 5 }]
//         const updatedData = data.map((item, index) => {
//           const match = apiData.find((d) => d.month === index + 1);
//           return {
//             ...item,
//             shipments: match ? match.count : 0,  // ✅ updated here
//           };
//         });
//         setData(updatedData);
//       })
//       .catch((error) => {
//         console.error('Error fetching shipment data:', error);
//       });
//   }, []);


//   return (
//     <Card shadow="sm" padding="lg" radius="md" withBorder>
//       <Title order={4} align="center" mb="md">
//         Monthly Shipment Trends
//       </Title>
//       <LineChart
//         h={250}
//         data={data}
//         dataKey="label"
//         series={[{ name: 'shipments', color: 'blue' }]}
//         curveType="natural"
//         dotProps={{ r: 5 }} // adds dots to points
//         tooltipAnimationDuration={200}
//         withTooltip
//         withYAxis
//         withXAxis
//         gridAxis="xy"
//       />
//     </Card>
//   );
// };

// export default ShipmentChart;



import { LineChart } from '@mantine/charts';
import { Card, Title } from '@mantine/core';
import axios from 'axios';
import { useEffect, useState } from 'react';

const ShipmentChart = () => {
  const [data, setData] = useState([
    { month: '1', shipments: 0, label: 'January' },
    { month: '2', shipments: 0, label: 'February' },
    { month: '3', shipments: 0, label: 'March' },
    { month: '4', shipments: 0, label: 'April' },
    { month: '5', shipments: 0, label: 'May' },
    { month: '6', shipments: 0, label: 'June' },
    { month: '7', shipments: 0, label: 'July' },
    { month: '8', shipments: 0, label: 'August' },
    { month: '9', shipments: 0, label: 'September' },
    { month: '10', shipments: 0, label: 'October' },
    { month: '11', shipments: 0, label: 'November' },
    { month: '12', shipments: 0, label: 'December' },
  ]);


  const shipperId = localStorage.getItem('userId');

  useEffect(() => {
    axios
      .get(`http://localhost:9090/dashboard/shipments/monthly-stats/${shipperId}`)
      .then((response) => {
        const apiData = response.data; // [{ month: 5, count: 5 }]

        const currentMonth = new Date().getMonth() + 1; // JS months are 0-based, add 1 for 1-12

        // Map and filter for months <= currentMonth
        const updatedData = data
          .map((item) => {
            const match = apiData.find((d) => d.month === Number(item.month));
            return {
              ...item,
              shipments: match ? match.count : 0,
            };
          })
          .filter((item) => Number(item.month) <= currentMonth);

        setData(updatedData);
      })
      .catch((error) => {
        console.error('Error fetching shipment data:', error);
      });
  }, []);



  return (
    <Card shadow="sm" padding="lg" radius="md" withBorder>
      <Title order={4} align="center" mb="md">
        Monthly Shipment Trends
      </Title>
      <LineChart
        h={250}
        data={data}
        dataKey="label"
        series={[{ name: 'shipments', color: 'blue' }]}
        curveType="natural"
        dotProps={{ r: 5 }}
        withTooltip
        gridAxis="xy"
      />
    </Card>
  );
};

export default ShipmentChart;
