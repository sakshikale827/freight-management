import React, { useState, useEffect } from "react";
import {
  Modal,
  Button,
  TextInput,
  Box,
  Tabs,
  Loader,
  Grid,
  Select,
} from "@mantine/core";
import CollapseTable from "../CollapseTable/CollapseTable";
import SearchFilterSort from "../../SearchAndFilters/SearchAndFilters";

const VehicleStatusTable = ({ elements }) => {
  ''
  const [activeTab, setActiveTab] = useState("all");
  const [sortedData, setSortedData] = useState(elements);
  const [viewModalOpened, setViewModalOpened] = useState(false);
  const [editModalOpened, setEditModalOpened] = useState(false);
  const [currentEditData, setCurrentEditData] = useState(null);
  const [sortField, setsortField] = useState("vehicleNumber");
  const [filterOptions, setfilterOptions] = useState([
    { value: "", label: "All" },
    { value: 'vehicleNumber', label: 'Vehicle Number' },
    { value: 'vehicleName', label: 'Vehicle Name' },
    { value: 'vehicleType', label: 'Vehicle Type' },
    { value: 'status', label: 'Status' },
  ]);

  useEffect(() => {
    setSortedData(elements);
  }, [elements]);

  const getVehiclesByStatus = (status) => {
    return elements.filter(
      (vehicle) => status === "all" || vehicle.status === status
    );
  };

  const columns = [
    { accessor: "vehicleNumber", label: "Vehicle Number" },
    { accessor: "vehicleName", label: "Vehicle Name" },
    { accessor: "vehicleType", label: "Vehicle Type" },
    { accessor: "status", label: "Status" },
    { accessor: "assignedDriver", label: "Assigned Driver" },
    { accessor: "startLocation", label: "Start Location" },
    { accessor: "deliveryLocation", label: "Delivery Location" },
    { label: "Actions", accessor: "actions" },
  ];

  const handleEdit = (id) => {
    const recordToEdit = elements.find((item) => item.id === id);
    setCurrentEditData(recordToEdit);
    setEditModalOpened(true);
  };

  const handleViewDetails = (id) => {
    console.log(`View details for vehicle with ID: ${id}`);
  };

  return (
    <Box>
      <Tabs
        defaultValue="all"
        active={activeTab}
        onTabChange={(tab) => setActiveTab(tab)}
      >
        <Tabs.List mb={20}>
          <Tabs.Tab value="all">All Statuses</Tabs.Tab>
          <Tabs.Tab value="enroute">Enroute</Tabs.Tab>
          <Tabs.Tab value="available">Available</Tabs.Tab>
          <Tabs.Tab value="out of service">Out of Service</Tabs.Tab>
        </Tabs.List>

        <SearchFilterSort
          elements={elements}
          setSortedData={setSortedData}
          filterOptions={filterOptions}
          sortField={sortField}
        />

        <Tabs.Panel value="all">
          <CollapseTable
            elements={sortedData}
            columns={columns}
            onEdit={handleEdit}
            onViewDetails={handleViewDetails}
          />
        </Tabs.Panel>

        <Tabs.Panel value="enroute">
          <CollapseTable
            elements={getVehiclesByStatus("enroute")}
            columns={columns}
            onEdit={handleEdit}
            onViewDetails={handleViewDetails}
          />
        </Tabs.Panel>

        <Tabs.Panel value="available">
          <CollapseTable
            elements={getVehiclesByStatus("available")}
            columns={columns}
            onEdit={handleEdit}
            onViewDetails={handleViewDetails}
          />
        </Tabs.Panel>

        <Tabs.Panel value="out of service">
          <CollapseTable
            elements={getVehiclesByStatus("out of service")}
            columns={columns}
            onEdit={handleEdit}
            onViewDetails={handleViewDetails}
          />
        </Tabs.Panel>
      </Tabs>

      {/* Edit Modal */}
      <Modal
        opened={editModalOpened}
        onClose={() => setEditModalOpened(false)}
        title="Edit Vehicle Disposal"
        size="lg"
        centered
      >
        {currentEditData && (
          <form onSubmit={(e) => e.preventDefault()}>
            <Grid>
              <Grid.Col span={{ sm: 12, md: 6, lg: 6 }}>
                <TextInput
                  label="Vehicle Number"
                  value={currentEditData.vehicleNumber}
                  onChange={(e) =>
                    setCurrentEditData((prev) => ({
                      ...prev,
                      vehicleNumber: e.target.value,
                    }))
                  }
                  required
                />
              </Grid.Col>
              <Grid.Col span={{ sm: 12, md: 6, lg: 6 }}>
                <TextInput 
                  label="Vehicle Name"
                  value={currentEditData.vehicleName}
                  onChange={(e) =>
                    setCurrentEditData((prev) => ({
                      ...prev,
                      vehicleName: e.target.value,
                    }))
                  }
                  required
                />
              </Grid.Col>
            </Grid>
            <Grid>
              <Grid.Col span={{ sm: 12, md: 6, lg: 6 }}>
                <TextInput
                  label="Vehicle Type"
                  value={currentEditData.vehicleType}
                  onChange={(e) =>
                    setCurrentEditData((prev) => ({
                      ...prev,
                      vehicleType: e.target.value,
                    }))
                  }
                  required
                />
              </Grid.Col>
              <Grid.Col span={{ sm: 12, md: 6, lg: 6 }}>
                <Select
                  label="Status"
                  value={currentEditData.status}
                  data={["enroute", "available", "out of service"]}
                  onChange={(_value) =>
                    setCurrentEditData((prev) => ({
                      ...prev,
                      status: _value,
                    }))
                  }
                  required
                />
              </Grid.Col>
            </Grid>
            <Button mt="md" onClick={() => setEditModalOpened(false)}>
              Save Changes
            </Button>
          </form>
        )}
      </Modal>
    </Box>
  );
};

export default VehicleStatusTable;
