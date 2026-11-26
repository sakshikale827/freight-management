// import React from "react";
// import { TextInput, Select, Button, Grid, Box } from "@mantine/core";
// import { DateTimePicker } from "@mantine/dates";
// import { IconCalendar } from "@tabler/icons-react";

// const ScheduledForm = () => {
//   return (
//     <Box p="md" style={{ maxWidth: "600px", margin: "auto" }}>
//       <Grid gutter="md">
//         {/* <Grid.Col span={6}>
//           <TextInput label="Trip ID" placeholder="Enter Trip ID" />
//         </Grid.Col> */}
//         <Grid.Col span={6}>
//           <TextInput label="Vehicle Number" placeholder="Enter Vehicle Number"  required/>
//         </Grid.Col>

//         <Grid.Col span={6}>
//           <Select
//             label="Vehicle Name"
//             placeholder="Select Vehicle Name"
//             data={["Truck", "Van", "Container", "Tanker"]}
//             required 
//           />
//         </Grid.Col>
//         <Grid.Col span={6}>
//           <TextInput label="Vehicle Type" placeholder="Enter Vehicle Type"  required/>
//         </Grid.Col>

//         <Grid.Col span={6}>
//           <Select
//             label="Driver Name"
//             placeholder="Select Driver Name"
//             data={["M.S. Dhoni", "Jadeja", "Ruturaj", "Ashwin"]}
//             required
//           />
//         </Grid.Col>

//         <Grid.Col span={6}>
//           <TextInput label="Type of Cargo" placeholder="Enter Type of Cargo"  required/>
//         </Grid.Col>

//         <Grid.Col span={6}>
//           <DateTimePicker
//             label="Start Date and Time"
//             placeholder="Select Start Date"
//             icon={<IconCalendar size={18} />} 
//           />
//         </Grid.Col>

//         <Grid.Col span={6}>
//           <DateTimePicker
//             label="End Date and Time"
//             placeholder="Select End Date"
//             icon={<IconCalendar size={18} />} 
            
//           />
//         </Grid.Col>

//         <Grid.Col span={6}>
//           <TextInput label="Pickup Address" placeholder="Enter Pickup Address" required />
//         </Grid.Col>
//         <Grid.Col span={6}>
//           <TextInput label="Delivery Address" placeholder="Enter Delivery Address"  required  />
//         </Grid.Col>

//         <Grid.Col span={6}>
//           <Select
//             label="Status"
//             placeholder="Select Status"
//             data={["Scheduled", "In Transit", "Completed", "Cancelled"]}
//             required 
//           />
//         </Grid.Col>
//         {/* <Grid.Col span={6}>
//           <TextInput label="Track Delivery" placeholder="Enter Tracking ID"  />
//         </Grid.Col> */}

//         <Grid.Col span={4} style={{ textAlign: "center" }}>
//           <Button fullWidth>Submit</Button>
//         </Grid.Col>
//       </Grid>
//     </Box>
//   );
// };

// export default ScheduledForm;






// import React, { useEffect, useState } from "react";
// import { TextInput, Select, Button, Grid, Box } from "@mantine/core";
// import { DateTimePicker } from "@mantine/dates";
// import { IconCalendar } from "@tabler/icons-react";
// import { useForm } from "@mantine/form";
// import axios from "axios";
// import { notifications } from "@mantine/notifications";

// const ScheduledForm = () => {
//   const [vehicleOptions, setVehicleOptions] = useState([]);
//   const [driverOptions, setDriverOptions] = useState([]);
//   const [loading, setLoading] = useState(false);

//   const form = useForm({
//     initialValues: {
//       vehicleId: "", // Changed to vehicleId to store acquisitionId
//       vehicleNumber: "",
//       vehicleName: "",
//       vehicleType: "",
//       driverId: "",
//       typeOfCargo: "",
//       pickupAddress: "",
//       deliveryAddress: "",
//       startDateTime: null,
//       endDateTime: null,
//       status: "",
//     },
//     validate: {
//       vehicleId: (value) => (value ? null : "Vehicle is required"),
//       vehicleNumber: (value) => (value ? null : "Vehicle number is required"),
//       vehicleName: (value) => (value ? null : "Vehicle name is required"),
//       vehicleType: (value) => (value ? null : "Vehicle type is required"),
//       driverId: (value) =>
//         value && !isNaN(parseInt(value)) ? null : "A valid driver is required",
//       typeOfCargo: (value) => (value ? null : "Type of cargo is required"),
//       pickupAddress: (value) => (value ? null : "Pickup address is required"),
//       deliveryAddress: (value) => (value ? null : "Delivery address is required"),
//       startDateTime: (value) => (value ? null : "Start date and time is required"),
//       endDateTime: (value) => (value ? null : "End date and time is required"),
//       status: (value) => (value ? null : "Status is required"),
//     },
//   });

