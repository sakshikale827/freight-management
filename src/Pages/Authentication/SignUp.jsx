import React from 'react'
import ShipperForm from '../../Components/Forms/RegistrationForms/ShipperForm'
import CarrierForm from '../../Components/Forms/RegistrationForms/CarrierForm';
import WarehouseManagerForm from '../../Components/Forms/RegistrationForms/WarehouseManagerForm';
import CustomerForm from '../../Components/Forms/RegistrationForms/CustomerForm';
import { useState, useRef } from 'react';
import { Tabs, FloatingIndicator, Paper, Text } from '@mantine/core';
import classes from './SignUp.module.css';

const SignUp = () => {
    const [rootRef, setRootRef] = useState(null);
    const [value, setValue] = useState('1');

    // Use useRef to store control references without triggering re-renders
    const controlsRefs = useRef({});

    const setControlRef = (val) => (node) => {
        if (node) {
            controlsRefs.current[val] = node;
        }
    };
    return (
        <div
            style={{
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',// Full height of the viewport
                // Full width of the viewport
            }}
        >
            <Paper shadow="xs" withBorder style={{ width: '600px' }} p={'20'} m={'20'}>
                <Tabs defaultValue="1" variant="none" value={value} onChange={setValue} style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', flexDirection: "column", }}>
                    {/* <Text>Registration</Text> */}
                    <Tabs.List ref={setRootRef} className={classes.list} style={{ marginBottom: "0px" }}>
                        <Tabs.Tab value="1" ref={setControlRef('1')} className={classes.tab}>
                            Shipper
                        </Tabs.Tab>
                        <Tabs.Tab value="2" ref={setControlRef('2')} className={classes.tab}>
                            Carrier
                        </Tabs.Tab>

                        <Tabs.Tab value="3" ref={setControlRef('3')} className={classes.tab}>
                            Customer
                        </Tabs.Tab>
                        <FloatingIndicator
                            target={controlsRefs.current[value] || null}
                            parent={rootRef}
                            className={classes.indicator}
                        />
                    </Tabs.List>
                    <Tabs.Panel value="1" p={'0px'}>
                        <ShipperForm />
                    </Tabs.Panel>
                    <Tabs.Panel value="2" p={'0px'}>
                        <CarrierForm />
                    </Tabs.Panel>

                    <Tabs.Panel value="3" p={'0px'}>
                        <CustomerForm />
                    </Tabs.Panel>
                </Tabs>
            </Paper>
        </div>
    )
}

export default SignUp