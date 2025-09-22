import { styled, ThemeProvider } from "@mui/material/styles";
import Box from "@mui/material/Box";
import { useEffect, useState } from "react";
import { CssBaseline, createTheme } from "@mui/material";

import TopBar from "./components/TopBar";
import SideBar from "./components/SideBar";
import { Outlet } from "react-router";

const DrawerHeader = styled("div")(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "flex-end",
  padding: theme.spacing(0, 1),
  // necessary for content to be below app bar
  ...theme.mixins.toolbar,
}));

export default function MiniDrawer() {
  const [open, setOpen] = useState(false);

  //! Start Custmize Mode => 'dark \ light'
  const [mode, setMode] = useState(() => {
    return localStorage.getItem("currentMode") === "dark" ? "dark" : "light";
  });

  useEffect(() => {
    localStorage.setItem("currentMode", mode);
  }, [mode]);

  const toggleMode = () => {
    setMode((prev) => (prev === "light" ? "dark" : "light"));
  };

  const theme = createTheme({
    palette: {
      mode: mode,
    },
  });
  //! End Custmize Mode => 'dark \ light'

  const handleDrawerOpen = () => {
    setOpen(true);
  };

  const handleDrawerClose = () => {
    setOpen(false);
  };

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box sx={{ display: "flex" }}>
        <TopBar
          open={open}
          handleDrawerOpen={handleDrawerOpen}
          mode={mode}
          toggleMode={toggleMode}
        />

        <SideBar open={open} handleDrawerClose={handleDrawerClose} />

        <Box component="main" sx={{ flexGrow: 1, p: 3 }}>
          <DrawerHeader />
          <Outlet />
        </Box>
      </Box>
    </ThemeProvider>
  );
}
