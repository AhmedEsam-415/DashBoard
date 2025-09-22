import { DataGrid } from "@mui/x-data-grid";
import { Box } from "@mui/material";
import { column, row } from "./InvoicesData";
import PageHeader from "../../components/PageHeader";

const Invoices = () => {
  return (
    <Box sx={{ height: "auto", width: "98%", mx: "auto" }}>
      <PageHeader
        PageName={"INVOICES"}
        SupPageName={"List of Invoice Balances"}
      />

      <DataGrid checkboxSelection rows={row} columns={column} />
    </Box>
  );
};

export default Invoices;
