import { createTheme } from "@mui/material/styles";

/**
 * MUI theme aligned with the Tailwind tokens in `globals.css`, so MUI
 * components (Accordion, Menu, Drawer…) share the same palette and fonts.
 */
export const muiTheme = createTheme({
  palette: {
    primary: { main: "#c18c2c", contrastText: "#141414" },
    text: { primary: "#141414" },
    background: { default: "#faf4e6", paper: "#faf4e6" },
  },
  typography: {
    fontFamily: "var(--font-work-sans), ui-sans-serif, system-ui, sans-serif",
  },
  shape: { borderRadius: 12 },
});