//   // Fetch vehicle details
//   useEffect(() => {
//     const fetchVehicles = async () => {
//       try {
//         const response = await axios.get("http://localhost:9090/carrier/vehicles");
//         const vehicles = response.data.map((vehicle) => ({
//           value: vehicle.acquisitionId.toString(), // Use acquisitionId as the value
//           label: vehicle.vehicleNumber,
//           number: vehicle.vehicleNumber,
//           name: vehicle.vehicleName,
//           type: vehicle.vehicleType,
//         }));
//         setVehicleOptions(vehicles);
//       } catch (error) {
//         console.error("Failed to fetch vehicles:", error);
//         notifications.show({
//           message: "Failed to load vehicles. Using default options.",
//           color: "red",
//         });
//         setVehicleOptions([
//           { value: "54", label: "Mh126289", number: "Mh126289", name: "Tata Ace", type: "Mini Truck" },
//           { value: "1", label: "MH12AB1234", number: "MH12AB1234", name: "Truck A", type: "Truck" },
//           { value: "2", label: "DL09CD5678", number: "DL09CD5678", name: "Van B", type: "Van" },
//         ]);
//       }
//     };
//     fetchVehicles();
//   }, []);

//   // Fetch driver details
//   useEffect(() => {
//     const fetchDrivers = async () => {
//       try {
//         const response = await axios.get("http://localhost:9090/carrier/drivers");
//         const drivers = response.data.map((driver) => ({
//           value: driver.id.toString(),
//           label: driver.driverName,
//         }));
//         setDriverOptions(drivers);
//       } catch (error) {
//         console.error("Failed to fetch drivers:", error);
//         notifications.show({
//           message: "Failed to load drivers. Using default options.",
//           color: "red",
//         });
//         setDriverOptions([
//           { value: "3", label: "Rahul Sharma" },
//           { value: "1", label: "M.S. Dhoni" },
//           { value: "2", label: "Jadeja" },
//         ]);
//       }
//     };
//     fetchDrivers();
//   }, []);

//   const handleVehicleChange = (value) => {
//     const selectedVehicle = vehicleOptions.find((v) => v.value === value);
//     if (selectedVehicle) {
//       form.setValues({
//         vehicleId: value,
//         vehicleNumber: selectedVehicle.number,
//         vehicleName: selectedVehicle.name,
//         vehicleType: selectedVehicle.type,
//       });
//     }
//   };

//   const handleSubmit = async (values) => {
//     setLoading(true);
//     try {
//       // Format date-time to match API format (e.g., "2025-04-12T10:00:00")
//       const formatDateTime = (date) => {
//         if (!date) return null;
//         return date.toISOString().slice(0, 19); // e.g., "2025-04-12T10:00:00"
//       };

//       // Validate driverId
//       const driverId = parseInt(values.driverId);
//       if (isNaN(driverId)) {
//         throw new Error("Driver ID is invalid");
//       }

//       const scheduleData = {
//         vehicle: {
//           acquisitionId: parseInt(values.vehicleId), // Use acquisitionId
//         },
//         driver: {
//           id: driverId,
//         },
//         typeOfCargo: values.typeOfCargo,
//         pickupAddress: values.pickupAddress,
//         deliveryAddress: values.deliveryAddress,
//         startDateTime: formatDateTime(values.startDateTime),
//         endDateTime: formatDateTime(values.endDateTime),
//         status: values.status.toUpperCase(),
//       };

//       console.log("Submitting payload:", scheduleData);

//       const response = await axios.post(
//         "http://localhost:9090/carrier/schedules",
//         scheduleData,
//         {
//           headers: {
//             "Content-Type": "application/json",
//           },
//         }
//       );

