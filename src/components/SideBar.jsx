import Divider from "@mui/material/Divider";
import IconButton from "@mui/material/IconButton";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import ListItem from "@mui/material/ListItem";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import List from "@mui/material/List";
import MuiDrawer from "@mui/material/Drawer";
import { styled, useTheme } from "@mui/material/styles";
import Avatar from "@mui/material/Avatar";
import { useNavigate, useLocation } from "react-router";
import { grey } from "@mui/material/colors";
import Tooltip from "@mui/material/Tooltip";

// Array1
import HomeOutlinedIcon from "@mui/icons-material/HomeOutlined";
import PeopleAltOutlinedIcon from "@mui/icons-material/PeopleAltOutlined";
import ContactsOutlinedIcon from "@mui/icons-material/ContactsOutlined";
import ReceiptOutlinedIcon from "@mui/icons-material/ReceiptOutlined";

// Array2
import PersonOutlinedIcon from "@mui/icons-material/PersonOutlined";
import CalendarTodayOutlinedIcon from "@mui/icons-material/CalendarTodayOutlined";
import HelpOutlineOutlinedIcon from "@mui/icons-material/HelpOutlineOutlined";

// Array3
import BarChartOutlinedIcon from "@mui/icons-material/BarChartOutlined";
import PieChartOutlineOutlinedIcon from "@mui/icons-material/PieChartOutlineOutlined";
import TimelineOutlinedIcon from "@mui/icons-material/TimelineOutlined";
import MapOutlinedIcon from "@mui/icons-material/MapOutlined";
import { Box, Typography } from "@mui/material";

const drawerWidth = 240;

const openedMixin = (theme) => ({
  width: drawerWidth,
  transition: theme.transitions.create("width", {
    easing: theme.transitions.easing.sharp,
    duration: theme.transitions.duration.enteringScreen,
  }),
  overflowX: "hidden",
});

const closedMixin = (theme) => ({
  transition: theme.transitions.create("width", {
    easing: theme.transitions.easing.sharp,
    duration: theme.transitions.duration.leavingScreen,
  }),
  overflowX: "hidden",
  width: `calc(${theme.spacing(7)} + 1px)`,
  [theme.breakpoints.up("sm")]: {
    width: `calc(${theme.spacing(8)} + 1px)`,
  },
});

const Drawer = styled(MuiDrawer, {
  shouldForwardProp: (prop) => prop !== "open",
})(({ theme }) => ({
  width: drawerWidth,
  flexShrink: 0,
  whiteSpace: "nowrap",
  boxSizing: "border-box",
  variants: [
    {
      props: ({ open }) => open,
      style: {
        ...openedMixin(theme),
        "& .MuiDrawer-paper": openedMixin(theme),
      },
    },
    {
      props: ({ open }) => !open,
      style: {
        ...closedMixin(theme),
        "& .MuiDrawer-paper": closedMixin(theme),
      },
    },
  ],
}));

const DrawerHeader = styled("div")(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "flex-end",
  padding: theme.spacing(0, 1),
  // necessary for content to be below app bar
  ...theme.mixins.toolbar,
}));

const Array1 = [
  { icon: <HomeOutlinedIcon />, text: "DashBoard", path: "/" },
  { icon: <PeopleAltOutlinedIcon />, text: "Manage Team", path: "/team" },
  {
    icon: <ContactsOutlinedIcon />,
    text: "Contacts Information",
    path: "/contact",
  },
  {
    icon: <ReceiptOutlinedIcon />,
    text: "Invoices Blances",
    path: "/invoices",
  },
];

const Array2 = [
  { icon: <PersonOutlinedIcon />, text: "Profile Form", path: "/form" },
  { icon: <CalendarTodayOutlinedIcon />, text: "Calendar", path: "/calendar" },
  { icon: <HelpOutlineOutlinedIcon />, text: "FAQ Page", path: "/faq" },
];

const Array3 = [
  { icon: <BarChartOutlinedIcon />, text: "Bar Chart", path: "/bar" },
  { icon: <PieChartOutlineOutlinedIcon />, text: "Pie Chart", path: "/pie" },
  { icon: <TimelineOutlinedIcon />, text: "Line Chart", path: "/line" },
  { icon: <MapOutlinedIcon />, text: "Geography Chart", path: "/geography" },
];

