import { Modal, Card, Grid, Text, Group, Button, Stack, Divider, Badge, ThemeIcon, Flex, Title } from '@mantine/core';
import { IconTruck, IconMapPin, IconFileDescription } from '@tabler/icons-react';

const ShipmentDetailsModal = ({ opened, onClose, shipment }) => {


  return (
    <Modal
      opened={opened}
      onClose={onClose}
      title={
        <Group spacing="xs">
          <ThemeIcon variant="light" color="blue" radius="xl" size="lg">
            <IconTruck size={20} />
          </ThemeIcon>
          <Text fw={700} size="lg">Shipment Details</Text>
        </Group>
      }
      centered
      size="xl"
      overlayProps={{ blur: 4, opacity: 0.6 }}
      padding="lg"
    >
      {shipment && (
        <Card padding="xl" withBorder>
          <Stack spacing="xl">
            {/* Shipment Information */}
            <Grid>
              <Grid.Col span={6}>
                <Text size="sm" c="dimmed">Shipment Type</Text>
                <Text fw={600}>{shipment.shipmentType}</Text>
              </Grid.Col>
              <Grid.Col span={6}>
                <Text size="sm" c="dimmed">Goods Type</Text>
                <Text fw={600}>{shipment.goodsType || 'N/A'}</Text>
              </Grid.Col>
              <Grid.Col span={6}>
                <Text size="sm" c="dimmed">Total Weight</Text>
                <Text>{shipment.weight}</Text>
              </Grid.Col>
              <Grid.Col span={6}>
                <Text size="sm" c="dimmed">Total Volume</Text>
                <Text>{shipment.volume}</Text>
              </Grid.Col>
              <Grid.Col span={6}>
                <Text size="sm" c="dimmed">Total Quantity</Text>
                <Badge variant="light" color="indigo">{shipment.quantity}</Badge>
              </Grid.Col>
              <Grid.Col span={6}>
                <Text size="sm" c="dimmed">Condition</Text>
                <Badge variant="light" color="teal">{shipment.condition || 'Good'}</Badge>
              </Grid.Col>
              <Grid.Col span={6}>
                <Text size="sm" c="dimmed">Shipment Size</Text>
                <Text fw={500}>{shipment.shipmentSize}</Text>
              </Grid.Col>
              {/* <Grid.Col span={6}>
                <Text size="sm" c="dimmed">Estimated Cost (₹)</Text>
                <Text fw={700} c="green">{shipment.estimatedCost}</Text>
              </Grid.Col> */}
            </Grid>

            {/* Addresses and Timeline */}
            <Divider label="Addresses & Timeline" labelPosition="center" />
            <Grid>
              <Grid.Col span={6}>
                <Text size="sm" c="dimmed">Pickup Address</Text>
                <Text><IconMapPin size={14} style={{ marginRight: 6 }} /> {shipment.pickupAddress}</Text>
              </Grid.Col>
              <Grid.Col span={6}>
                <Text size="sm" c="dimmed">Delivery Address</Text>
                <Text><IconMapPin size={14} style={{ marginRight: 6 }} /> {shipment.deliveryAddress}</Text>
              </Grid.Col>
              <Grid.Col span={6}>
                <Text size="sm" c="dimmed">Deadline</Text>
                <Text fw={700} c="red">{shipment.deadline}</Text>
              </Grid.Col>
            </Grid>

            {/* New Products Section */}
            {shipment.newProduct && shipment.newProduct.length > 0 && (
              <>
                <Divider label="New Products" labelPosition="center" />
                <Grid>
                  {shipment.newProduct.map((product, index) => (
                    <Grid.Col span={6} key={product.id}>
                      <Text size="sm" c="dimmed">Product {index + 1}</Text>
                      <Text>{`Name: ${product.goodsType}`}</Text>
                      <Text>{`Weight: ${product.weight},`}</Text>
                      <Text>{`Volume: ${product.volume},`}</Text>
                      <Text>{`Quantity: ${product.quantity}`}</Text>
                      <Text>{`Description: ${product.description}`}</Text>
                    </Grid.Col>
                  ))}
                </Grid>
              </>
            )}

            {/* Custom Fields */}
            {/* {shipment.customFields && Object.keys(shipment.customFields).length > 0 && (
              <>
                <Divider label="Custom Fields" labelPosition="center" />
                <Grid>
                  {Object.entries(shipment.customFields).map(([key, value]) => (
                    <Grid.Col span={6} key={key}>
                      <Text>{`Name: ${key.title}`}</Text>
                      <Text>{typeof value === 'object' ? JSON.stringify(value) : value}</Text>
                    </Grid.Col>
                  ))}
                </Grid>
              </>
            )} */}

            {/* Documents Section */}
            {shipment.files && shipment.files.length > 0 && (
              <Card padding="md" mt="lg" radius="md" withBorder>
                <Flex mb="md" gap={10} align="center">
                  <IconFileDescription />
                  <Title order={4}>Uploaded Documents</Title>
                </Flex>
                {/* <Divider label="Documents" labelPosition="center" /> */}
                <Stack spacing="xs">
                  {shipment.files.map((doc, index) => (
                    <a
                      key={index}
                      href={doc}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ color: '#1c7ed6', textDecoration: 'underline' }}
                    >
                      {doc.split('/').pop()}
                    </a>

                  ))}
                </Stack>
              </Card>
            )}

            {shipment.customFields && Object.keys(shipment.customFields).length > 0 && (
              <>
                <Divider label="Custom Fields" labelPosition="center" />
                <Grid>
                  {Object.entries(shipment.customFields).map(([key, value]) => (
                    <Grid.Col span={6} key={key}>
                      <Text size="sm" c="dimmed">Title</Text>
                      <Text fw={600}>{value.title || key}</Text>

                      <Text size="sm" c="dimmed">Description</Text>
                      <Text>{value.description || 'No description'}</Text>
                    </Grid.Col>
                  ))}
                </Grid>
              </>
            )}
          </Stack>
        </Card>
      )}
    </Modal>
  );
};

export default ShipmentDetailsModal;
