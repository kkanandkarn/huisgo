import Image from "next/image";
import AutorenewIcon from "@mui/icons-material/AutorenewOutlined";
import FamilyIcon from "@mui/icons-material/FamilyRestroomOutlined";
import ScheduleIcon from "@mui/icons-material/ScheduleOutlined";
import SkilledIcon from "@mui/icons-material/WorkspacePremiumOutlined";
import VerifiedIcon from "@mui/icons-material/VerifiedUserOutlined";
import Box from "@mui/material/Box";
import Grid from "@mui/material/Grid";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import { SERVICES } from "@/lib/content";
import Section from "./Section";

const REASONS = [
  {
    Icon: VerifiedIcon,
    title: "Background-verified, every one of them",
    text: "Nobody is sent to your home until their background verification is complete.",
  },
  {
    Icon: SkilledIcon,
    title: "Skilled and experienced",
    text: "The men and women on our team already know the work they come to do.",
  },
  {
    Icon: ScheduleIcon,
    title: "Book by the hour",
    text: "Need help for one afternoon? Book only the hours you need.",
  },
  {
    Icon: AutorenewIcon,
    title: "Subscribe for regular help",
    text: "Set a schedule once and your service repeats, with no need to book again.",
  },
  {
    Icon: FamilyIcon,
    title: "Care for family in another city",
    text: "Arrange a caretaker for your parents wherever they live, including hospital visits and checkups.",
  },
];

export default function WhyUs() {
  return (
    <Section
      id="why-us"
      title="People you can leave your home and family with"
      intro="Letting someone into your home takes trust. Here is how we earn it."
    >
      <Grid container spacing={{ xs: 4, md: 8 }} sx={{ alignItems: "center" }}>
        <Grid size={{ xs: 12, md: 5 }}>
          <Box
            sx={{
              position: "relative",
              aspectRatio: { xs: "4 / 3", md: "4 / 5" },
              borderRadius: 2,
              overflow: "hidden",
            }}
          >
            <Image
              src={SERVICES[0].image}
              alt="A huisgo caretaker sitting with an elderly woman at home"
              fill
              sizes="(min-width: 900px) 460px, 100vw"
              style={{ objectFit: "cover", objectPosition: "50% 35%" }}
            />
          </Box>
        </Grid>
        <Grid size={{ xs: 12, md: 7 }}>
          <List disablePadding>
            {REASONS.map(({ Icon, title, text }, index) => (
              <ListItem
                key={title}
                disableGutters
                divider={index < REASONS.length - 1}
                sx={{ py: 2.25, alignItems: "flex-start" }}
              >
                <ListItemIcon sx={{ minWidth: 52, mt: 0.75 }}>
                  <Icon color="secondary" fontSize="large" />
                </ListItemIcon>
                <ListItemText
                  primary={title}
                  secondary={text}
                  slotProps={{
                    primary: { variant: "h3", component: "h3" },
                    secondary: { sx: { fontSize: "1rem", mt: 0.5 } },
                  }}
                />
              </ListItem>
            ))}
          </List>
        </Grid>
      </Grid>
    </Section>
  );
}
