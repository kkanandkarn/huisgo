import Image from "next/image";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Card from "@mui/material/Card";
import CardActions from "@mui/material/CardActions";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import Chip from "@mui/material/Chip";
import Grid from "@mui/material/Grid";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { MORE_SERVICES, SERVICES } from "@/lib/content";
import Section from "./Section";

export default function Services({ onBook }: { onBook: (service: string) => void }) {
  return (
    <Section
      id="services"
      title="What do you need help with?"
      intro="Every service can be booked by the hour or as a subscription."
    >
      <Grid container spacing={3}>
        {SERVICES.map((service) => (
          <Grid key={service.name} size={{ xs: 12, sm: 6, md: 4 }}>
            <Card
              variant="outlined"
              sx={{ height: 1, display: "flex", flexDirection: "column" }}
            >
              <CardMedia sx={{ position: "relative", aspectRatio: "1 / 1" }}>
                <Image
                  src={service.image}
                  alt=""
                  fill
                  sizes="(min-width: 900px) 380px, (min-width: 600px) 50vw, 100vw"
                  style={{ objectFit: "cover", objectPosition: "50% 30%" }}
                />
              </CardMedia>
              <CardContent sx={{ flexGrow: 1, px: 2.5 }}>
                <Typography variant="h3">{service.name}</Typography>
                <Typography sx={{ mt: 1, color: "text.secondary" }}>
                  {service.description}
                </Typography>
              </CardContent>
              <CardActions sx={{ px: 2.5, pb: 2.5, pt: 0 }}>
                <Button
                  href="#contact"
                  variant="contained"
                  aria-label={`Book now: ${service.name}`}
                  onClick={() => onBook(service.name)}
                  sx={{ px: 3 }}
                >
                  Book now
                </Button>
              </CardActions>
            </Card>
          </Grid>
        ))}
      </Grid>
      <Box sx={{ mt: 5 }}>
        <Typography variant="h3">Also available</Typography>
        <Stack direction="row" spacing={1} useFlexGap sx={{ flexWrap: "wrap", mt: 1.5 }}>
          {MORE_SERVICES.map((name) => (
            <Chip
              key={name}
              label={name}
              component="a"
              href="#contact"
              clickable
              color="secondary"
              variant="outlined"
              onClick={() => onBook(name)}
              sx={{ height: 44, borderRadius: 999, px: 1, fontSize: "1rem" }}
            />
          ))}
        </Stack>
      </Box>
    </Section>
  );
}
