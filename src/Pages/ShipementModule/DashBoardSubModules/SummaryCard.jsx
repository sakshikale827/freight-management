import { Card, Text, Badge } from '@mantine/core';

const SummaryCard = ({ title, value, change, color }) => (
  <Card shadow="sm" padding="lg" radius="md" withBorder style={{ background: color }}>
    <Text size="lg" weight={500}>{title}</Text>
    <Text size="xl" weight={700}>{value}</Text>
    <Badge color={change > 0 ? 'green' : 'red'} variant="light">
      {change > 0 ? '+' : ''}{change}% vs Last Week
    </Badge>
  </Card>
);

export default SummaryCard;
