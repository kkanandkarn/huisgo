import { useState, type SubmitEvent } from "react";
import Alert from "@mui/material/Alert";
import Button from "@mui/material/Button";
import FormControlLabel from "@mui/material/FormControlLabel";
import FormLabel from "@mui/material/FormLabel";
import Grid from "@mui/material/Grid";
import MenuItem from "@mui/material/MenuItem";
import Radio from "@mui/material/Radio";
import RadioGroup from "@mui/material/RadioGroup";
import TextField from "@mui/material/TextField";
import { ALL_CITIES, ALL_SERVICE_NAMES } from "@/lib/content";
import Section from "./Section";

type Props = {
  service: string;
  city: string;
  onServiceChange: (service: string) => void;
  onCityChange: (city: string) => void;
};

type Errors = Partial<Record<"name" | "phone" | "service" | "city", string>>;
type Status = "idle" | "sending" | "sent" | "failed";

const isIndianMobile = (phone: string) =>
  /^(\+?91|0)?[6-9]\d{9}$/.test(phone.replace(/[\s-]/g, ""));

export default function Contact({ service, city, onServiceChange, onCityChange }: Props) {
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>("idle");

  async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name")).trim();
    const phone = String(data.get("phone")).trim();

    const found: Errors = {};
    if (!name) found.name = "Enter your name";
    if (!isIndianMobile(phone)) found.phone = "Enter a 10-digit mobile number";
    if (!service) found.service = "Choose a service";
    if (!city) found.city = "Choose a city";
    setErrors(found);
    if (Object.keys(found).length > 0) {
      setStatus("idle");
      return;
    }

    setStatus("sending");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          phone,
          service,
          city,
          plan: data.get("plan"),
          message: data.get("message"),
        }),
      });
      if (!response.ok) throw new Error(`Status ${response.status}`);
      setStatus("sent");
      form.reset();
      onServiceChange("");
      onCityChange("");
    } catch {
      setStatus("failed");
    }
  }

  return (
    <Section
      id="contact"
      title="Tell us what you need"
      intro="Send your details and we will call you back to confirm the booking."
    >
      <Grid
        container
        component="form"
        noValidate
        onSubmit={handleSubmit}
        spacing={2.5}
        sx={{ maxWidth: 860 }}
      >
        <Grid size={{ xs: 12, sm: 6 }}>
          <TextField
            fullWidth
            required
            id="contact-name"
            name="name"
            label="Your name"
            autoComplete="name"
            error={Boolean(errors.name)}
            helperText={errors.name}
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 6 }}>
          <TextField
            fullWidth
            required
            id="contact-phone"
            name="phone"
            type="tel"
            label="Mobile number"
            autoComplete="tel"
            error={Boolean(errors.phone)}
            helperText={errors.phone}
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 6 }}>
          <TextField
            select
            fullWidth
            required
            id="contact-service"
            label="Service"
            value={service}
            onChange={(event) => onServiceChange(event.target.value)}
            error={Boolean(errors.service)}
            helperText={errors.service}
          >
            {ALL_SERVICE_NAMES.map((name) => (
              <MenuItem key={name} value={name}>
                {name}
              </MenuItem>
            ))}
          </TextField>
        </Grid>
        <Grid size={{ xs: 12, sm: 6 }}>
          <TextField
            select
            fullWidth
            required
            id="contact-city"
            label="City"
            value={city}
            onChange={(event) => onCityChange(event.target.value)}
            error={Boolean(errors.city)}
            helperText={errors.city}
          >
            {[...ALL_CITIES, "Other"].map((name) => (
              <MenuItem key={name} value={name}>
                {name}
              </MenuItem>
            ))}
          </TextField>
        </Grid>
        <Grid size={12}>
          <FormLabel id="contact-plan">How would you like to book?</FormLabel>
          <RadioGroup row name="plan" defaultValue="hourly" aria-labelledby="contact-plan">
            <FormControlLabel value="hourly" control={<Radio />} label="By the hour" />
            <FormControlLabel value="subscription" control={<Radio />} label="Subscription" />
          </RadioGroup>
        </Grid>
        <Grid size={12}>
          <TextField
            fullWidth
            multiline
            minRows={4}
            id="contact-message"
            name="message"
            label="Anything we should know? (optional)"
          />
        </Grid>
        <Grid size={12}>
          <Button
            type="submit"
            size="large"
            variant="contained"
            loading={status === "sending"}
            sx={{ px: 4 }}
          >
            Request a call back
          </Button>
        </Grid>
        <Grid size={12} aria-live="polite">
          {status === "sent" && (
            <Alert severity="success">Thank you. We have your details and will call you back.</Alert>
          )}
          {status === "failed" && (
            <Alert severity="error">
              Your request was not sent. Please try again in a little while.
            </Alert>
          )}
        </Grid>
      </Grid>
    </Section>
  );
}
