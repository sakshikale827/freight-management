import { Paper, Tabs } from '@mantine/core';
import CloudServices from '../CloudServices/CloudServices';
import GoogleServices from '../GoogleServices/GoogleServices';

function Advance() {
  return (
    <Paper shadow="xs" padding="md" style={{ maxWidth: '100%', margin: '0 auto', height: '100vh' }}>
      <Tabs pt={10} pl={20} pr={20} defaultValue="service1">
        <Tabs.List>
          <Tabs.Tab value="service1">Cloud Services</Tabs.Tab>
          <Tabs.Tab value="service2">Google Services</Tabs.Tab>
          <Tabs.Tab value="service3">Service 3</Tabs.Tab>
        </Tabs.List>

        <Tabs.Panel value="service1">
          <CloudServices />
        </Tabs.Panel>

        <Tabs.Panel value="service2">
          <GoogleServices />
        </Tabs.Panel>

        <Tabs.Panel value="service3">
          <div style={{ marginTop: "100px", marginLeft: "40%" }}>Content for Service 3</div>
        </Tabs.Panel>
      </Tabs>
    </Paper>
  );
}

export default Advance;