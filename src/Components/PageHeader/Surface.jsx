import { Box } from '@mantine/core';
import { forwardRef } from 'react';
const Surface = forwardRef(({ children, ...others }, ref) => (
  <Box component="div" {...others} ref={ref}>
    {children}
  </Box>
));
export default Surface;