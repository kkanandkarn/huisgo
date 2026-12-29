import type { ReactNode } from "react";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";

type Props = {
  id: string;
  title: string;
  intro?: string;
  children: ReactNode;
};

export default function Section({ id, title, intro, children }: Props) {
  return (
    <Box
      component="section"
      id={id}
      aria-labelledby={`${id}-title`}
      sx={{
        bgcolor: "background.default",
        color: "text.primary",
        // Top padding keeps the heading clear of the floating navigation.
        pt: { xs: 11, md: 14 },
        pb: { xs: 8, md: 12 },
        overflowX: "clip",
      }}
    >
      <Container maxWidth="lg">
        <Box sx={{ maxWidth: 680, mb: { xs: 4, md: 6 } }}>
          <Typography variant="h2" id={`${id}-title`}>
            {title}
          </Typography>
          {intro && (
            <Typography
              sx={{ mt: 1.5, color: "text.secondary", fontSize: "1.1rem" }}
            >
              {intro}
            </Typography>
          )}
        </Box>
        {children}
      </Container>
    </Box>
  );
}
