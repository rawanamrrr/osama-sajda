import top from "@/assets/countdown-pearl-lace-top.webp";
import bottom from "@/assets/countdown-pearl-lace-bottom.webp";
import { FramedCountdown } from "@/sections/CountdownSection/components/FramedCountdown";

// Design O: the opening page's lace and pearls above and below.
export const PearlLace = () => (
  <FramedCountdown top={{ image: top, height: 277 }} bottom={{ image: bottom, height: 277 }} />
);
