import React, { useState } from "react";
import { Button, Modal, Tabs, Title, Box, Flex } from "@mantine/core";
import ActiveTripsTable from "../../../Components/Table/ActiveTripsTable/ActiveTripsTable";
import CompletedTripsTable from "../../../Components/Table/CompletedTripsTable/CompletedTripsTable";
import { useDisclosure } from "@mantine/hooks";
import FuelManagement from "../../CarrierModule/FleetManagement/FuelManagement";
import ScheduledTripsTable from "../../../Components/Table/ScheduledTripsTable/ScheduledTripsTable";
import PageHeader from "../../../Components/PageHeader/PageHeader";
import ScheduledForm from "../../../Components/Forms/TripManagementForm/ScheduledForm";

const TripManagement = () => {
  const [opened, { open, close }] = useDisclosure(false);
  const [hideheader, sethideheader] = useState(true);
  const [scheduledModalOpened, { open: openScheduledModal, close: closeScheduledModal }] = useDisclosure(false);


  return (
    <Box style={{ width: "100%", padding: "20px" }}>
      <PageHeader title="Trip Management" withActions={true} />
      <br />
      {/* <ScheduleTripForm /> */}

      {/* Tabs for Active and Completed Trips */}
      <Tabs defaultValue="schedule-trips" style={{ width: "100%" }}>
        <Flex align={"center"} justify={"space-between"}>
          <Tabs.List>
            <Tabs.Tab value="schedule-trips">Scheduled Trips</Tabs.Tab>
            <Tabs.Tab value="active-trips">Active Trips</Tabs.Tab>
            <Tabs.Tab value="completed-trips">Completed Trips</Tabs.Tab>
          </Tabs.List>

          <Button onClick={openScheduledModal}>Scheduled Trip</Button>

          {/* <Button onClick={open}>Scheduled Form</Button> */}
        </Flex>

        <Tabs.Panel value="schedule-trips" pt="xs" style={{ width: "100%" }}>
          <ScheduledTripsTable />
        </Tabs.Panel>
        <Tabs.Panel value="active-trips" pt="xs" style={{ width: "100%" }}>
          <ActiveTripsTable />
        </Tabs.Panel>
        <Tabs.Panel value="completed-trips" pt="xs" style={{ width: "100%" }}>
          <CompletedTripsTable />
        </Tabs.Panel>
      </Tabs>
      {/* <TripAnalytics /> */}
      <Modal
        size={"100%"}
        opened={opened}
        onClose={close}
        centered
        title={"Manage Fuel"}
      >
        {/* Modal content */}
        <FuelManagement hideheader={hideheader} />
      </Modal>

      {/* <Modal
        size={"40%"}
        opened={scheduledModalOpened}
        onClose={closeScheduledModal}
        centered
        title={"Scheduled Trip"}
      >
        <ScheduledForm />
      </Modal> */}
      <Modal
        size={"40%"}
        opened={scheduledModalOpened}
        onClose={closeScheduledModal}
        centered
        title={"Scheduled Trip"}
      >
        <ScheduledForm onClose={closeScheduledModal} />
      </Modal>

    </Box>
  );
};

export default TripManagement;
