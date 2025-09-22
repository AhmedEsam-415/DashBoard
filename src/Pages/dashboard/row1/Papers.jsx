import { Box, Paper, Stack, Typography } from "@mui/material";

const Papers = ({ icon, title, supTitle, Chart, increes }) => {
  return (
    <Paper
      sx={{
        minWidth: "400px",
        p: 2,
        display: "flex",
        justifyContent: "space-between",
        flexGrow: 1,
      }}
    >
      {/* Left Side In Box "Paper" */}
      <Stack direction={"column"} sx={{ gap: 1 }} flex={0.5}>
        {icon}
        <Typography variant="body2" sx={{ fontSize: "13px" }}>
          {title}
        </Typography>
        <Typography variant="body2" sx={{ fontSize: "13px" }}>
          {supTitle}
        </Typography>
      </Stack>

      {/* Right Side In Box "Paper" */}
      <Stack direction={"column"} alignItems={"center"} gap={1.5}>
        <Box sx={{ height: "100px", width: "100px" }}>{Chart}</Box>
        <Typography variant="body2">{increes}</Typography>
      </Stack>
    </Paper>
  );
};

export default Papers;
