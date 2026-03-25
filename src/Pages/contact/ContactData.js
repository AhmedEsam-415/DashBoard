import { useEffect, useState } from 'react';

export const column = [
  { field: 'id', headerName: 'ID', width: 33 },
  { field: 'registrarId', headerName: 'Registrar ID' },
  {
    field: 'name',
    headerName: 'Name',
    flex: 1,
    cellClassName: 'name-column--cell',
  },
  {
    field: 'age',
    headerName: 'Age',
    type: 'number',
    headerAlign: 'left',
    align: 'left',
    width: 44,
  },
  { field: 'phone', headerName: 'Phone Number', flex: 1 },
  { field: 'email', headerName: 'Email', flex: 1 },
  { field: 'address', headerName: 'Address', flex: 1 },
  { field: 'city', headerName: 'City', flex: 1 },
  { field: 'zipCode', headerName: 'Zip Code' },
];

const ConectDB = () => {
  const [row, setRow] = useState([]);

  useEffect(() => {
    fetch('http://localhost:5000/api/users')
      .then((res) => res.json())
      .then((data) => {
        const formatedData = data.data.Users.map((item) => ({
          id: item._id,
          name: item.firstName + ' ' + item.lastName,
          email: item.email,
          age: 42,
          phone: '(421)314-2288',
          address: '1234 Main Street, New York, NY 10001',
          city: 'New York',
          zipCode: '13151',
          registrarId: 123512,
        }));
        setRow(formatedData);
        console.log(formatedData);
      });
  }, []);

  return row;
};

export default ConectDB;
