import React, { useState,useEffect } from "react";
import { Modal, Button, Box, Container } from "@mantine/core";
import WarehouseManagerTable from "../../Components/Table/Shipments/WarehouseManagerTable";
import PageHeader from "../../Components/PageHeader/PageHeader";
import CreateWearHouseManagerForm from "../../Components/Forms/ShipperModule/AddEmployeeForm";
import WarehouseAddressForm from "../../Components/Forms/ShipperModule/WarehouseAddressForm";
import WarehouseAddressTable from "../../Components/Table/Shipments/WarehouseAddressTable"; // ✅ Import path for the table

const WearHouseDetails = () => {
  const [addEmployeeOpened, setAddEmployeeOpened] = useState(false);
  const [warehouseAddressOpened, setWarehouseAddressOpened] = useState(false);
  const [refreshTable, setRefreshTable] = useState(false);

  const handleRefresh = () => {
    // Toggle to force refresh
    setRefreshTable(prev => !prev);
  };
    return (
    <Container fluid style={{ marginTop: "30px", width: "100%" }}>
      <PageHeader title="Employee Details" withActions={true} />

      <Box
        style={{
          display: "flex",
          justifyContent: "flex-start",
          gap: "20px",
          marginTop: "20px",
        }}
      >
        <Button onClick={() => setAddEmployeeOpened(true)}>Add Employee</Button>
        <Button onClick={() => setWarehouseAddressOpened(true)}>
          Add Warehouse Address
        </Button>
      </Box>

      {/* Employee Table */}
      <Box mt={20}>
        <WarehouseManagerTable />
      </Box>

      {/* Warehouse Address Table */}
      <Box mt={40}>
        <WarehouseAddressTable  refreshTrigger={refreshTable}/> {/* ✅ Directly render the table here */}
      </Box>

      {/* Modal: Add Employee */}
      <Modal
        size="600px"
        opened={addEmployeeOpened}
        onClose={() => setAddEmployeeOpened(false)}
        title="Add Employee"
        centered
      >
        <CreateWearHouseManagerForm onClose={() => setAddEmployeeOpened(false)}/>
      </Modal>

      {/* Modal: Warehouse Address (Form only) */}
      <Modal
        size="600px"
        opened={warehouseAddressOpened}
        onClose={() => setWarehouseAddressOpened(false)}
        title="Warehouse Address"
        centered
        styles={{
          content: {
            alignSelf: "flex-end",
          },
        }}
      >
        <WarehouseAddressForm onClose={() => setWarehouseAddressOpened(false)} onSuccess={handleRefresh}/>
      </Modal>
    </Container>
  );
};

export default WearHouseDetails;
