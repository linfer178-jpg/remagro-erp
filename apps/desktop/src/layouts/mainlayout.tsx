import { Outlet } from "react-router-dom";

import {
  AppBar,
  Toolbar,
  Typography,
  Box,
  Drawer,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
} from "@mui/material";

import DashboardIcon from "@mui/icons-material/Dashboard";
import Inventory2Icon from "@mui/icons-material/Inventory2";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import PointOfSaleIcon from "@mui/icons-material/PointOfSale";
import PeopleIcon from "@mui/icons-material/People";
import LocalShippingIcon from "@mui/icons-material/LocalShipping";
import AccountBalanceWalletIcon from "@mui/icons-material/AccountBalanceWallet";
import AssessmentIcon from "@mui/icons-material/Assessment";
import SettingsIcon from "@mui/icons-material/Settings";

const drawerWidth = 250;

const menu = [
  {
    text: "Dashboard",
    icon: <DashboardIcon />,
  },
  {
    text: "Inventario",
    icon: <Inventory2Icon />,
  },
  {
    text: "Compras",
    icon: <ShoppingCartIcon />,
  },
  {
    text: "Ventas",
    icon: <PointOfSaleIcon />,
  },
  {
    text: "Clientes",
    icon: <PeopleIcon />,
  },
  {
    text: "Proveedores",
    icon: <LocalShippingIcon />,
  },
  {
    text: "Caja",
    icon: <AccountBalanceWalletIcon />,
  },
  {
    text: "Reportes",
    icon: <AssessmentIcon />,
  },
  {
    text: "Configuración",
    icon: <SettingsIcon />,
  },
];

export default function MainLayout() {
  return (
    <Box sx={{ display: "flex" }}>
      <AppBar position="fixed">
        <Toolbar>
          <Typography variant="h6" fontWeight="bold">
            REMAGRO ERP
          </Typography>
        </Toolbar>
      </AppBar>

      <Drawer
        variant="permanent"
        sx={{
          width: drawerWidth,
          "& .MuiDrawer-paper": {
            width: drawerWidth,
            mt: "64px",
          },
        }}
      >
        <List>
          {menu.map((item) => (
            <ListItemButton key={item.text}>
              <ListItemIcon>{item.icon}</ListItemIcon>

              <ListItemText primary={item.text} />
            </ListItemButton>
          ))}
        </List>
      </Drawer>

      <Box
        component="main"
        sx={{
          flexGrow: 1,
          ml: `${drawerWidth}px`,
          mt: 10,
          p: 4,
        }}
      >
        <Outlet />
      </Box>
    </Box>
  );
}