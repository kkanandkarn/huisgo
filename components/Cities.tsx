import PlaceIcon from "@mui/icons-material/PlaceOutlined";
import Grid from "@mui/material/Grid";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import Typography from "@mui/material/Typography";
import { CITY_REGIONS } from "@/lib/content";
import Section from "./Section";

export default function Cities({ onSelect }: { onSelect: (city: string) => void }) {
  return (
    <Section
      id="cities"
      title="Find huisgo in your city"
      intro="Choose your city, or the one your parents live in, to start a booking."
    >
      <Grid container spacing={{ xs: 3, md: 4 }}>
        {CITY_REGIONS.map(({ region, cities }) => (
          <Grid key={region} size={{ xs: 6, md: 3 }}>
            <Typography
              variant="h3"
              sx={{ pb: 1.5, borderBottom: 3, borderColor: "primary.main" }}
            >
              {region}
            </Typography>
            <List>
              {cities.map((city) => (
                <ListItem key={city} disablePadding>
                  <ListItemButton
                    component="a"
                    href="#contact"
                    onClick={() => onSelect(city)}
                    sx={{ px: 1, borderRadius: 2 }}
                  >
                    <ListItemIcon sx={{ minWidth: 32 }}>
                      <PlaceIcon color="secondary" fontSize="small" />
                    </ListItemIcon>
                    <ListItemText primary={city} />
                  </ListItemButton>
                </ListItem>
              ))}
            </List>
          </Grid>
        ))}
      </Grid>
    </Section>
  );
}
