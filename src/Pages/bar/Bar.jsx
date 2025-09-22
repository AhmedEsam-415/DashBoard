import { Box } from "@mui/material";
import { ResponsiveBar } from "@nivo/bar";
import { data } from "./data";
import { theme } from "./theme";
import PageHeader from "../../components/PageHeader";

const Bar = ({ isBarTrue = false }) => {
  return (
    <Box sx={{ height: isBarTrue ? "85%" : "75vh" }}>
      {isBarTrue ? null : (
        <PageHeader
          PageName={"Bar Chart"}
          SupPageName={
            "The minimum wage in Germany, France and Spain (EUR/month)"
          }
        />
      )}{" "}
      <ResponsiveBar
        theme={isBarTrue ? null : theme}
        data={data}
        indexBy="year"
        keys={["Spain", "France", "Germany", "Indea", "Elwady"]}
        labelSkipWidth={12}
        labelSkipHeight={12}
        colors={{ scheme: "paired" }}
        legends={
          isBarTrue
            ? []
            : [
                {
                  dataFrom: "keys",
                  anchor: "bottom-right",
                  direction: "column",
                  translateX: 120,
                  itemsSpacing: 3,
                  itemWidth: 100,
                  itemHeight: 16,
                },
              ]
        }
        axisBottom={{ legend: "year", legendOffset: 32 }}
        axisLeft={{
          legend: "Population",
          legendOffset: isBarTrue ? -240 : -50,
        }}
        margin={{
          top: 50,
          right: isBarTrue ? 40 : 130,
          bottom: isBarTrue ? 0 : 50,
          left: 60,
        }}
      />
    </Box>
  );
};

export default Bar;
