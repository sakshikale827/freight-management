import {
    ActionIcon,
    Breadcrumbs,
    Button,
    Divider,
    Flex,
    Paper,
    Stack,
    Title,
    useMantineTheme,
  } from '@mantine/core';
  import { IconPlus, IconRefresh, } from '@tabler/icons-react';
  import { useColorScheme } from '@mantine/hooks';
  import Surface from './Surface';
import FilterDateMenu from './FilterDateMenu';
  
  const PageHeader = (props) => {
    const { withActions, breadcrumbItems, title, invoiceAction, ...others } = props;
    const theme = useMantineTheme();
    const colorScheme = useColorScheme();
  
    const BREADCRUMBS_PROPS = {
      style: {
        a: {
          padding: '8px',
          borderRadius: theme.radius.sm,
          fontWeight: 500,
          color: colorScheme === 'dark' ? theme.white : theme.black,
          '&:hover': {
            transition: 'all ease 150ms',
            backgroundColor: colorScheme === 'dark' ? theme.colors.dark[5] : theme.colors.gray[2],
            textDecoration: 'none',
          },
        },
      },
    };
  
  
    return (
      <>
        <Surface
          component={Paper}
          style={{ backgroundColor: 'transparent' }}
          {...others}
        >
          {withActions ? (
            <Flex
              justify="space-between"
              direction={{ sm: 'row', base: 'column' }}
              gap={{ base: 'sm', sm: 4 }}
              align={'start'}
            >
  
              <Stack gap={4}>
                <Title order={3}>{title}</Title>
                {/* <Text>Welcome back, Kelvin!</Text> */}
              </Stack>
              <Flex
                justify="space-between"
                direction={{ base: 'column', sm: 'row' }}
                gap={{ base: 'sm', sm: 4 }}
              >
              </Flex>
              <Flex align="center" gap="sm">
                {/* <ActionIcon variant="subtle">
                  <IconRefresh size={16} />
                </ActionIcon> */}
                <FilterDateMenu />
              </Flex>
            </Flex>
          ) : invoiceAction ? (
            <Flex
              align="center"
              justify="space-between"
              direction={{ base: 'row', sm: 'row' }}
              gap={{ base: 'sm', sm: 4 }}
            >
              <Stack>
                <Title order={3}>{title}</Title>
                <Breadcrumbs {...BREADCRUMBS_PROPS}>
                  {breadcrumbItems}
                </Breadcrumbs>
              </Stack>
              <Button leftSection={<IconPlus size={18} />}>New Invoice</Button>
            </Flex>
          ) : (
            <Stack gap="sm">
              <Title order={3}>{title}</Title>
              <Breadcrumbs {...BREADCRUMBS_PROPS}>{breadcrumbItems}</Breadcrumbs>
            </Stack>
          )}
        </Surface>
        <Divider />
      </>
    );
  };
  export default PageHeader;