import React, { useState, useEffect } from "react";
import { Table, ThemeIcon, Box, Pagination, Tooltip } from "@mantine/core";
import {
  IconEdit,
  IconTrash,
  IconEye,
  IconCancel,
  IconCalendarClock,
} from "@tabler/icons-react";
import "../../Table/CollapseTable/table.css";
// Helper function to split data into pages
function chunk(array, size) {
  const chunkedArr = [];
//   for (let i = 0; i < array.length; i += size) {
//     chunkedArr.push(array.slice(i, i + size));
//   }
  return chunkedArr;
}
// Reusable Table Component with Pagination
const CollapseTable = ({
  elements, // Data array for table rows
  columns, // Array of column headers
  onEdit, // Function to handle edit action
  onDelete, // Function to handle delete action
  onViewDetails, // Function to view details
  viewMode = "table", // Switch between table and kanban
  renderKanban, // Function to render Kanban view
  pageSize = 20, // Page size for pagination
  searchQuery, // Search query for filtering data
  filterFn, // Optional filter function for custom filtering
  onrowactive=false,
  onrrowclick,
  activeTripsTableData
}) => {
  const [activePage, setActivePage] = useState(1);
  const [filteredData, setFilteredData] = useState(elements);
  // Apply search and filtering logic whenever `elements`, `searchQuery`, or `filterFn` change
  useEffect(() => {
    let data = elements;
    // Apply search filter if `searchQuery` is provided
    if (searchQuery) {
      const query = searchQuery.toLowerCase().trim();
      data = data.filter((item) =>
        columns.some((col) => {
          const value = item[col.accessor];
          return (
            typeof value === "string" && value.toLowerCase().includes(query)
          );
        })
      );
    }
    // Apply additional filtering if `filterFn` is provided
    if (filterFn) {
      data = filterFn(data);
    }
    setFilteredData(data);
    setActivePage(1); // Reset to the first page whenever filtering changes
  }, [elements, searchQuery, filterFn, columns]);
  // Chunk filtered data into pages
  const paginatedData = chunk(filteredData, pageSize);
  // Get the rows for the current page
  const currentPageRows = paginatedData[activePage - 1]?.map((element) => (
    <React.Fragment key={element.id}>
      <Table.Tr 
  onClick={() => (onrowactive ? onrrowclick(element.id) : null)}
  key={element.id}
  style={{ cursor: onrowactive ? "pointer" : "default" }}
>
  {columns.map((col) => (
    <Table.Td key={col.accessor}>
      {col.accessor === "actions" ? (
        <>
          {col.showView && (
            <Tooltip
              arrowOffset={7}
              arrowSize={6}
              label="View Details"
              withArrow
              position="left"
              openDelay={300}
            >
              <ThemeIcon
                variant="light"
                size={30}
                style={{ cursor: "pointer", marginRight: 10 }}
                onClick={(event) => {
                  event.stopPropagation(); // Prevents row click
                  onViewDetails(element.id);
                }}
              >
                <IconEye />
              </ThemeIcon>
            </Tooltip>
          )}
          {col.showEdit && (
            <Tooltip
              arrowOffset={7}
              arrowSize={6}
              label="Edit Details"
              withArrow
              position="top"
              openDelay={300}
            >
              <ThemeIcon
                variant="light"
                size={30}
                style={{ cursor: "pointer", marginRight: 10 }}
                onClick={(event) => {
                  event.stopPropagation(); // Prevents row click
                  onEdit(element.id);
                }}
              >
                <IconEdit />
              </ThemeIcon>
            </Tooltip>
          )}
          {col.showReschedule && (
            <Tooltip
              arrowOffset={7}
              arrowSize={6}
              label="Reschedule"
              withArrow
              position="top"
              openDelay={300}
            >
              <ThemeIcon
                variant="light"
                size={30}
                style={{
                  cursor: "pointer",
                  marginRight: 10,
                }}
                onClick={(event) => {
                  event.stopPropagation(); // Prevents row click
                  onDelete(element.id);
                }}
              >
                <IconCalendarClock />
              </ThemeIcon>
            </Tooltip>
          )}
          {col.showCancel && (
            <Tooltip
              arrowOffset={7}
              arrowSize={6}
              label="Cancel Order"
              withArrow
              position="right"
              openDelay={300}
            >
              <ThemeIcon
                variant="light"
                size={30}
                style={{
                  cursor: "pointer",
                  backgroundColor: "rgb(230 34 24 / 10%)",
                }}
                onClick={(event) => {
                  event.stopPropagation(); // Prevents row click
                  onEdit(element.id);
                }}
              >
                <IconCancel color="red" />
              </ThemeIcon>
            </Tooltip>
          )}
          {col.showDelete && (
            <Tooltip
              arrowOffset={7}
              arrowSize={6}
              label="Delete"
              withArrow
              position="right"
              openDelay={300}
            >
              <ThemeIcon
                variant="light"
                size={30}
                style={{
                  cursor: "pointer",
                  backgroundColor: "rgb(230 34 24 / 10%)",
                }}
                onClick={(event) => {
                  event.stopPropagation(); // Prevents row click
                  onDelete(element.id);
                }}
              >
                <IconTrash color="red" />
              </ThemeIcon>
            </Tooltip>
          )}
        </>
      ) : col.render ? (
        col.render(element[col.accessor]) // Render using the custom render function
      ) : (
        element[col.accessor] // Render normal data
      )}
    </Table.Td>
  ))}
</Table.Tr>

    </React.Fragment>
  ));
  // Render Table View
  const renderTable = () => (
    <Table striped highlightOnHover withTableBorder style={{ marginTop: 20 }}>
      <Table.Thead>
        <Table.Tr>
          {columns.map((col) => (
            <Table.Th key={col.accessor}>{col.label}</Table.Th>
          ))}
        </Table.Tr>
      </Table.Thead>
      <Table.Tbody>{currentPageRows}</Table.Tbody>
    </Table>
  );
  // Return the Table or Kanban view with pagination
  return (
    <>
      <Box mt="md">
        {viewMode === "table"
          ? renderTable()
          : renderKanban(paginatedData[activePage - 1] || [])}
      </Box>
      {/* Pagination component */}
      <Pagination
        total={paginatedData.length}
        value={activePage}
        onChange={setActivePage}
        mt="md"
        withEdges
      />
    </>
  );
};
export default CollapseTable;