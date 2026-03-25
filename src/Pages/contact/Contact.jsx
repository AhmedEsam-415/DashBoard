import { DataGrid } from '@mui/x-data-grid';
import { Box } from '@mui/material';
import ConectDB, { column } from './ContactData';
import { GridToolbar } from '@mui/x-data-grid/internals';
import PageHeader from '../../components/PageHeader';

const Contact = () => {
  const row = ConectDB();
  return (
    <Box sx={{ height: 'auto', width: '98%', mx: 'auto' }}>
      <PageHeader
        PageName={'Contact'}
        SupPageName={'List of Contacts for Future Reference'}
      />
      <DataGrid slots={{ toolbar: GridToolbar }} rows={row} columns={column} />
    </Box>
  );
};

export default Contact;