const SideBar = ({ open, handleDrawerClose }) => {
  const theme = useTheme();
  let navigate = useNavigate();
  let location = useLocation();

  return (
    <Drawer variant="permanent" open={open}>
      <DrawerHeader>
        <IconButton onClick={handleDrawerClose}>
          {theme.direction === "rtl" ? (
            <ChevronRightIcon />
          ) : (
            <ChevronLeftIcon />
          )}
        </IconButton>
      </DrawerHeader>

      <Divider />

      <Avatar
        sx={{
          mx: "auto",
          width: open ? 88 : 44,
          height: open ? 88 : 44,
          my: 2,
          border: "2px solid grey",
          transition: "0.3s",
        }}
        alt="Remy Sharp"
        src="data:image/jpeg;base64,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"
      />

      <Typography
        align="center"
        sx={{ fontSize: open ? 17 : 0, transition: "0.3s" }}
      >
        Mai Esam
      </Typography>

      <Typography
        align="center"
        sx={{
          fontSize: open ? 14 : 0,
          transition: "0.3s",
          color: theme.palette.info.dark,
        }}
      >
        Admin
      </Typography>

      <Divider />

      <List>
        {Array1.map((item, index) => (
          <ListItem key={index} disablePadding sx={{ display: "block" }}>
            <ListItemButton
              onClick={() => {
                navigate(item.path);
              }}
              sx={[
                {
                  minHeight: 48,
                  px: 2.5,
                  bgcolor:
                    location.pathname === item.path
                      ? theme.palette.mode === "dark"
                        ? grey[700]
                        : grey[400]
                      : null,
                  "&:hover": {
                    bgcolor:
                      location.pathname === item.path
                        ? theme.palette.mode === "dark"
                          ? grey[700]
                          : grey[400]
                        : null, // أو أي لون تحبه في حالة مش selected
                  },
                },
                open
                  ? {
                      justifyContent: "initial",
                    }
                  : {
                      justifyContent: "center",
                    },
              ]}
            >
              <ListItemIcon
                sx={[
                  {
                    minWidth: 0,
                    justifyContent: "center",
                  },
                  open
                    ? {
                        mr: 3,
                      }
                    : {
                        mr: "auto",
                      },
                ]}
              >
                {item.icon}
              </ListItemIcon>

              <ListItemText
                primary={item.text}
                sx={[
                  open
                    ? {
                        opacity: 1,
                      }
                    : {
                        opacity: 0,
                      },
                ]}
              />
            </ListItemButton>
          </ListItem>
        ))}
      </List>

      <Divider />

      <List>
        {Array2.map((item, index) => (
          <ListItem key={index} disablePadding sx={{ display: "block" }}>
            <ListItemButton
              onClick={() => {
                navigate(item.path);
              }}
              sx={[
                {
                  minHeight: 48,
                  px: 2.5,
                  bgcolor:
                    location.pathname === item.path
                      ? theme.palette.mode === "dark"
                        ? grey[700]
                        : grey[400]
                      : null,
                  "&:hover": {
                    bgcolor:
                      location.pathname === item.path
                        ? theme.palette.mode === "dark"
                          ? grey[700]
                          : grey[400]
                        : null, // أو أي لون تحبه في حالة مش selected
                  },
                },
                open
                  ? {
                      justifyContent: "initial",
                    }
                  : {
                      justifyContent: "center",
                    },
              ]}
            >
              <ListItemIcon
                sx={[
                  {
                    minWidth: 0,
                    justifyContent: "center",
                  },
                  open
                    ? {
                        mr: 3,
                      }
                    : {
                        mr: "auto",
                      },
                ]}
              >
                {item.icon}
              </ListItemIcon>

              <ListItemText
                primary={item.text}
                sx={[
                  open
                    ? {
                        opacity: 1,
                      }
                    : {
                        opacity: 0,
                      },
                ]}
              />
            </ListItemButton>
          </ListItem>
        ))}
      </List>

      <Divider />

      <List>
        {Array3.map((item, index) => (
          <ListItem key={index} disablePadding sx={{ display: "block" }}>
            <ListItemButton
              onClick={() => {
                navigate(item.path);
              }}
              sx={[
                {
                  minHeight: 48,
                  px: 2.5,
                  bgcolor:
                    location.pathname === item.path
                      ? theme.palette.mode === "dark"
                        ? grey[700]
                        : grey[400]
                      : null,
                  "&:hover": {
                    bgcolor:
                      location.pathname === item.path
                        ? theme.palette.mode === "dark"
                          ? grey[700]
                          : grey[400]
                        : null, // أو أي لون تحبه في حالة مش selected
                  },
                },
                open
                  ? {
                      justifyContent: "initial",
                    }
                  : {
                      justifyContent: "center",
                    },
              ]}
            >
              <ListItemIcon
                sx={[
                  {
                    minWidth: 0,
                    justifyContent: "center",
                  },
                  open
                    ? {
                        mr: 3,
                      }
                    : {
                        mr: "auto",
                      },
                ]}
              >
                {item.icon}
              </ListItemIcon>

              <ListItemText
                primary={item.text}
                sx={[
                  open
                    ? {
                        opacity: 1,
                      }
                    : {
                        opacity: 0,
                      },
                ]}
              />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
    </Drawer>
  );
};

export default SideBar;
