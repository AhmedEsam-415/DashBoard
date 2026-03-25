import { DataGrid } from '@mui/x-data-grid';
import { rows } from './TeamData';
import { Box, Typography } from '@mui/material';
import { useTheme } from '@emotion/react';

import {
  AdminPanelSettingsOutlined,
  LockOpenOutlined,
  SecurityOutlined,
} from '@mui/icons-material';
import PageHeader from '../../components/PageHeader';

// fetch('http://localhost:5000/api/users')

const Team = () => {
  const theme = useTheme();

  const columns = [
    {
      field: 'id',
      headerName: 'Id',
      flex: 1,
      align: 'center',
      headerAlign: 'center',
    },
    {
      field: 'name',
      headerName: 'Name',
      flex: 1,
      headerAlign: 'center',
    },
    {
      field: 'email',
      headerName: 'Email',
      flex: 1,
      headerAlign: 'center',
    },
    {
      field: 'age',
      headerName: 'Age',
      flex: 1,
      align: 'center',
      headerAlign: 'center',
    },
    {
      field: 'phone',
      headerName: 'Phone',
      flex: 1,
      align: 'center',
      headerAlign: 'center',
    },
    {
      field: 'access',
      headerName: 'Access',
      flex: 1,
      align: 'center',
      headerAlign: 'center',

      renderCell: ({ row: { access } }) => {
        return (
          <Box
            sx={{
              margin: '10px auto',
              p: '5px',
              width: '99px',
              borderRadius: '5px',
              textAlign: 'center',
              display: 'flex',
              justifyContent: 'space-evenly',

              backgroundColor:
                access === 'Admin'
                  ? theme.palette.mode === 'dark'
                    ? theme.palette.primary.dark
                    : theme.palette.primary.light
                  : access === 'Manager'
                    ? theme.palette.mode === 'dark'
                      ? theme.palette.secondary.dark
                      : theme.palette.secondary.light
                    : access === 'User'
                      ? theme.palette.mode === 'dark'
                        ? theme.palette.warning.dark
                        : theme.palette.warning.light
                      : null,
            }}
          >
            {access === 'Admin' ? (
              <AdminPanelSettingsOutlined fontSize="small" />
            ) : access === 'Manager' ? (
              <SecurityOutlined fontSize="small" />
            ) : (
              <LockOpenOutlined fontSize="small" />
            )}
            <Typography sx={{ fontSize: '15px' }}>{access}</Typography>
          </Box>
        );
      },
    },
  ];

  return (
    <Box sx={{ height: 'auto', width: '98%', margin: '10px auto' }}>
      <PageHeader PageName={'team'} SupPageName={'managing the team member'} />
      <DataGrid rows={rows} columns={columns} />
    </Box>
  );
};

export default Team;
