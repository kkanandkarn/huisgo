import Timeline from "@mui/lab/Timeline";
import TimelineConnector from "@mui/lab/TimelineConnector";
import TimelineContent, { timelineContentClasses } from "@mui/lab/TimelineContent";
import TimelineDot from "@mui/lab/TimelineDot";
import TimelineItem, { timelineItemClasses } from "@mui/lab/TimelineItem";
import TimelineSeparator from "@mui/lab/TimelineSeparator";
import Avatar from "@mui/material/Avatar";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardHeader from "@mui/material/CardHeader";
import Rating from "@mui/material/Rating";
import Typography from "@mui/material/Typography";
import { keyframes } from "@mui/material/styles";
import { TESTIMONIALS } from "@/lib/content";
import Section from "./Section";

const fill = keyframes({ from: { scale: "1 0" }, to: { scale: "1 1" } });
const flip = keyframes({
  from: { opacity: 0, transform: "perspective(1000px) rotateY(75deg)" },
  to: { opacity: 1, transform: "perspective(1000px) rotateY(0deg)" },
});

// Browsers without scroll-driven animations show the finished state.
const SCROLL_MOTION =
  "@supports (animation-timeline: view()) and (animation-range: entry)";
const MOTION_OK = "@media (prefers-reduced-motion: no-preference)";

const initials = (name: string) =>
  name
    .split(" ")
    .map((part) => part[0])
    .join("");

export default function Testimonials() {
  return (
    <Section
      id="testimonials"
      title="What families say about us"
      intro="From parents' checkups to a power cut on a Sunday."
    >
      <Timeline
        position="alternate-reverse"
        sx={{
          p: 0,
          m: 0,
          // One column on phones: tracker on the left, reviews on the right.
          [`& .${timelineItemClasses.root}`]: {
            "&:nth-of-type(odd)": { flexDirection: { xs: "row", md: "row-reverse" } },
            "&::before": { flex: { xs: 0, md: 1 }, p: { xs: 0, md: "6px 24px" } },
            // Equal padding on both sides keeps the tracker in one straight line.
            [`& .${timelineContentClasses.root}`]: {
              p: { xs: "6px 0 32px 16px", md: "6px 24px 32px" },
            },
          },
        }}
      >
        {TESTIMONIALS.map((item, index) => (
          <TimelineItem key={item.name}>
            <TimelineSeparator>
              <TimelineDot color="primary" sx={{ my: 1.5, p: 0.75 }} />
              <TimelineConnector
                sx={{
                  position: "relative",
                  width: 3,
                  bgcolor: "rgb(255 255 255 / 0.18)",
                  "&::after": {
                    content: '""',
                    position: "absolute",
                    inset: 0,
                    bgcolor: "primary.main",
                    transformOrigin: "top",
                    [SCROLL_MOTION]: {
                      animation: `${fill} linear both`,
                      // Fills as the line crosses the middle of the screen.
                      animationTimeline: "view(block 50% 50%)",
                    },
                  },
                }}
              />
            </TimelineSeparator>
            <TimelineContent>
              <Card
                variant="outlined"
                sx={{
                  textAlign: "left",
                  // Each card opens outwards from the tracker line.
                  transformOrigin: {
                    xs: "left",
                    md: index % 2 === 0 ? "right" : "left",
                  },
                  [MOTION_OK]: {
                    [SCROLL_MOTION]: {
                      animation: `${flip} linear both`,
                      animationTimeline: "view()",
                      animationRange: "entry 0% cover 35%",
                    },
                  },
                }}
              >
                <CardHeader
                  avatar={
                    <Avatar
                      src={item.photo}
                      alt={item.photo ? item.name : undefined}
                      sx={{
                        width: 56,
                        height: 56,
                        fontWeight: 700,
                        bgcolor: index % 2 ? "secondary.main" : "primary.main",
                        color: index % 2 ? "secondary.contrastText" : "primary.contrastText",
                      }}
                    >
                      {initials(item.name)}
                    </Avatar>
                  }
                  title={item.name}
                  subheader={`${item.service}, ${item.city}`}
                  slotProps={{ title: { variant: "h3", component: "h3" } }}
                />
                <CardContent sx={{ pt: 0 }}>
                  <Rating
                    value={item.rating}
                    precision={0.5}
                    readOnly
                    sx={{ color: "primary.main" }}
                  />
                  <Typography sx={{ mt: 1, fontSize: "1.05rem" }}>
                    {item.review}
                  </Typography>
                </CardContent>
              </Card>
            </TimelineContent>
          </TimelineItem>
        ))}
      </Timeline>
    </Section>
  );
}
