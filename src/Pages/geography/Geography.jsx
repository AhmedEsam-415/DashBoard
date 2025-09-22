import { ResponsiveChoropleth } from "@nivo/geo";
import { data } from "./data";
import { Box } from "@mui/material";
import { geo } from "./world_countries";
import { theme } from "./theme";
import PageHeader from "../../components/PageHeader";

const Geography = ({ isGeoTrue = false }) => {
  return (
    <Box sx={{ height: isGeoTrue ? "85%" : "80vh" }}>
      {isGeoTrue ? null : (
        <PageHeader
          PageName={"Geography"}
          SupPageName={"Simple Geography Chart"}
        />
      )}
      <ResponsiveChoropleth /* or Choropleth for fixed dimensions */
        data={data}
        features={geo.features}
        theme={isGeoTrue ? null : theme}
        margin={{ top: 0, right: 0, bottom: 0, left: 0 }}
        colors="spectral"
        domain={[0, 1000000]}
        unknownColor="#666666"
        label="properties.name"
        valueFormat=".2s"
        enableGraticule={true}
        graticuleLineWidth={0}
        graticuleLineColor="#dddddd"
        borderWidth={0.5}
        borderColor="#152538"
        legends={
          isGeoTrue
            ? []
            : [
                {
                  anchor: "bottom-left",
                  direction: "column",
                  justify: false,
                  translateX: 25,
                  translateY: -25,
                  itemsSpacing: 0,
                  itemWidth: 73,
                  itemHeight: 20,
                  itemDirection: "left-to-right",
                  itemTextColor: "#444444",
                  itemOpacity: 0.85,
                  symbolSize: 18,
                },
              ]
        }
      />
    </Box>
  );
};

export default Geography;
