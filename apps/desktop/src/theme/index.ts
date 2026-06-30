import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    primary: {
      main: "#2E7D32", // Verde REMAGRO
    },
    secondary: {
      main: "#F57C00", // Naranja REMAGRO
    },
    background: {
      default: "#F5F7FA",
    },
  },
  shape: {
    borderRadius: 10,
  },
});

export default theme;