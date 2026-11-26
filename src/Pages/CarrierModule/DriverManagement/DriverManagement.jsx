// import React, { useState, useEffect } from "react";
// import {
//   Container,
//   Button,
//   Modal,
//   Flex,
//   Skeleton,
//   Grid,
//   GridCol,
//   ScrollArea,
//   Tabs,
// } from "@mantine/core";
// import PageHeader from "../../Components/PageHeader/PageHeader";
// import ExportButton from "../../Components/Button/ExportButton";
// import DriverManagementForm from "../../Components/Forms/DriverManagementForm";
// import config from "../../../config";
// import DriverTable from "../../Components/Table/DriverTable/DriverTable";
// import Scrollclasses from "../Dashboard/Demo.module.css";
// import classes from "./HeaderTabs.module.css";

// const DriverManagement = ({ setColor }) => {
//   const baseUrl = config.baseUrl;

//   const [opened, setOpened] = useState(false); // State to manage modal open/close
//   const [loading, setLoading] = useState(true); // Add loading state
//   // const [elements, setElements] = useState([]);

//   const [elements , setElements] = useState([]);

//   const tabs = ["Driver Table", "Add Driver"];

//   const setColors = (color) => {
//     setColor(color);
//   };
//   const handleAddDriverClick = () => {
//     setOpened(true); // Open the modal when button is clicked
//   };
//   const handleCloseModal = () => {
//     setOpened(false); // Close the modal when called
//   };

//   useEffect(() => {
//     fetchDriverDetails();
//   }, []);

//   /////////////  TO BE USED WITH THE REAL DATA   ///////////////////////
//   const fetchDriverDetails = () => {
//     setLoading(true); // Set loading to true when fetching starts
//     axios
//       .get(`${baseUrl}/fleet/drivers`)
//       .then((res) => {
//         setElements(res.data);
//         console.log(res.data);
//       })
//       .finally(() => {
//         setLoading(false); // Set loading to false when fetching completes
//       });
//   };

//   return (
//     <ScrollArea
//       className="pcdash"
//       w={"100%"}
//       h={"91vh"}
//       type="always"
//       offsetScrollbars
//       classNames={Scrollclasses}
//     >
//       <Container mt={30} size="md" style={{ maxWidth: "100%", width: "100%" }}>
//         <PageHeader title="Driver Management" withActions={true} />

//         <Tabs
//           defaultValue="Driver Table"
//           variant="outline"
//           visibleFrom="sm"
//           style={{ marginTop: "20px" }}
//           classNames={{
//             root: classes.tabs,
//             list: classes.tabsList,
//             tab: classes.tab,
//           }}
//         >
//           <Tabs.List>
//             {tabs.map((tab) => (
//               <Tabs.Tab value={tab} key={tab}>
//                 {tab}
//               </Tabs.Tab>
//             ))}
//           </Tabs.List>

//           <Tabs.Panel value="Driver Table">
//             {loading ? (
//               <>
//                 <Flex
//                   mt={20}
//                   style={{ width: "100%", justifyContent: "space-between" }}
//                 >
//                   <Skeleton height={35} mt={20} width="66%" />
//                   <Skeleton height={35} mt={20} width="15%" />
//                   <Skeleton height={35} mt={20} width="15%" />
//                 </Flex>
//                 <Skeleton height={25} mt={20} />
//                 <Flex
//                   style={{ width: "100%", justifyContent: "space-between" }}
//                 >
//                   <Skeleton height={25} mt={10} width="90%" />
//                   <Skeleton height={25} mt={10} circle />
//                   <Skeleton height={25} mt={10} circle />
//                   <Skeleton height={25} mt={10} circle />
//                 </Flex>
//                 <Flex
//                   style={{ width: "100%", justifyContent: "space-between" }}
//                 >
//                   <Skeleton height={25} mt={10} width="90%" />
//                   <Skeleton height={25} mt={10} circle />
//                   <Skeleton height={25} mt={10} circle />
//                   <Skeleton height={25} mt={10} circle />
//                 </Flex>
//                 <Flex
//                   style={{ width: "100%", justifyContent: "space-between" }}
//                 >
//                   <Skeleton height={25} mt={10} width="90%" />
//                   <Skeleton height={25} mt={10} circle />
//                   <Skeleton height={25} mt={10} circle />
//                   <Skeleton height={25} mt={10} circle />
//                 </Flex>
//               </>
//             ) : (
//               <DriverTable elements={elements} fetchDriverDetails={fetchDriverDetails} />
//             )}
//           </Tabs.Panel>

//           <Tabs.Panel value="Add Driver">
//             <DriverManagementForm
//               fetchDriverDetails={fetchDriverDetails}
//               handleCloseModal={handleCloseModal}
//             />
//           </Tabs.Panel>
//         </Tabs>
//         {/* <Grid>
//           <GridCol
//             span={12}
//             style={{ display: "flex", justifyContent: "space-between" }}
//           >
//             <Button
//               onClick={handleAddDriverClick}
//               style={{
//                 backgroundColor: "",
//                 color: "",
//                 fontSize: "16px",
//                 marginTop: "20px",
//               }}
//             >
//               Add Driver
//             </Button>
//             <div style={{ marginTop: "20px", paddingRight: "20px" }}>
//               <ExportButton data={elements} fileName="driver_data.xlsx" />
//             </div>
//           </GridCol>
//         </Grid> */}
//       </Container>
//     </ScrollArea>
//   );
// };

// export default DriverManagement;


import React, { useState } from "react";
import {
  Container,
  Skeleton,
  Flex,
  Tabs,
} from "@mantine/core";
// import PageHeader from "../../Components/PageHeader/PageHeader";
import DriverManagementForm from "../../../Components/Forms/DriverManagementForm/DriverManagementForm";
import DriverTable from "../../../Components/Table/DriverTable/DriverTable";
// import Scrollclasses from "../Dashboard/Demo.module.css";
import classes from "./HeaderTabs.module.css";
import PageHeader from "../../../Components/PageHeader/PageHeader";

const DriverManagement = ({ setColor }) => {
  const [loading, setLoading] = useState(false);
  const tabs = ["Driver Table", "Add Driver"];

  const setColors = (color) => {
    setColor(color);
  };

  return (
    <Container mt={30} size="md" style={{ maxWidth: "100%", width: "100%" }}>
      <PageHeader title="Driver Management" withActions={true} />

      <Tabs
        defaultValue="Driver Table"
        variant="outline"
        visibleFrom="sm"
        style={{ marginTop: "20px" }}
        classNames={{
          root: classes.tabs,
          list: classes.tabsList,
          tab: classes.tab,
        }}
      >
        <Tabs.List>
          {tabs.map((tab) => (
            <Tabs.Tab value={tab} key={tab}>
              {tab}
            </Tabs.Tab>
          ))}
        </Tabs.List>

        <Tabs.Panel value="Driver Table">
          {loading ? (
            <>
              <Flex
                mt={20}
                style={{ width: "100%", justifyContent: "space-between" }}
              >
                <Skeleton height={35} mt={20} width="66%" />
                <Skeleton height={35} mt={20} width="15%" />
                <Skeleton height={35} mt={20} width="15%" />
              </Flex>
              <Skeleton height={25} mt={20} />
            </>
          ) : (
            <DriverTable />
          )}
        </Tabs.Panel>

        <Tabs.Panel value="Add Driver">
          <DriverManagementForm />
        </Tabs.Panel>
      </Tabs>
    </Container>
  );
};

export default DriverManagement;