//       console.log("API Response:", response.data);
//       notifications.show({
//         message: "Schedule created successfully!",
//         color: "green",
//       });

//       form.reset();
//     } catch (error) {
//       console.error("Submission Error:", error.response?.data || error.message);
//       notifications.show({
//         message:
//           error.response?.data?.message ||
//           error.message ||
//           "Failed to create schedule. Please try again.",
//         color: "red",
//       });
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <Box p="md" style={{ maxWidth: "600px", margin: "auto" }}>
//       <form onSubmit={form.onSubmit(handleSubmit)}>
//         <Grid gutter="md">
//           <Grid.Col span={6}>
//             <Select
//               label="Vehicle Number"
//               placeholder="Select Vehicle Number"
//               data={vehicleOptions}
//               {...form.getInputProps("vehicleId")}
//               onChange={handleVehicleChange}
//               required
//             />
//           </Grid.Col>

//           <Grid.Col span={6}>
//             <TextInput
//               label="Vehicle Name"
//               placeholder="Select Vehicle Number to auto-fill"
//               {...form.getInputProps("vehicleName")}
//               disabled
//               required
//             />
//           </Grid.Col>

//           <Grid.Col span={6}>
//             <TextInput
//               label="Vehicle Type"
//               placeholder="Select Vehicle Number to auto-fill"
//               {...form.getInputProps("vehicleType")}
//               disabled
//               required
//             />
//           </Grid.Col>

//           <Grid.Col span={6}>
//             <Select
//               label="Driver Name"
//               placeholder="Select Driver Name"
//               data={driverOptions}
//               {...form.getInputProps("driverId")}
//               required
//             />
//           </Grid.Col>

//           <Grid.Col span={6}>
//             <TextInput
//               label="Type of Cargo"
//               placeholder="Enter Type of Cargo"
//               {...form.getInputProps("typeOfCargo")}
//               required
//             />
//           </Grid.Col>

//           <Grid.Col span={6}>
//             <DateTimePicker
//               label="Start Date and Time"
//               placeholder="Select Start Date"
//               icon={<IconCalendar size={18} />}
//               {...form.getInputProps("startDateTime")}
//               required
//             />
//           </Grid.Col>

//           <Grid.Col span={6}>
//             <DateTimePicker
//               label="End Date and Time"
//               placeholder="Select End Date"
//               icon={<IconCalendar size={18} />}
//               {...form.getInputProps("endDateTime")}
//               required
//             />
//           </Grid.Col>

//           <Grid.Col span={6}>
//             <TextInput
//               label="Pickup Address"
//               placeholder="Enter Pickup Address"
//               {...form.getInputProps("pickupAddress")}
//               required
//             />
//           </Grid.Col>

//           <Grid.Col span={6}>
//             <TextInput
//               label="Delivery Address"
//               placeholder="Enter Delivery Address"
//               {...form.getInputProps("deliveryAddress")}
//               required
//             />
//           </Grid.Col>

//           <Grid.Col span={6}>
//             <Select
//               label="Status"
//               placeholder="Select Status"
//               data={[
//                 { value: "Scheduled", label: "Scheduled" },
//                 { value: "In Transit", label: "In Transit" },
//                 { value: "Completed", label: "Completed" },
//                 { value: "Cancelled", label: "Cancelled" },
//               ]}
//               {...form.getInputProps("status")}
//               required
//             />
//           </Grid.Col>

//           <Grid.Col span={4} style={{ textAlign: "center" }}>
//             <Button type="submit" fullWidth loading={loading}>
//               Submit
//             </Button>
//           </Grid.Col>
//         </Grid>
//       </form>
//     </Box>
//   );
// };

// export default ScheduledForm;





// import React, { useEffect, useState } from "react";
// import { TextInput, Select, Button, Grid, Box } from "@mantine/core";
// import { DateTimePicker } from "@mantine/dates";
// import { IconCalendar } from "@tabler/icons-react";
// import { useForm } from "@mantine/form";
// import axios from "axios";
// import { notifications } from "@mantine/notifications";

