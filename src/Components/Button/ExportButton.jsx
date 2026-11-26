import React from 'react';
import { Button } from '@mantine/core';
import * as XLSX from 'xlsx';

const ExportButton = ({ data, fileName = 'exported_data.xlsx' }) => {
  const handleExport = () => {
    const worksheet = XLSX.utils.json_to_sheet(data);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Sheet1');
    XLSX.writeFile(workbook, fileName);
  };

  return (
    <Button onClick={handleExport}>
      Export to Excel
    </Button>
  );
};

export default ExportButton;