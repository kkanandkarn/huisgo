import { useState } from "react";
import CloseIcon from "@mui/icons-material/Close";
import MenuIcon from "@mui/icons-material/Menu";
import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Drawer from "@mui/material/Drawer";
import IconButton from "@mui/material/IconButton";
import Link from "@mui/material/Link";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemText from "@mui/material/ListItemText";
import Toolbar from "@mui/material/Toolbar";
import useScrollTrigger from "@mui/material/useScrollTrigger";
import { NAV_ITEMS } from "@/lib/content";
import Logo from "./Logo";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  // Part of the hero at the top of the page, a floating pill once scrolled.
  const floating = useScrollTrigger({ disableHysteresis: true, threshold: 24 });

  return (
    <AppBar
      position="fixed"
      elevation={0}
      sx={{
        top: floating ? { xs: 12, md: 16 } : { xs: 4, md: 8 },
        left: 0,
        right: 0,
        mx: "auto",
        width: "calc(100% - 24px)",
        maxWidth: 1200,
        borderRadius: 999,
        // The light border keeps the bar visible over the black sections.
        border: "1px solid",
        borderColor: floating ? "rgb(255 255 255 / 0.16)" : "transparent",
        boxShadow: floating ? "0 10px 30px rgb(0 0 0 / 0.28)" : "none",
        bgcolor: floating ? "#000" : "transparent",
        transition:
          "top 250ms ease, background-color 250ms ease, border-color 250ms ease, box-shadow 250ms ease",
        backgroundImage: "none",
        color: "#fff",
      }}
    >
      <Toolbar
        disableGutters
        sx={{
          minHeight: { xs: 60, sm: 60, md: 66 },
          gap: 1,
          pl: { xs: 2.5, md: 4 },
          pr: { xs: 1, md: 1.25 },
        }}
      >
        <Link href="#top" sx={{ display: "flex", mr: "auto" }}>
          <Logo height={48} />
        </Link>
        <Box
          component="nav"
          aria-label="Main"
          sx={{ display: { xs: "none", md: "flex" }, gap: 0.5 }}
        >
          {NAV_ITEMS.map((item) => (
            <Button
              key={item.href}
              href={item.href}
              color="inherit"
              sx={{ px: 1.75, fontWeight: 500 }}
            >
              {item.label}
            </Button>
          ))}
        </Box>
        <Button href="#services" variant="contained" sx={{ ml: 1, px: 2.5 }}>
          Book now
        </Button>
        <IconButton
          color="inherit"
          aria-label="Open menu"
          onClick={() => setOpen(true)}
          sx={{ display: { md: "none" } }}
        >
          <MenuIcon />
        </IconButton>
      </Toolbar>
      <Drawer
        anchor="right"
        open={open}
        onClose={close}
        slotProps={{
          paper: {
            sx: { width: "min(320px, 85vw)", p: 2, backgroundImage: "none" },
          },
        }}
      >
        <IconButton
          aria-label="Close menu"
          onClick={close}
          sx={{ alignSelf: "flex-end" }}
        >
          <CloseIcon />
        </IconButton>
        <List component="nav" aria-label="Mobile">
          {NAV_ITEMS.map((item) => (
            <ListItem key={item.href} disablePadding>
              <ListItemButton component="a" href={item.href} onClick={close}>
                <ListItemText primary={item.label} />
              </ListItemButton>
            </ListItem>
          ))}
        </List>
      </Drawer>
    </AppBar>
  );
}
