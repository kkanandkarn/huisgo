import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Divider from "@mui/material/Divider";
import Grid from "@mui/material/Grid";
import Link from "@mui/material/Link";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { NAV_ITEMS, SERVICES } from "@/lib/content";
import Logo from "./Logo";
import StoreButtons from "./StoreButtons";

const COLUMNS = [
  { title: "Explore", links: NAV_ITEMS },
  {
    title: "Services",
    links: SERVICES.map(({ name }) => ({ label: name, href: "#services" })),
  },
];

export default function Footer() {
  return (
    <Box
      component="footer"
      sx={{ bgcolor: "background.default", color: "text.primary", pt: 8, pb: 4 }}
    >
      <Container maxWidth="lg">
        <Grid container spacing={5}>
          <Grid size={{ xs: 12, md: 6 }}>
            <Logo height={110} />
            <Typography sx={{ my: 2.5, maxWidth: 380, color: "text.secondary" }}>
              Verified house help and caretaking, by the hour or on a subscription.
            </Typography>
            <StoreButtons />
          </Grid>
          {COLUMNS.map(({ title, links }) => (
            <Grid key={title} size={{ xs: 6, md: 3 }}>
              <Typography variant="h3" component="h2">
                {title}
              </Typography>
              <Stack spacing={1.25} sx={{ mt: 2, alignItems: "flex-start" }}>
                {links.map(({ label, href }) => (
                  <Link key={label} href={href} underline="hover" sx={{ color: "text.secondary" }}>
                    {label}
                  </Link>
                ))}
              </Stack>
            </Grid>
          ))}
        </Grid>
        <Divider sx={{ my: 4 }} />
        <Typography variant="body2" sx={{ color: "text.secondary" }}>
          © huisgo. All rights reserved.
        </Typography>
      </Container>
    </Box>
  );
}
