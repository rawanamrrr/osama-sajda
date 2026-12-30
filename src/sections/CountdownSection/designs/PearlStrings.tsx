import top from "@/assets/countdown-pearls-top.webp";
import bottom from "@/assets/countdown-pearls-bottom.webp";
import { FramedCountdown } from "@/sections/CountdownSection/components/FramedCountdown";

// Design R: strings of pearls hanging from the top, one row of pearls below.
export const PearlStrings = () => (
  <FramedCountdown top={{ image: top, height: 300 }} bottom={{ image: bottom, height: 130 }} />
);
