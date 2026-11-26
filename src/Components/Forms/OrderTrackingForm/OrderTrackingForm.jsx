// import React, { useEffect, useState } from "react";
// import { Button, Grid, TextInput, Select, Modal } from "@mantine/core";
// import { useDisclosure } from "@mantine/hooks";
// import { useForm } from "@mantine/form";

// const OrderTrackingForm = () => {
//   const [opened, { open, close }] = useDisclosure(false);
//   const [vehicleNumbers, setVehicleNumbers] = useState([]);
//   const [error, setError] = useState(null);

//   useEffect(() => {
//     // Example static data for vehicle numbers
//     const staticVehicleNumbers = [
//       { value: "1234", label: "1234" },
//       { value: "5678", label: "5678" },
//       { value: "9101", label: "9101" },
//     ];
//     setVehicleNumbers(staticVehicleNumbers);
//   }, []);

//   const form = useForm({
//     initialValues: {
//       vehicleName: "",
//       vehicleType: "",
//       status: "",
//       assignedDriver: "",
//       startLocation: "",
//       deliveryLocation: "",
//       vehicleAcquisitionDisposal: {
//       vehicleNumber: "",
//       },
//     },
//     validate: {
//       vehicleName: (value) =>
//         value.length < 2 ? "Vehicle Name must have at least 2 characters" : null,
//       vehicleNumber: (value) => (value ? null : "Please select a Vehicle Number"),
//       vehicleType: (value) => (value ? null : "Please select a Vehicle Type"),
//       status: (value) =>
//         value.length >= 2 ? null : "Status must have at least 2 characters",
//       assignedDriver: (value) =>
//         value.length >= 2 ? null : "Driver must have at least 2 characters",
//       startLocation: (value) =>
//         value.length >= 3 ? null : "Enter a valid Start Location",
//       deliveryLocation: (value) =>
//         value.length >= 3 ? null : "Enter a valid Delivery Location",
//     },
//   });

//   const handleSubmit = (values) => {
//     console.log("Submitted values:", values);
//     form.reset();
//     close();
//     alert("Vehicle tracking information recorded successfully.");
//   };

//   return (
//     <>
//       <Button mb={20} onClick={open}>Add Order Status</Button>
//       <Modal opened={opened} onClose={close} title="Add Vehicle Status" size="lg"  zIndex={10000}>
//         {error && <div style={{ color: "red" }}>{error}</div>}
//         <form onSubmit={form.onSubmit(handleSubmit)}>
//           <Grid>
//             <Grid.Col span={6}>
//               <Select
//                 label="Vehicle Number"
//                 placeholder="Select Vehicle Number"
//                 data={vehicleNumbers}
//                 {...form.getInputProps("vehicleNumber")}
//                 required
//               />
//             </Grid.Col>
//             <Grid.Col span={6}>
//               <TextInput
//                 label="Vehicle Name"
//                 placeholder="Enter Vehicle Name"
//                 {...form.getInputProps("vehicleName")}
//               />
//             </Grid.Col>
//             <Grid.Col span={6}>
//               <TextInput
//                 label="Vehicle Type"
//                 placeholder="Enter Vehicle Type"
//                 {...form.getInputProps("vehicleType")}
//               />
//             </Grid.Col>
//             <Grid.Col span={6}>
//               <Select 
//                 label="Status"
//                 placeholder="Enter Status"
//                 data={["enroute","available","out of service"]}
//                 {...form.getInputProps("status")}
//                 allowDeselect={false}
//               />
//             </Grid.Col>
//             <Grid.Col span={6}>
//               <TextInput
//                 label="Assigned Driver"
//                 placeholder="Enter Driver"
//                 {...form.getInputProps("assignedDriver")}
//               />
//             </Grid.Col>
//             <Grid.Col span={6}>
//               <TextInput
//                 label="Start Location"
//                 placeholder="Enter Start Location"
//                 {...form.getInputProps("startLocation")}
//               />
//             </Grid.Col>
//             <Grid.Col span={12}>
//               <TextInput
//                 label="Delivery Location"
//                 placeholder="Enter Delivery Location"
//                 {...form.getInputProps("deliveryLocation")}
//               />
//             </Grid.Col>
//             <Grid.Col span={2}>
//               <Button type="submit" fullWidth>
//                 Submit
//               </Button>
//             </Grid.Col>
//           </Grid>
//         </form>
//       </Modal>
//     </>
//   );
// };

// export default OrderTrackingForm;
