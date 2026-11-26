import React, { useState, useEffect } from 'react';
import { Button, Menu } from '@mantine/core';
import { IconChevronDown } from '@tabler/icons-react';

const FilterDateMenu = () => {
  const [selectedDate, setSelectedDate] = useState('');

   // Function to format the current date
   const getCurrentDate = () => {
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    return new Date().toLocaleDateString(undefined, options); // Locale can be set according to your needs
  };

  useEffect(() => {
    // Set the initial selected date to the current date when the component mounts
    const formattedDate = getCurrentDate();
    setSelectedDate(`Today: ${formattedDate}`);
  }, []);
//   const handleMenuItemClick = (date) => {
//     setSelectedDate(date);
//   };

  return (
    <Menu shadow="md" width={120}>
      <Menu.Target>
        <Button variant="subtle" >
        {/* rightSection={<IconChevronDown size={14} />} */}
          {selectedDate}
        </Button>
      </Menu.Target>

      {/* <Menu.Dropdown>
        <Menu.Item onClick={() => handleMenuItemClick('Today')}>Today</Menu.Item>
        <Menu.Item onClick={() => handleMenuItemClick('Yesterday')}>Yesterday</Menu.Item>
        <Menu.Item onClick={() => handleMenuItemClick('Last 7 days')}>Last 7 days</Menu.Item>
        <Menu.Item onClick={() => handleMenuItemClick('Last 30 days')}>Last 30 days</Menu.Item>
        <Menu.Item onClick={() => handleMenuItemClick('This month')}>This month</Menu.Item>
        <Menu.Item onClick={() => handleMenuItemClick('Last month')}>Last month</Menu.Item>
      </Menu.Dropdown> */}
    </Menu>
  );
};

export default FilterDateMenu;