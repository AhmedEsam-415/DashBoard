import { Box, Button, Stack } from "@mui/material";
import Row1 from "./row1/Row1";
import Row2 from "./row2/Row2";
import Row3 from "./row3/Row3";
import { DownloadOutlined } from "@mui/icons-material";
import PageHeader from "../../components/PageHeader";

const Dashboard = () => {
  return (
    <>
      <Stack
        direction={"row"}
        justifyContent={"space-between"}
        alignItems={"center"}
      >
        <PageHeader
          PageName={"Dashboard"}
          SupPageName={"Welcome To Your Dashboard"}
        />

        <Box sx={{ textAlign: "right" }}>
          <Button
            sx={{
              padding: ".375rem .5rem ",
              textTransform: "capitalize",
              borderRadius: ".375rem",
            }}
            variant="contained"
            color="primary"
          >
            <DownloadOutlined />
            Download Reports
          </Button>
        </Box>
      </Stack>

      <Row1 />
      <Row2 />
      <Row3 />
    </>
  );
};

export default Dashboard;
