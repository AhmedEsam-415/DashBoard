import { ResponsivePie } from "@nivo/pie";
import { Box } from "@mui/material";
import { data } from "./data";
import { theme } from "../bar/theme";
import PageHeader from "../../components/PageHeader";

const Pie = ({ isPiaTrue = false }) => {
  return (
    <Box sx={{ height: isPiaTrue ? "68%" : "75vh" }}>
      {isPiaTrue ? null : (
        <PageHeader PageName={"Pie Chart"} SupPageName={"Simple Pie Chart"} />
      )}

      <ResponsivePie /* or Pie for fixed dimensions */
        data={data}
        theme={isPiaTrue ? null : theme}
        margin={{
          top: isPiaTrue ? 0 : 40,
          right: 80,
          bottom: isPiaTrue ? 0 : 80,
          left: 80,
        }}
        innerRadius={isPiaTrue ? 0.82 : 0.5}
        padAngle={1}
        cornerRadius={2}
        enableArcLinkLabels={isPiaTrue ? false : true}
        enableArcLabels={isPiaTrue ? false : true}
        activeOuterRadiusOffset={8}
        arcLinkLabelsSkipAngle={10}
        arcLinkLabelsTextColor="#333333"
        arcLinkLabelsThickness={2}
        arcLinkLabelsColor={{ from: "color" }}
        arcLabelsSkipAngle={10}
        arcLabelsTextColor={{ from: "color", modifiers: [["darker", 2]] }}
        legends={
          isPiaTrue
            ? []
            : [
                {
                  anchor: "bottom",
                  direction: "row",
                  translateY: 56,
                  itemWidth: 100,
                  itemHeight: 18,
                  symbolShape: "circle",
                },
              ]
        }
      />
    </Box>
  );
};

export default Pie;
