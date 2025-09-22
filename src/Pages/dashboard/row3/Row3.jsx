import { Box, Paper, Stack, Typography, useTheme } from "@mui/material";

import Pie from "../../pie/Pie";
import Bar from "../../bar/Bar";
import Geography from "../../geography/Geography";

const Row3 = () => {
  const theme = useTheme();
  return (
    <Stack direction={"row"} flexWrap={"wrap"} gap={2} mt={3} minHeight={650}>
      <Paper sx={{ minWidth: 400, width: "32.5%", flexGrow: 1 }}>
        <Typography
          color={theme.palette.secondary.main}
          sx={{ p: "30px 30px 0 30px" }}
          variant="h6"
          fontWeight={600}
        >
          Campaign
        </Typography>

        <Pie isPiaTrue={true} />

        <Box>
          <Typography variant="h6" align="center" mt={1}>
            $48,352 revenue generated
          </Typography>
          <Typography variant="body2" align="center" pb={2} mb={4}>
            includes extra misc expenditures and costs
          </Typography>
        </Box>
      </Paper>

      <Paper sx={{ minWidth: 400, width: "32.5%", flexGrow: 1 }}>
        <Bar isBarTrue={true} />
      </Paper>

      <Paper sx={{ minWidth: 400, width: "32.5%", flexGrow: 1 }}>
        <Geography isGeoTrue={true} />
      </Paper>
    </Stack>
  );
};

export default Row3;
