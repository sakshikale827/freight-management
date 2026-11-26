import React, { useState } from 'react';
import { Container, Flex, Loader, Tabs } from '@mantine/core';
import ClaimsManagementForm from '../../../Components/Forms/Insurance/ClaimsManagementForm';
import InsurancePolicyForm from '../../../Components/Forms/Insurance/InsurancePolicyForm';
import PolicyClaimCards from '../../../Components/Cards/Insurance/PolicyClaimCards';
import InsuranceTable from '../../../Components/Table/Insurance/InsuranceTable';
import ClaimTable from '../../../Components/Table/Insurance/ClaimTable';
import PageHeader from '../../../Components/PageHeader/PageHeader';

const Insurance = () => {
  const [elements, setElements] = useState([]);
  const [loading, setLoading] = useState(false);
  const [claimelements, setClaimElements] = useState([]);
  const [claimloading, setClaimLoading] = useState(false);

  return (
    <Container fluid style={{ marginTop: '40px', width: '100%' }}>
    <PageHeader title="Insurance & Claims Management" withActions={true} />
      <br />
      <PolicyClaimCards />
      <br />
      <Tabs defaultValue="first">
        <Tabs.List>
          <Tabs.Tab value="first">Insurance Management</Tabs.Tab>
          <Tabs.Tab value="second">Claims Management</Tabs.Tab>
        </Tabs.List>
        
        <Tabs.Panel value="first" pt="xs">
          <br />
          <InsurancePolicyForm />
          <br />
          {elements.length > 0 ? (
            <InsuranceTable elements={elements} loading={loading} setLoading={setLoading} />
          ) : (
            <Flex w={'100%'} align={'center'} justify={'center'}>
              {/* <Loader mt={20} type="bars" /> */}
            </Flex>
          )}
        </Tabs.Panel>

        <Tabs.Panel value="second" pt="xs">
          <br />
          <ClaimsManagementForm />
          <br />
          {claimelements.length > 0 ? (
            <ClaimTable elements={claimelements} loading={claimloading} setLoading={setClaimLoading} />
          ) : (
            <Flex w={'100%'} align={'center'} justify={'center'}>
              {/* <Loader mt={20} type="bars" /> */}
            </Flex>
          )}
        </Tabs.Panel>
      </Tabs>
    </Container>
  );
};

export default Insurance;
