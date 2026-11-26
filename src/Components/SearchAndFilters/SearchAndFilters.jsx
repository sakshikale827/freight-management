import { TextInput, Select, Grid, GridCol } from '@mantine/core';
import { IconSearch } from '@tabler/icons-react';
import React, { useState } from 'react';

const SearchFilterSort = ({ setSortedData, elements, filterOptions, sortField }) => {
  const [search, setSearch] = useState('');
  const [filterBy, setFilterBy] = useState(null); // For the filter select
  const [sortBy, setSortBy] = useState(null); // For the sort select
  const [reverseSortDirection, setReverseSortDirection] = useState(false); // For reverse sorting direction

  // Function to filter data based on search and filter
  // Function to filter data based on search and filter
  function filterData(data, search, filterBy) {
    const query = search.toLowerCase().trim();
    
    return data.filter((item) =>
      Object.keys(data[0])
        .filter((key) => (filterBy ? key === filterBy : true)) // Apply filter
        .some((key) => {
          const value = item[key]; 
          // Check if the value is a string before using toLowerCase
          return typeof value === 'string'
            ? value.toLowerCase().includes(query)
            : String(value).toLowerCase().includes(query); // Convert non-strings to string for comparison
        })
    );
  }


  // Function to sort data based on selected criteria and dynamic sort field
  function sortData(elements, payload) {
    const { sortBy, reversed } = payload;

    const sortedData = filterData(elements, payload.search, payload.filterBy);

    if (!sortBy) return sortedData;

    return sortedData.sort((a, b) => {
      if (sortBy === 'new-data') {
        return reversed ? new Date(a.dob) - new Date(b.dob) : new Date(b.dob) - new Date(a.dob);
      }

      if (sortBy === 'old-data') {
        return reversed ? new Date(b.dob) - new Date(a.dob) : new Date(a.dob) - new Date(b.dob);
      }

      // Sort dynamically based on the passed sortField prop
      return reversed
        ? b[sortField]?.localeCompare(a[sortField])
        : a[sortField]?.localeCompare(b[sortField]);
    });
  }

  const handleSearchChange = (event) => {
    const { value } = event.currentTarget;
    setSearch(value);
    setSortedData(sortData(elements, { search: value, sortBy, reversed: reverseSortDirection, filterBy }));
  };

  const handleFilterChange = (value) => {
    setFilterBy(value);
    setSortedData(sortData(elements, { search, sortBy, reversed: reverseSortDirection, filterBy: value }));
  };

  const handleSortChange = (value) => {
    // Update reverseSortDirection based on the selected sort value
    const isReverse = value === 'z-a' || value === 'old-data';
    setReverseSortDirection(isReverse);

    // Sort with the updated reverseSortDirection
    setSortBy(value);
    setSortedData(sortData(elements, { search, sortBy: value, reversed: isReverse, filterBy }));
  };

  return (
    <div>
      <Grid>
        <GridCol span={{sm:12,lg:8,md:8}}>
          {/* Search Input */}
          <TextInput
            placeholder="Search by any field"
            style={{ flexGrow: 1 }}
            leftSection={<IconSearch style={{ width: 16, height: 16 }} stroke={1.5} />}
            value={search}
            onChange={handleSearchChange}
          />
        </GridCol>
        <GridCol span={{sm:12,lg:2,md:2}}>
          {/* Filter Select */}
          <Select
            placeholder="Filter by"
            data={filterOptions} // Options passed as props
            value={filterBy}
            onChange={handleFilterChange}
          />
        </GridCol>
        <GridCol span={{sm:12,lg:2,md:2}}>
          {/* Sort Select */}
          <Select
            placeholder="Sort by"
            data={[
              { value: 'a-z', label: 'Sort A-Z' },
              { value: 'z-a', label: 'Sort Z-A' },
              { value: 'new-data', label: 'New Data First' },
              { value: 'old-data', label: 'Oldest Data First' },
            ]}
            value={sortBy}
            onChange={handleSortChange}
          />
        </GridCol>
      </Grid>
    </div>
  );
};

export default SearchFilterSort;