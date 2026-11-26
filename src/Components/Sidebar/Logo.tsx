import React from 'react';
import { useMantineColorScheme } from '@mantine/core';

export const Logo = ({ style }) => {
  const { colorScheme } = useMantineColorScheme();

  return (
    <img
      src={colorScheme === 'dark' ? "/N-BK-png.png" : "/N-WB-png.png"}
      alt="Logo"
      style={{
        height:"80px",
        ...style,
        objectFit: 'cover', // Ensures the image covers the area properly
      }}
    />
  );
};