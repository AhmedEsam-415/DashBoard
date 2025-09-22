import { Box, Typography, useTheme } from "@mui/material";

const PageHeader = ({ PageName, SupPageName }) => {
  const theme = useTheme();
  return (
    <Box mb={2}>
      <Typography
        variant="h5"
        sx={{
          color: theme.palette.info.light,
          fontWeight: "bold",
          textTransform: "uppercase",
        }}
      >
        {PageName}
      </Typography>

      <Typography
        variant="body1"
        sx={{
          color: theme.palette.text.secondary,
          textTransform: "capitalize",
        }}
      >
        {SupPageName}
      </Typography>
    </Box>
  );
};

export default PageHeader;