// // Define a prop to receive a function that will trigger data refetching
// const ScheduledForm = ({ onScheduleCreated }) => {
//   // State to store vehicle options fetched from the API
//   const [vehicleOptions, setVehicleOptions] = useState([]);
//   // State to store driver options fetched from the API
//   const [driverOptions, setDriverOptions] = useState([]);
//   // State to manage the loading state during API calls
//   const [loading, setLoading] = useState(false);
//   // Initialize the form using Mantine's useForm hook
//   const form = useForm({
//     // Define the initial values for the form fields
//     initialValues: {
//       vehicleId: "",
//       vehicleNumber: "",
//       vehicleName: "",
//       vehicleType: "",
//       driverId: "",
//       typeOfCargo: "",
//       pickupAddress: "",
//       deliveryAddress: "",
//       startDateTime: null,
//       endDateTime: null,
//       status: "",
//       orderId: "", // Field for the auto-generated Order ID
//       tripId: "",   // Field for the auto-generated Trip ID
//     },
//     // Define validation rules for each form field
//     validate: {
//       vehicleId: (value) => (value ? null : "Vehicle is required"),
//       vehicleNumber: (value) => (value ? null : "Vehicle number is required"),
//       vehicleName: (value) => (value ? null : "Vehicle name is required"),
//       vehicleType: (value) => (value ? null : "Vehicle type is required"),
//       driverId: (value) =>
//         value && !isNaN(parseInt(value)) ? null : "A valid driver is required",
//       typeOfCargo: (value) => (value ? null : "Type of cargo is required"),
//       pickupAddress: (value) => (value ? null : "Pickup address is required"),
//       deliveryAddress: (value) => (value ? null : "Delivery address is required"),
//       startDateTime: (value) => (value ? null : "Start date and time is required"),
//       endDateTime: (value) => (value ? null : "End date and time is required"),
//       status: (value) => (value ? null : "Status is required"),
//       orderId: (value) => (value ? null : "Order ID is required"),
//       tripId: (value) => (value ? null : "Trip ID is required"),
//     },
//   });

//   // useEffect hook to fetch vehicle details when the component mounts
//   useEffect(() => {
//     const fetchVehicles = async () => {
//       try {
//         const response = await axios.get("http://localhost:9090/carrier/vehicles");
//         const vehicles = response.data.map((vehicle) => ({
//           value: vehicle.acquisitionId.toString(),
//           label: vehicle.vehicleNumber,
//           number: vehicle.vehicleNumber,
//           name: vehicle.vehicleName,
//           type: vehicle.vehicleType,
//         }));
//         setVehicleOptions(vehicles);
//       } catch (error) {
//         console.error("Failed to fetch vehicles:", error);
//         notifications.show({
//           message: "Failed to load vehicles. Using default options.",
//           color: "red",
//         });
//         setVehicleOptions([
//           { value: "54", label: "Mh126289", number: "Mh126289", name: "Tata Ace", type: "Mini Truck" },
//           { value: "1", label: "MH12AB1234", number: "MH12AB1234", name: "Truck A", type: "Truck" },
//           { value: "2", label: "DL09CD5678", number: "DL09CD5678", name: "Van B", type: "Van" },
//         ]);
//       }
//     };
//     fetchVehicles();
//   }, []); // Empty dependency array ensures this runs only once

//   // useEffect hook to fetch driver details when the component mounts
//   useEffect(() => {
//     const fetchDrivers = async () => {
//       try {
//         const response = await axios.get("http://localhost:9090/carrier/drivers");
//         const drivers = response.data.map((driver) => ({
//           value: driver.id.toString(),
//           label: driver.driverName,
//         }));
//         setDriverOptions(drivers);
//       } catch (error) {
//         console.error("Failed to fetch drivers:", error);
//         notifications.show({
//           message: "Failed to load drivers. Using default options.",
//           color: "red",
//         });
//         setDriverOptions([
//           { value: "3", label: "Rahul Sharma" },
//           { value: "1", label: "M.S. Dhoni" },
//           { value: "2", label: "Jadeja" },
//         ]);
//       }
//     };
//     fetchDrivers();
//   }, []); // Empty dependency array ensures this runs only once

//   // Function to handle changes in the vehicle selection
//   const handleVehicleChange = (value) => {
//     const selectedVehicle = vehicleOptions.find((v) => v.value === value);
//     if (selectedVehicle) {
//       form.setValues({
//         vehicleId: value,
//         vehicleNumber: selectedVehicle.number,
//         vehicleName: selectedVehicle.name,
//         vehicleType: selectedVehicle.type,
//       });
//     }
//   };

