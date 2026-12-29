import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import Accordion from "@mui/material/Accordion";
import AccordionDetails from "@mui/material/AccordionDetails";
import AccordionSummary from "@mui/material/AccordionSummary";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { FAQS } from "@/lib/content";
import Section from "./Section";

export default function Faq() {
  return (
    <Section id="faq" title="Questions people ask before booking">
      <Box sx={{ maxWidth: 860 }}>
        {FAQS.map(({ question, answer }, index) => (
          <Accordion
            key={question}
            defaultExpanded={index === 0}
            disableGutters
            elevation={0}
            square
            sx={{ borderBottom: 1, borderColor: "divider", "&::before": { display: "none" } }}
          >
            <AccordionSummary
              id={`faq-${index}-header`}
              aria-controls={`faq-${index}-content`}
              expandIcon={<ExpandMoreIcon color="secondary" />}
              sx={{ px: 0, py: 1 }}
            >
              <Typography component="span" variant="h3">
                {question}
              </Typography>
            </AccordionSummary>
            <AccordionDetails sx={{ px: 0, pb: 3 }}>
              <Typography sx={{ color: "text.secondary", maxWidth: 680 }}>
                {answer}
              </Typography>
            </AccordionDetails>
          </Accordion>
        ))}
      </Box>
    </Section>
  );
}
