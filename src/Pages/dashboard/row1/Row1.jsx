import { Stack, useTheme } from "@mui/material";
import Papers from "./Papers";

import EmailIcon from "@mui/icons-material/Email";
import PointOfSaleIcon from "@mui/icons-material/PointOfSale";
import PersonAddIcon from "@mui/icons-material/PersonAdd";
import TrafficIcon from "@mui/icons-material/Traffic";
import PiaChart from "./PiaChart";
import { data1 } from "./data1";
import { data4 } from "./data4";
import { data3 } from "./data3";
import { data2 } from "./data2";

const Row1 = () => {
  const theme = useTheme();
  return (
    <Stack
      direction={"row"}
      flexWrap={"wrap"}
      gap={2}
      justifyContent={{ xs: "center", sm: "space-evenly" }}
      sx={{ my: 2 }}
    >
      {/* { icon, title, supTitle, Chart, increes } */}
      <Papers
        icon={
          <EmailIcon
            sx={{
              fontSize: "23px",
              color:
                localStorage.getItem("currentMode") === "dark"
                  ? theme.palette.secondary.main
                  : theme.palette.secondary.light,
            }}
          />
        }
        title={"12,361"}
        supTitle={"Emails Sent"}
        Chart={<PiaChart data={data1} />}
        increes={"+14%"}
      />

      <Papers
        icon={
          <PointOfSaleIcon
            sx={{
              fontSize: "23px",
              color:
                localStorage.getItem("currentMode") === "dark"
                  ? theme.palette.secondary.main
                  : theme.palette.secondary.light,
            }}
          />
        }
        title={"431,225"}
        supTitle={"Sales Obtained"}
        Chart={<PiaChart data={data2} />}
        increes={"+21%"}
      />
      <Papers
        icon={
          <PersonAddIcon
            sx={{
              fontSize: "23px",
              color:
                localStorage.getItem("currentMode") === "dark"
                  ? theme.palette.secondary.main
                  : theme.palette.secondary.light,
            }}
          />
        }
        title={"32,441"}
        supTitle={"New Clients"}
        Chart={<PiaChart data={data3} />}
        increes={"+5%"}
      />
      <Papers
        icon={
          <TrafficIcon
            sx={{
              fontSize: "23px",
              color:
                localStorage.getItem("currentMode") === "dark"
                  ? theme.palette.secondary.main
                  : theme.palette.secondary.light,
            }}
          />
        }
        title={"1,325,134"}
        supTitle={"Traffic Tecevied"}
        Chart={<PiaChart data={data4} />}
        increes={"+43%"}
      />
    </Stack>
  );
};

export default Row1;
