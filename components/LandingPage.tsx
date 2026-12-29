"use client";

import { useState } from "react";
import { ThemeProvider } from "@mui/material/styles";
import { darkTheme } from "@/app/theme";
import Cities from "./Cities";
import Contact from "./Contact";
import Faq from "./Faq";
import Footer from "./Footer";
import Hero from "./Hero";
import Navbar from "./Navbar";
import Services from "./Services";
import Testimonials from "./Testimonials";
import WhyUs from "./WhyUs";

export default function LandingPage() {
  // Picking a service or city anywhere on the page fills in the contact form.
  const [service, setService] = useState("");
  const [city, setCity] = useState("");

  return (
    <>
      <ThemeProvider theme={darkTheme}>
        <Navbar />
      </ThemeProvider>
      <main>
        <ThemeProvider theme={darkTheme}>
          <Hero />
        </ThemeProvider>
        <WhyUs />
        <Services onBook={setService} />
        <Cities onSelect={setCity} />
        <ThemeProvider theme={darkTheme}>
          <Testimonials />
        </ThemeProvider>
        <Faq />
        <Contact
          service={service}
          city={city}
          onServiceChange={setService}
          onCityChange={setCity}
        />
      </main>
      <ThemeProvider theme={darkTheme}>
        <Footer />
      </ThemeProvider>
    </>
  );
}