//   // Function to fetch a new Order ID from the backend
//   const fetchNewOrderId = async () => {
//     try {
//       const response = await axios.get("http://localhost:9090/carrier/orders/generate-id");
//       form.setFieldValue("orderId", response.data.orderId);
//     } catch (error) {
//       console.error("Failed to fetch Order ID:", error);
//       // notifications.show({
//       //   message: "Failed to generate Order ID.",
//       //   color: "red",
//       // });
//       form.setFieldValue("orderId", `TEMP_ORD_${Date.now()}`);
//     }
//   };

//   // Function to fetch a new Trip ID from the backend
//   const fetchNewTripId = async () => {
//     try {
//       const response = await axios.get("http://localhost:9090/carrier/trips/generate-id");
//       form.setFieldValue("tripId", response.data.tripId);
//     } catch (error) {
//       console.error("Failed to fetch Trip ID:", error);
//       // notifications.show({
//       //   message: "Failed to generate Trip ID.",
//       //   color: "red",
//       // });
//       form.setFieldValue("tripId", `TEMP_TRIP_${Date.now()}`);
//     }
//   };

//   // useEffect to fetch initial Order ID and Trip ID when the component mounts
//   useEffect(() => {
//     fetchNewOrderId();
//     fetchNewTripId();
//   }, []); // Empty dependency array ensures this runs only once

//   // Asynchronous function to handle form submission
//   const handleSubmit = async (values) => {
//     setLoading(true); // Set loading state to true
//     try {
//       // Function to format the DateTime object to the API format
//       const formatDateTime = (date) => {
//         if (!date) return null;
//         return date.toISOString().slice(0, 19); // Returns "YYYY-MM-DDTHH:mm:ss" format
//       };

//       // Parse the driverId to ensure it's an integer
//       const driverId = parseInt(values.driverId);
//       if (isNaN(driverId)) {
//         throw new Error("Driver ID is invalid");
//       }

//       // Prepare the data payload for the API request
//       const scheduleData = {
//         orderId: values.orderId,
//         tripId: values.tripId,
//         vehicle: {
//           acquisitionId: parseInt(values.vehicleId),
//         },
//         driver: {
//           id: driverId,
//         },
//         typeOfCargo: values.typeOfCargo,
//         pickupAddress: values.pickupAddress,
//         deliveryAddress: values.deliveryAddress,
//         startDateTime: formatDateTime(values.startDateTime),
//         endDateTime: formatDateTime(values.endDateTime),
//         status: values.status.toUpperCase(), // Convert status to uppercase
//       };

//       console.log("Submitting payload:", scheduleData);

//       // Send a POST request to the API endpoint to create a new schedule
//       const response = await axios.post(
//         "http://localhost:9090/carrier/schedules",
//         scheduleData,
//         {
//           headers: {
//             "Content-Type": "application/json",
//           },
//         }
//       );

//       console.log("API Response:", response.data);
//       notifications.show({
//         message: "Schedule created successfully!",
//         color: "green",
//       });

//       form.reset(); // Reset the form after successful submission
//       if (onScheduleCreated) {
//         onScheduleCreated(); // Call the prop function to trigger data refetch in the table
//       }
//       // Fetch new Order and Trip IDs for the next form submission
//       fetchNewOrderId();
//       fetchNewTripId();
//     } catch (error) {
//       console.error("Submission Error:", error.response?.data || error.message);
//       notifications.show({
//         message:
//           error.response?.data?.message ||
//           error.message ||
//           "Failed to create schedule. Please try again.",
//         color: "red",
//       });
//     } finally {
//       setLoading(false); // Set loading state back to false
//     }
//   };

//   // Render the form
//   return (
//     <Box p="md" style={{ maxWidth: "600px", margin: "auto" }}>
//       <form onSubmit={form.onSubmit(handleSubmit)}>
//         <Grid gutter="md">
//           {/* <Grid.Col span={6}>
//             <TextInput
//               label="Order ID"
//               placeholder="Auto-generated"
//               {...form.getInputProps("orderId")}
//               readOnly // Make the field read-only as it's auto-generated
//             />
//           </Grid.Col> */}

