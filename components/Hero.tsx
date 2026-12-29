import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import HeroVideo from "./HeroVideo";
import StoreButtons from "./StoreButtons";

export default function Hero() {
  return (
    <Box
      component="section"
      id="top"
      sx={{
        position: "relative",
        overflow: "hidden",
        bgcolor: "background.default",
        color: "text.primary",
        display: "flex",
        alignItems: "flex-end",
        // Fills the first screen; the navigation floats on top of it.
        minHeight: "min(100svh, 960px)",
        pt: { xs: 14, md: 16 },
        pb: { xs: 4, md: 6 },
      }}
    >
      <HeroVideo />
      <Container maxWidth="lg" sx={{ position: "relative" }}>
        <Stack
          spacing={2.5}
          sx={{ alignItems: "center", textAlign: "center" }}
        >
          <Typography variant="h1" sx={{ maxWidth: 820 }}>
            Trusted help for your home and the people in it
          </Typography>
          <Typography
            sx={{
              maxWidth: 660,
              color: "text.secondary",
              fontSize: { xs: "1.05rem", md: "1.2rem" },
            }}
          >
            Caretakers for your parents, babysitters for your children, and
            maids, chefs, drivers, electricians and plumbers for everything
            else. All background-verified. Book by the hour, or subscribe for
            help that comes on a regular schedule.
          </Typography>
          <StoreButtons centered />
        </Stack>
      </Container>
    </Box>
  );
}
