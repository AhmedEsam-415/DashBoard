import { ResponsiveLine } from "@nivo/line";
import { data } from "./data";
import { Box } from "@mui/material";
import { theme } from "./theme";
import PageHeader from "../../components/PageHeader";

const Line = ({ isDashboard = false }) => {
  return (
    <Box sx={{ height: isDashboard ? "80%" : "80vh" }}>
      {isDashboard ? null : (
        <PageHeader PageName={"Line Chart"} SupPageName={"Simple Line Chart"} />
      )}
      <ResponsiveLine /* or Line for fixed dimensions */
        theme={isDashboard ? null : theme}
        data={data}
        margin={{ top: 50, right: 110, bottom: 50, left: 60 }}
        yScale={{
          type: "linear",
          min: "auto",
          max: "auto",
          stacked: true,
          reverse: false,
        }}
        curve="catmullRom"
        axisBottom={{
          legend: isDashboard ? null : "transportation",
          legendOffset: 45,
        }}
        axisLeft={{ legend: isDashboard ? null : "count", legendOffset: -50 }}
        pointSize={12}
        pointColor={{ theme: "background" }}
        pointBorderWidth={2}
        pointBorderColor={{ from: "seriesColor" }}
        pointLabelYOffset={-12}
        enableTouchCrosshair={true}
        useMesh={true}
        enableGridX={false}
        enableGridY={false}
        legends={
          isDashboard
            ? []
            : [
                {
                  anchor: "bottom-right",
                  direction: "column",
                  translateX: 100,
                  itemWidth: 80,
                  itemHeight: 22,
                  symbolShape: "circle",
                },
              ]
        }
      />
    </Box>
  );
};

export default Line;
