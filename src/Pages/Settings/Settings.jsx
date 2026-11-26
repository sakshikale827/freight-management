import React from 'react';
import { Container, ScrollArea, Tabs } from '@mantine/core';
import classes from './HeaderTabs.module.css';
import Tax from '../../Components/Taxes/Tax';
import PageHeader from '../../Components/PageHeader/PageHeader';
import General from '../../Components/General/General';
import Payment from '../../Components/PaymentGateway/Payment';
// import Email from '../../Components/Email/Email';
// import Scrollclasses from "../Dashboard/Demo.module.css";
import Theme from '../../Components/Themes/Theme';
import SendEmail from '../../Components/SendMail/SendEmail';
const tabs = [
  'General',
  'Themes',
  'Tax',
  'Payment Gateway',
  // 'Email',
  'Email'
];

const Settings = ({ setColor = () => {} }) => {

  const setColors = (color) => {
    setColor(color);
  };

  return (
    <ScrollArea
      className="pcdash"
      w={"100%"}
      h={"91vh"}
      type="always"
      offsetScrollbars
      // classNames={Scrollclasses}
    >
      <Container mt={30} size="md" style={{ maxWidth: '100%', width: '100%' }}>
        <PageHeader title="Settings" withActions={true} />

        <Tabs
          defaultValue="General" // Set the default tab here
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

          {/* Define Panels for each Tab with corresponding content */}
          <Tabs.Panel value="General">
            <General />
          </Tabs.Panel>

          <Tabs.Panel value="Themes">
            <div>
              <Theme setColors={setColors} />
            </div>
          </Tabs.Panel>
          <Tabs.Panel value="Tax">
            <div>
              {/* <h2>Tax Settings</h2>
                <p>This is the Tax settings page content.</p> */}
              <Tax />
            </div>
          </Tabs.Panel>
          <Tabs.Panel value="Payment Gateway">
            <div>
              <Payment />
            </div>
          </Tabs.Panel>
          {/* <Tabs.Panel value="Email">
            <Email />
          </Tabs.Panel> */}
          <Tabs.Panel value="Email">
            <SendEmail />
          </Tabs.Panel>
        </Tabs>
      </Container>
    </ScrollArea>
  )
}

export default Settings