//           {/* <Grid.Col span={6}>
//             <TextInput
//               label="Trip ID"
//               placeholder="Auto-generated"
//               {...form.getInputProps("tripId")}
//               readOnly // Make the field read-only as it's auto-generated
//             />
//           </Grid.Col> */}

//           <Grid.Col span={6}>
//             <Select
//               label="Vehicle Number"
//               placeholder="Select Vehicle Number"
//               data={vehicleOptions}
//               {...form.getInputProps("vehicleId")}
//               onChange={handleVehicleChange}
//               required
//             />
//           </Grid.Col>

//           <Grid.Col span={6}>
//             <TextInput
//               label="Vehicle Name"
//               placeholder="Select Vehicle Number to auto-fill"
//               {...form.getInputProps("vehicleName")}
//               disabled
//               required
//             />
//           </Grid.Col>

//           <Grid.Col span={6}>
//             <TextInput
//               label="Vehicle Type"
//               placeholder="Select Vehicle Number to auto-fill"
//               {...form.getInputProps("vehicleType")}
//               disabled
//               required
//             />
//           </Grid.Col>

//           <Grid.Col span={6}>
//             <Select
//               label="Driver Name"
//               placeholder="Select Driver Name"
//               data={driverOptions}
//               {...form.getInputProps("driverId")}
//               required
//             />
//           </Grid.Col>

//           <Grid.Col span={6}>
//             <TextInput
//               label="Type of Cargo"
//               placeholder="Enter Type of Cargo"
//               {...form.getInputProps("typeOfCargo")}
//               required
//             />
//           </Grid.Col>

//           <Grid.Col span={6}>
//             <DateTimePicker
//               label="Start Date and Time"
//               placeholder="Select Start Date"
//               icon={<IconCalendar size={18} />}
//               {...form.getInputProps("startDateTime")}
//               required
//             />
//           </Grid.Col>

//           <Grid.Col span={6}>
//             <DateTimePicker
//               label="End Date and Time"
//               placeholder="Select End Date"
//               icon={<IconCalendar size={18} />}
//               {...form.getInputProps("endDateTime")}
//               required
//             />
//           </Grid.Col>

//           <Grid.Col span={6}>
//             <TextInput
//               label="Pickup Address"
//               placeholder="Enter Pickup Address"
//               {...form.getInputProps("pickupAddress")}
//               required
//             />
//           </Grid.Col>

//           <Grid.Col span={6}>
//             <TextInput
//               label="Delivery Address"
//               placeholder="Enter Delivery Address"
//               {...form.getInputProps("deliveryAddress")}
//               required
//             />
//           </Grid.Col>

//           <Grid.Col span={6}>
//             <Select
//               label="Status"
//               placeholder="Select Status"
//               data={[
//                 { value: "SCHEDULED", label: "Scheduled" },
//                 // { value: "IN TRANSIT", label: "In Transit" },
//                 { value: "COMPLETED", label: "Completed" },
//                 { value: "CANCELLED", label: "Cancelled" },
//               ]}
//               {...form.getInputProps("status")}
//               required
//             />
//           </Grid.Col>

//           <Grid.Col span={4} style={{ textAlign: "center" }}>
//             <Button type="submit" fullWidth loading={loading}>
//               Submit
//             </Button>
//           </Grid.Col>
//         </Grid>
//       </form>
//     </Box>
//   );
// };

// export default ScheduledForm;

import React, { useEffect, useState } from "react";
import { TextInput, Select, Button, Grid, Box } from "@mantine/core";
import { DateTimePicker } from "@mantine/dates";
import { IconCalendar } from "@tabler/icons-react";
import { useForm } from "@mantine/form";
import axios from "axios";
import { notifications } from "@mantine/notifications";

