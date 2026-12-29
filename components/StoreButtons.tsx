import AppleIcon from "@mui/icons-material/Apple";
import ShopIcon from "@mui/icons-material/Shop";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import { STORE_LINKS } from "@/lib/content";

const STORES = [
  { label: "Google Play", href: STORE_LINKS.googlePlay, Icon: ShopIcon },
  { label: "App Store", href: STORE_LINKS.appStore, Icon: AppleIcon },
];

export default function StoreButtons({ centered = false }: { centered?: boolean }) {
  return (
    <Stack direction="row" spacing={1.5} useFlexGap sx={{ flexWrap: "wrap", justifyContent: centered ? "center" : "flex-start" }}>
      {STORES.map(({ label, href, Icon }, index) => (
        <Button
          key={label}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          size="large"
          variant={index === 0 ? "contained" : "outlined"}
          color={index === 0 ? "primary" : "inherit"}
          startIcon={<Icon />}
          sx={{ px: { xs: 2, sm: 3 }, whiteSpace: "nowrap" }}
        >
          {label}
        </Button>
      ))}
    </Stack>
  );
}
