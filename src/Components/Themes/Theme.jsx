import React, { useEffect, useState } from 'react';
import { Group, Text, Radio, ColorSwatch, useMantineColorScheme, useMantineTheme, SimpleGrid, Paper } from '@mantine/core';

const colors = [
  { label: 'Blue', value: 'blue' },
  { label: 'Teal', value: 'teal' },
  { label: 'Grape', value: 'grape' },
  { label: 'Red', value: 'red' },
  { label: 'Green', value: 'green' },
  { label: 'Orange', value: 'orange' },
  { label: 'Yellow', value: 'yellow' },
  { label: 'Pink', value: 'pink' },
  { label: 'Cyan', value: 'cyan' }
];

const Theme = ({ setColors }) => {
  const { colorScheme, toggleColorScheme } = useMantineColorScheme();
  const theme = useMantineTheme();
  const [selectedColor, setSelectedColor] = useState(() => localStorage.getItem('primaryColor') || 'blue');
  const [selectedTheme, setSelectedTheme] = useState(colorScheme);

  useEffect(() => {
    setColors(selectedColor);
  }, [selectedColor, setColors]);

  useEffect(() => {
    if (selectedTheme !== colorScheme) {
      toggleColorScheme();
    }
  }, [selectedTheme, colorScheme, toggleColorScheme]);

  return (
    <Paper shadow="xs" padding="md" pt={20} style={{ maxWidth: '100%', height: '100vh' }}>
      <Group position="apart" align="flex-start" style={{ width: '100%' }}>
        <div style={{ width: '45%', marginLeft: "60px" }}>
          <Text size="lg" weight={500} mb="xs">Select Theme Mode</Text>
          <Radio.Group value={selectedTheme} onChange={setSelectedTheme}>
            <Group>
              <Radio value="light" label="Light Mode" />
              <Radio value="dark" label="Dark Mode" />
            </Group>
          </Radio.Group>
        </div>

        <div style={{ width: '45%' }}>
          <Text size="lg" weight={500} mb="xs">Select Primary Color</Text>
          <SimpleGrid cols={3} spacing="md">
            {colors.map((color) => (
              <Group key={color.value} direction="column" align="center" spacing="xs">
                <ColorSwatch
                  color={theme.colors[color.value]?.[6] || '#000'}
                  onClick={() => setSelectedColor(color.value)}
                  style={{
                    cursor: 'pointer',
                    border: selectedColor === color.value ? '2px solid black' : 'none'
                  }}
                />
                <Text size="sm">{color.label}</Text>
              </Group>
            ))}
          </SimpleGrid>
        </div>
      </Group>
    </Paper>
  );
};

export default Theme;