// Added `onClose` prop to close the modal after submission
const ScheduledForm = ({ onScheduleCreated, onClose }) => {
  const [vehicleOptions, setVehicleOptions] = useState([]);
  const [driverOptions, setDriverOptions] = useState([]);
  const [loading, setLoading] = useState(false);
  const TOKEN = localStorage.getItem('authToken')

  const form = useForm({
    initialValues: {
      vehicleId: "",
      vehicleNumber: "",
      vehicleName: "",
      vehicleType: "",
      driverId: "",
      typeOfCargo: "",
      pickupAddress: "",
      deliveryAddress: "",
      startDateTime: null,
      endDateTime: null,
      status: "",
      orderId: "",
      tripId: "",
    },
    validate: {
      vehicleId: (value) => (value ? null : "Vehicle is required"),
      vehicleNumber: (value) => (value ? null : "Vehicle number is required"),
      vehicleName: (value) => (value ? null : "Vehicle name is required"),
      vehicleType: (value) => (value ? null : "Vehicle type is required"),
      driverId: (value) =>
        value && !isNaN(parseInt(value)) ? null : "A valid driver is required",
      typeOfCargo: (value) => (value ? null : "Type of cargo is required"),
      pickupAddress: (value) => (value ? null : "Pickup address is required"),
      deliveryAddress: (value) => (value ? null : "Delivery address is required"),
      startDateTime: (value) => (value ? null : "Start date and time is required"),
      endDateTime: (value) => (value ? null : "End date and time is required"),
      status: (value) => (value ? null : "Status is required"),
      orderId: (value) => (value ? null : "Order ID is required"),
      tripId: (value) => (value ? null : "Trip ID is required"),
    },
  });

  useEffect(() => {
    const fetchVehicles = async () => {
      try {
        const response = await axios.get("http://localhost:9090/carrier/vehicles");
        // const response = await axios.get("http://localhost:9090/carrier/vehicles/all");
        const vehicles = response.data.map((vehicle) => ({
          value: vehicle.acquisitionId.toString(),
          label: vehicle.vehicleNumber,
          number: vehicle.vehicleNumber,
          name: vehicle.vehicleName,
          type: vehicle.vehicleType,
        }));
        setVehicleOptions(vehicles);
      } catch (error) {
        console.error("Failed to fetch vehicles:", error);
        notifications.show({
          message: "Failed to load vehicles. Using default options.",
          color: "red",
        });
        setVehicleOptions([
          { value: "54", label: "Mh126289", number: "Mh126289", name: "Tata Ace", type: "Mini Truck" },
          { value: "1", label: "MH12AB1234", number: "MH12AB1234", name: "Truck A", type: "Truck" },
          { value: "2", label: "DL09CD5678", number: "DL09CD5678", name: "Van B", type: "Van" },
        ]);
      }
    };
    fetchVehicles();
  }, []);

  useEffect(() => {
    const fetchDrivers = async () => {
      try {
        const response = await axios.get("http://localhost:9090/carrier/drivers");
        // const response = await axios.get("http://localhost:9090/carrier/drivers/all");
        const drivers = response.data.map((driver) => ({
          value: driver.id.toString(),
          label: driver.driverName,
        }));
        setDriverOptions(drivers);
      } catch (error) {
        console.error("Failed to fetch drivers:", error);
        notifications.show({
          message: "Failed to load drivers. Using default options.",
          color: "red",
        });
        setDriverOptions([
          { value: "3", label: "Rahul Sharma" },
          { value: "1", label: "M.S. Dhoni" },
          { value: "2", label: "Jadeja" },
        ]);
      }
    };
    fetchDrivers();
  }, []);

  const handleVehicleChange = (value) => {
    const selectedVehicle = vehicleOptions.find((v) => v.value === value);
    if (selectedVehicle) {
      form.setValues({
        vehicleId: value,
        vehicleNumber: selectedVehicle.number,
        vehicleName: selectedVehicle.name,
        vehicleType: selectedVehicle.type,
      });
    }
  };

  const fetchNewOrderId = async () => {
    try {
      const response = await axios.get("http://localhost:9090/carrier/orders/generate-id");
      form.setFieldValue("orderId", response.data.orderId);
    } catch (error) {
      form.setFieldValue("orderId", `TEMP_ORD_${Date.now()}`);
    }
  };

  const fetchNewTripId = async () => {
    try {
      const response = await axios.get("http://localhost:9090/carrier/trips/generate-id");
      form.setFieldValue("tripId", response.data.tripId);
    } catch (error) {
      form.setFieldValue("tripId", `TEMP_TRIP_${Date.now()}`);
    }
  };

  useEffect(() => {
    fetchNewOrderId();
    fetchNewTripId();
  }, []);

  const handleSubmit = async (values) => {
    setLoading(true);
    try {
      const formatDateTime = (date) => {
        if (!date) return null;
        return date.toISOString().slice(0, 19);
      };

      const driverId = parseInt(values.driverId);
      if (isNaN(driverId)) throw new Error("Driver ID is invalid");

      const scheduleData = {
        orderId: values.orderId,
        tripId: values.tripId,
        vehicle: {
          acquisitionId: parseInt(values.vehicleId),
        },
        driver: {
          id: driverId,
        },
        typeOfCargo: values.typeOfCargo,
        pickupAddress: values.pickupAddress,
        deliveryAddress: values.deliveryAddress,
        startDateTime: formatDateTime(values.startDateTime),
        endDateTime: formatDateTime(values.endDateTime),
        status: values.status.toUpperCase(),
      };

      const response = await axios.post(
        "http://localhost:9090/carrier/schedules",
        scheduleData,
        {
          headers: {
            "Content-Type": "application/json",
            'Authorization': `Bearer ${TOKEN}`
            // Authorization: `Bearer ${TOKEN}`,
          },
        }
      );

      notifications.show({
        message: "Schedule created successfully!",
        color: "green",
      });

      form.reset();
      fetchNewOrderId();
      fetchNewTripId();

      // 👇 Automatically close the modal
      if (onClose) onClose();

      if (onScheduleCreated) onScheduleCreated();
    } catch (error) {
      notifications.show({
        message:
          error.response?.data?.message ||
          error.message ||
          "Failed to create schedule. Please try again.",
        color: "red",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box p="md" style={{ maxWidth: "600px", margin: "auto" }}>
      <form onSubmit={form.onSubmit(handleSubmit)}>
        <Grid gutter="md">
          <Grid.Col span={6}>
            <Select
              label="Vehicle Number"
              placeholder="Select Vehicle Number"
              data={vehicleOptions}
              {...form.getInputProps("vehicleId")}
              onChange={handleVehicleChange}
              required
            />
          </Grid.Col>

          <Grid.Col span={6}>
            <TextInput
              label="Vehicle Name"
              placeholder="Select Vehicle Number to auto-fill"
              {...form.getInputProps("vehicleName")}
              disabled
              required
            />
          </Grid.Col>

          <Grid.Col span={6}>
            <TextInput
              label="Vehicle Type"
              placeholder="Select Vehicle Number to auto-fill"
              {...form.getInputProps("vehicleType")}
              disabled
              required
            />
          </Grid.Col>

          <Grid.Col span={6}>
            <Select
              label="Driver Name"
              placeholder="Select Driver Name"
              data={driverOptions}
              {...form.getInputProps("driverId")}
              required
            />
          </Grid.Col>

          <Grid.Col span={6}>
            <TextInput
              label="Type of Cargo"
              placeholder="Enter Type of Cargo"
              {...form.getInputProps("typeOfCargo")}
              required
            />
          </Grid.Col>

          <Grid.Col span={6}>
            <DateTimePicker
              label="Start Date and Time"
              placeholder="Select Start Date"
              icon={<IconCalendar size={18} />}
              {...form.getInputProps("startDateTime")}
              required
            />
          </Grid.Col>

          <Grid.Col span={6}>
            <DateTimePicker
              label="End Date and Time"
              placeholder="Select End Date"
              icon={<IconCalendar size={18} />}
              {...form.getInputProps("endDateTime")}
              required
            />
          </Grid.Col>

          <Grid.Col span={6}>
            <TextInput
              label="Pickup Address"
              placeholder="Enter Pickup Address"
              {...form.getInputProps("pickupAddress")}
              required
            />
          </Grid.Col>

          <Grid.Col span={6}>
            <TextInput
              label="Delivery Address"
              placeholder="Enter Delivery Address"
              {...form.getInputProps("deliveryAddress")}
              required
            />
          </Grid.Col>

          <Grid.Col span={6}>
            <Select
              label="Status"
              placeholder="Select Status"
              data={[
                { value: "SCHEDULED", label: "Scheduled" },
                { value: "COMPLETED", label: "Completed" },
                { value: "CANCELLED", label: "Cancelled" },
              ]}
              {...form.getInputProps("status")}
              required
            />
          </Grid.Col>

          <Grid.Col span={4} style={{ textAlign: "center" }}>
            <Button type="submit" fullWidth loading={loading}>
              Submit
            </Button>
          </Grid.Col>
        </Grid>
      </form>
    </Box>
  );
};

export default ScheduledForm;
  